import { rootMetadata } from "@/lib/root-metadata";
import "./invoice/invoice.css";

// Separate root layout: the invoice generator is a full-screen editor with its own look and CSS.
export const metadata = rootMetadata;

export default function InvoiceRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
