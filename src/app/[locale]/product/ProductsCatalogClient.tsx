"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import TagFilter from "@/components/TagFilter";
import ProductCard from "@/components/ProductCard";
import type { IProduct } from "@/config/products";

interface ProductsCatalogClientProps {
  initialProducts: IProduct[];
  locale: string;
  toolsHeading: string;
}

export default function ProductsCatalogClient({
  initialProducts,
  locale,
  toolsHeading,
}: ProductsCatalogClientProps) {
  const t = useTranslations("Product");
  const searchParams = useSearchParams();
  const router = useRouter();

  const [search, setSearch] = useState("");
  const category = searchParams.get("category") || "all";

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return initialProducts.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (!q) return true;
      const tr = product.translations[locale as keyof typeof product.translations] ?? product.translations.en;
      const haystack = [
        tr.title,
        tr.description,
        product.translations.en.title,
        product.translations.en.description,
        product.slug,
        product.category,
        ...(product.keywords ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [initialProducts, category, search, locale]);

  const handleCategoryChange = (cat: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "all") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    const qs = params.toString();
    router.replace(qs ? `/${locale}/product?${qs}` : `/${locale}/product`, { scroll: false });
  };

  return (
    <>
      {/* Search + Filter */}
      <section className="max-w-6xl mx-auto px-6 mb-10">
        <h2 className="text-2xl font-bold mb-5">{toolsHeading}</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-(--text-muted)"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("search")}
              aria-label={t("search")}
              className="w-full pl-11 pr-4 py-3 bg-(--card-bg) border border-(--card-border) rounded-lg text-sm focus:border-(--primary) focus:outline-none transition-colors"
            />
          </div>

          <TagFilter
            currentCategory={category}
            onCategoryChange={handleCategoryChange}
          />
        </div>
      </section>

      {/* All Products Grid — 100% SSR HTML, zero orphan pages */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 text-(--text-muted)">
            {t("noProducts")}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                locale={locale}
                onCategoryClick={handleCategoryChange}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
