"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WHATSAPP_URL } from "@/lib/site";
import { AboutIcon, BlogIcon, HomeIcon, MailIcon, ProjectsIcon, ServicesIcon } from "./NavIcons";
import { NAV_ITEMS, isActive, type NavIconName } from "./nav-items";

const ICONS: Record<NavIconName, (p: { size?: number }) => React.JSX.Element> = {
  home: HomeIcon,
  services: ServicesIcon,
  projects: ProjectsIcon,
  blog: BlogIcon,
  about: AboutIcon,
};

export function HamburgerNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // close the menu on route change and on Escape
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <nav className={`hamburger-nav${open ? " open" : ""}`} aria-label="Mobile">
      <button
        className="hamburger-btn"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <svg className="icon-menu" width="19" height="19" viewBox="0 0 24 24" fill="none">
          <path d="M4 7H20M4 12H20M4 17H20" stroke="#111" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <svg className="icon-close" width="19" height="19" viewBox="0 0 24 24" fill="none">
          <path d="M5 5L19 19M19 5L5 19" stroke="#111" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>
      <div className="menu-backdrop" onClick={() => setOpen(false)} />
      <div className="menu-panel">
        {NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.icon];
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`menu-row${active ? " active" : ""}`}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="menu-label">{item.label}</span>
              <span className="menu-icon">
                <Icon size={24} />
              </span>
            </Link>
          );
        })}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="menu-row"
          onClick={() => setOpen(false)}
        >
          <span className="menu-label">Contact</span>
          <span className="menu-icon">
            <MailIcon size={24} />
          </span>
        </a>
      </div>
    </nav>
  );
}
