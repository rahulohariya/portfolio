import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { HamburgerNav } from "@/components/HamburgerNav";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/images/logo.png" },
  alternates: { types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Solway:wght@400;700&family=Poppins:wght@400;500;600;700&family=Gaegu:wght@400;700&family=Caveat:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <noscript>
          <style>{`.project-card,.service-slide,.svc-row{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">
          {children}
          <Footer />
        </main>
        <HamburgerNav />
      </body>
    </html>
  );
}
