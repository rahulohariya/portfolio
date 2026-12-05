"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WHATSAPP_URL } from "@/lib/site";
import { AboutIcon, BlogIcon, HomeIcon, MailIcon, ProjectsIcon } from "./NavIcons";
import { MagneticLink } from "./MagneticLink";
import { NAV_ITEMS, isActive, type NavIconName } from "./nav-items";

const ICONS: Record<NavIconName, (p: { size?: number }) => React.JSX.Element> = {
  home: HomeIcon,
  projects: ProjectsIcon,
  blog: BlogIcon,
  about: AboutIcon,
};

export function DockNav() {
  const pathname = usePathname();
  return (
    <nav className="dock-nav" aria-label="Main">
      <div className="dock-inner">
        {NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.icon];
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              className={`dock-item${active ? " active" : ""}`}
            >
              <Icon size={19} />
            </Link>
          );
        })}
        <div className="dock-divider" />
        <MagneticLink
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact"
          className="dock-item dock-contact magnetic"
        >
          <MailIcon size={19} />
        </MagneticLink>
      </div>
    </nav>
  );
}
