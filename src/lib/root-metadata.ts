import type { Metadata } from "next";
import { SITE_URL } from "./site";

/** Metadata every root layout shares (each route group has its own root layout). */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/images/logo.png" },
};
