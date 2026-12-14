import type { Metadata } from "next";
import { NOINDEX_FOLLOW_METADATA } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Search Tools",
  description: "Search across dotsuite VS Code extensions, Python & Linux utilities, and Android apps.",
  ...NOINDEX_FOLLOW_METADATA,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
