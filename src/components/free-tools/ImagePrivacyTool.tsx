"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Eraser, ShieldCheck, Undo2, Upload } from "lucide-react";

interface RedactBox {
  x: number;
  y: number;
  w: number;
  h: number;
  mode: "pixelate" | "solid";
}

function detectJpegExif(buf: ArrayBuffer): boolean {
  const view = new DataView(buf);
  if (view.byteLength < 4 || view.getUint16(0, false) !== 0xffd8) return false;
  let offset = 2;
  while (offset + 4 < view.byteLength) {
    const marker = view.getUint16(offset, false);
    if (marker === 0xffe1) return true; // APP1 EXIF/XMP segment
    if ((marker & 0xff00) !== 0xff00) break;
    const size = view.getUint16(offset + 2, false);
    if (size < 2) break;
    offset += 2 + size;
  }
  return false;
}

export default function ImagePrivacyTool({ locale }: { locale: string }) {
  const isAr = locale === "ar";
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [fileName, setFileName] = useState<string>("");
  const [meta, setMeta] = useState<{ width: number; height: number; sizeKb: number; hasExif: boolean } | null>(null);
  const [boxes, setBoxes] = useState<RedactBox[]>([]);
  const [draftBox, setDraftBox] = useState<RedactBox | null>(null);
  const [redactMode, setRedactMode] = useState<"pixelate" | "solid">("pixelate");
  const [blockSize, setBlockSize] = useState(14);
  const [exportFormat, setExportFormat] = useState<"image/png" | "image/webp" | "image/jpeg">("image/png");
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  const redraw = (currentBoxes: RedactBox[], currentDraft: RedactBox | null) => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const all = currentDraft ? [...currentBoxes, currentDraft] : currentBoxes;
    for (const box of all) {
      const rx = Math.round(Math.min(box.x, box.x + box.w));
      const ry = Math.round(Math.min(box.y, box.y + box.h));
      const rw = Math.round(Math.abs(box.w));
      const rh = Math.round(Math.abs(box.h));
      if (rw < 3 || rh < 3) continue;

      if (box.mode === "solid") {
        ctx.fillStyle = "#09090b";
        ctx.fillRect(rx, ry, rw, rh);
      } else {
        // True destructive pixelation
        const step = Math.max(6, Math.round(blockSize * (canvas.width / 800)));
        const sample = ctx.getImageData(rx, ry, rw, rh);
        const data = sample.data;
        for (let py = 0; py < rh; py += step) {
          for (let px = 0; px < rw; px += step) {
            const idx = (py * rw + px) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const a = data[idx + 3];
            ctx.fillStyle = `rgba(${r},${g},${b},${a / 255})`;
            ctx.fillRect(rx + px, ry + py, Math.min(step, rw - px), Math.min(step, rh - py));
          }
        }
      }
    }

    if (currentDraft) {
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = Math.max(2, canvas.width / 400);
      ctx.strokeRect(currentDraft.x, currentDraft.y, currentDraft.w, currentDraft.h);
    }
  };

  useEffect(() => {
    redraw(boxes, draftBox);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boxes, draftBox, blockSize]);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const buf = await file.arrayBuffer();
    const hasExif = detectJpegExif(buf);
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }
      setFileName(file.name.replace(/\.[^.]+$/, ""));
      setMeta({
        width: img.naturalWidth,
        height: img.naturalHeight,
        sizeKb: Math.round(file.size / 1024),
        hasExif,
      });
      setBoxes([]);
      setDraftBox(null);
      URL.revokeObjectURL(url);
      setTimeout(() => redraw([], null), 0);
    };
    img.src = url;
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!imgRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getCanvasPoint(e);
    dragStartRef.current = pt;
    setDraftBox({ x: pt.x, y: pt.y, w: 0, h: 0, mode: redactMode });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragStartRef.current) return;
    const pt = getCanvasPoint(e);
    setDraftBox({
      x: dragStartRef.current.x,
      y: dragStartRef.current.y,
      w: pt.x - dragStartRef.current.x,
      h: pt.y - dragStartRef.current.y,
      mode: redactMode,
    });
  };

  const handlePointerUp = () => {
    if (draftBox && Math.abs(draftBox.w) > 4 && Math.abs(draftBox.h) > 4) {
      setBoxes((prev) => [...prev, draftBox]);
    }
    dragStartRef.current = null;
    setDraftBox(null);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    redraw(boxes, null);
    const ext = exportFormat === "image/png" ? "png" : exportFormat === "image/webp" ? "webp" : "jpg";
    const link = document.createElement("a");
    link.download = `${fileName || "image"}-clean.${ext}`;
    link.href = canvas.toDataURL(exportFormat, 0.92);
    link.click();
  };

  return (
    <div className="space-y-5">
      {/* Upload Dropzone */}
      <label className="flex flex-col items-center justify-center gap-3 p-8 rounded-2xl border-2 border-dashed border-(--card-border) bg-(--card-bg) hover:border-(--primary) transition-colors cursor-pointer text-center">
        <Upload className="w-8 h-8 text-(--primary)" />
        <div>
          <p className="font-semibold text-base">
            {isAr ? "اختر صورة أو اسحبها هنا (PNG, JPG, WebP)" : "Click to select an image (PNG, JPG, WebP)"}
          </p>
          <p className="text-xs text-(--text-muted) mt-1">
            {isAr
              ? "المعالجة 100% داخل جهازك — الصورة مش بتطلع بره المتصفح أبداً"
              : "Processed 100% locally in your browser — your image never leaves your device"}
          </p>
        </div>
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleFile(f);
          }}
        />
      </label>

      {meta && (
        <>
          {/* Metadata & Controls Bar */}
          <div className="p-4 rounded-xl border border-(--card-border) bg-(--card-bg) flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-500 font-semibold inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                {meta.hasExif
                  ? isAr ? "تم اكتشاف EXIF/GPS وسيُمسح عند التحميل" : "EXIF/APP1 detected — will be stripped on export"
                  : isAr ? "تصدير نظيف 100% بدون أي Metadata" : "Clean metadata-free export ready"}
              </span>
              <span className="text-(--text-muted)">
                {meta.width} × {meta.height}px · {meta.sizeKb} KB · {boxes.length} {isAr ? "مناطق مخفية" : "redactions"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setRedactMode("pixelate")}
                className={`px-3 py-1.5 rounded-lg font-semibold border ${
                  redactMode === "pixelate"
                    ? "bg-(--primary)/15 border-(--primary) text-(--primary)"
                    : "border-(--card-border) text-(--text-muted)"
                }`}
              >
                {isAr ? "تشويش بيكسل" : "Pixelate"}
              </button>
              <button
                type="button"
                onClick={() => setRedactMode("solid")}
                className={`px-3 py-1.5 rounded-lg font-semibold border ${
                  redactMode === "solid"
                    ? "bg-(--primary)/15 border-(--primary) text-(--primary)"
                    : "border-(--card-border) text-(--text-muted)"
                }`}
              >
                {isAr ? "تغطية سوداء" : "Solid Black"}
              </button>
              {redactMode === "pixelate" && (
                <label className="inline-flex items-center gap-2 text-(--text-muted) px-2">
                  <span>{isAr ? "القوة" : "Strength"}</span>
                  <input
                    type="range"
                    min={8}
                    max={30}
                    value={blockSize}
                    onChange={(e) => setBlockSize(Number(e.target.value))}
                    className="w-20 accent-(--primary)"
                  />
                </label>
              )}
              <button
                type="button"
                onClick={() => setBoxes((b) => b.slice(0, -1))}
                disabled={boxes.length === 0}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-(--card-border) disabled:opacity-40"
              >
                <Undo2 className="w-3.5 h-3.5" />
                {isAr ? "تراجع" : "Undo"}
              </button>
              <button
                type="button"
                onClick={() => setBoxes([])}
                disabled={boxes.length === 0}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-(--card-border) disabled:opacity-40"
              >
                <Eraser className="w-3.5 h-3.5" />
                {isAr ? "إعادة" : "Reset"}
              </button>
            </div>
          </div>

          {/* Interactive Canvas */}
          <div className="p-3 rounded-xl border border-(--card-border) bg-(--card-bg) text-center">
            <p className="text-xs text-(--text-muted) mb-3">
              {isAr
                ? "اضغط واسحب بالماوس أو إصبعك فوق أي بيانات حساسة (إيميل، مفتاح API، رقم تليفون) لإخفائها نهائياً."
                : "Click and drag over any sensitive text (emails, API keys, faces, numbers) to permanently redact it."}
            </p>
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="max-w-full max-h-[540px] mx-auto rounded-lg cursor-crosshair touch-none border border-(--card-border)"
            />
          </div>

          {/* Export Row */}
          <div className="flex flex-wrap items-center justify-end gap-3">
            <select
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value as typeof exportFormat)}
              aria-label="Export image format"
              className="px-3 py-2 rounded-lg bg-(--card-bg) border border-(--card-border) text-sm"
            >
              <option value="image/png">PNG (Lossless)</option>
              <option value="image/webp">WebP (Compact)</option>
              <option value="image/jpeg">JPG (92%)</option>
            </select>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-(--primary) text-(--background) font-semibold hover:bg-(--primary-hover) transition-colors"
            >
              <Download className="w-4 h-4" />
              {isAr ? "تحميل الصورة النظيفة (بدون EXIF)" : "Download Clean Image (No EXIF)"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
