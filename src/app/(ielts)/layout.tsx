import { rootMetadata } from "@/lib/root-metadata";
import "./ielts/ielts.css";

// Separate root layout: the IELTS tool is a full-screen app with its own look, so it loads only its own CSS.
export const metadata = rootMetadata;

export default function IeltsRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
