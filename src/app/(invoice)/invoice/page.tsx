import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Script from "next/script";

// A private billing tool: keep it out of search results.
export const metadata: Metadata = {
  title: "Invoice Generator — Rahul Ohariya",
  robots: { index: false, follow: false },
};

// Static markup + the original behaviour script (public/tools/invoice.js).
// Bank details are intentionally not part of the source; they are remembered in the browser only.
const markup = fs.readFileSync(path.join(process.cwd(), "src/app/(invoice)/invoice/markup.html"), "utf8");

export default function InvoicePage() {
  return (
    <>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: markup }} suppressHydrationWarning />
      <Script src="/tools/invoice.js" strategy="afterInteractive" />
    </>
  );
}
