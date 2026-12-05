import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "IELTS Writing Practice",
  description: "Timed IELTS Academic Writing practice for Task 1 and Task 2, with word count and autosave.",
  alternates: { canonical: "/ielts" },
};

// Static markup + the original behaviour script (public/tools/ielts.js, unchanged).
// Saved essays stay compatible: the script still uses the same localStorage key.
const markup = fs.readFileSync(path.join(process.cwd(), "src/app/(ielts)/ielts/markup.html"), "utf8");

export default function IeltsPage() {
  return (
    <>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: markup }} suppressHydrationWarning />
      <Script src="/tools/ielts.js" strategy="afterInteractive" />
    </>
  );
}
