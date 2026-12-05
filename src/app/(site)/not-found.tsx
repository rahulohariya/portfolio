import type { Metadata } from "next";
import { NotFoundContent } from "@/components/NotFoundContent";

export const metadata: Metadata = { title: "Page not found — Rahul Ohariya" };

// Rendered inside the (site) layout: for an unknown /blog/<slug> and, via the catch-all route, for any
// URL that matches nothing.
export default NotFoundContent;
