import { notFound } from "next/navigation";

// Catch-all: any URL that matches no other route renders the styled 404 inside the portfolio layout.
// (With several root layouts there is no single app/not-found.tsx, and global-not-found is still experimental.)
export default function CatchAll() {
  notFound();
}
