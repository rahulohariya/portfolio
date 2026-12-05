import { Footer } from "./Footer";
import { HamburgerNav } from "./HamburgerNav";
import { SiteHeader } from "./SiteHeader";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Solway:wght@400;700&family=Poppins:wght@400;500;600;700&family=Gaegu:wght@400;700&family=Caveat:wght@500;600;700&display=swap";

/**
 * Chrome shared by every portfolio page (fonts, skip link, footer, navigation).
 * Used by the (site) layout and by the global 404. The standalone tools (/ielts, /invoice)
 * intentionally do NOT use it — they are full-screen apps with their own look.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* React 19 hoists these into <head> */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <noscript>
        <style>{`.project-card,.service-slide,.svc-row{opacity:1!important;transform:none!important}`}</style>
      </noscript>

      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        {children}
        <Footer />
      </main>
      <HamburgerNav />
    </>
  );
}
