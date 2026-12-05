export const NAV_ITEMS = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/services", label: "Services", icon: "services" },
  { href: "/projects", label: "Projects", icon: "projects" },
  { href: "/blog", label: "Blog", icon: "blog" },
  { href: "/about", label: "About", icon: "about" },
] as const;

export type NavIconName = (typeof NAV_ITEMS)[number]["icon"];

/** Is this nav item the current page? (/blog also matches /blog/some-post) */
export function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}
