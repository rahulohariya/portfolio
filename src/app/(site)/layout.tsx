import { SiteShell } from "@/components/SiteShell";
import { rootMetadata } from "@/lib/root-metadata";
import "./globals.css";

// Root layout for the portfolio (home, about, projects, blog). The standalone tools have their own
// root layouts — (ielts) and (invoice) — so their CSS never mixes with this one, and moving between
// the portfolio and a tool is always a full page load.
export const metadata = rootMetadata;

export default function SiteRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
