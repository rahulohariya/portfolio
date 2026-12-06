"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WHATSAPP_URL } from "@/lib/site";
import { MagneticLink } from "./MagneticLink";
import { NAV_ITEMS, isActive } from "./nav-items";

// "Rahul O." links home, so Home itself isn't repeated in the list
const LINKS = NAV_ITEMS.filter((item) => item.href !== "/");

/** Sticky top bar (transparent, frosted once scrolled): name on the left, page links + Contact on the right (desktop). Mobile uses the hamburger menu. */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <Link href="/" className="site-header-brand" aria-label="Rahul O. — home">
        Rahul O.
      </Link>
      <nav className="site-header-nav" aria-label="Main">
        {LINKS.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}>
              {item.label}
            </Link>
          );
        })}
        <MagneticLink
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="site-header-cta magnetic"
        >
          Contact
        </MagneticLink>
      </nav>
    </header>
  );
}
