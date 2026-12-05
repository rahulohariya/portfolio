import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-header pad-x" style={{ paddingTop: 180, minHeight: "70vh" }}>
      <div className="section-heading">
        <span className="line" />
        <h1>Page not found</h1>
        <span className="line" />
      </div>
      <p className="lede">That page doesn&apos;t exist (or has moved).</p>
      <p style={{ marginTop: 28 }}>
        <Link className="more-link" href="/">
          <span>←</span> Back home
        </Link>
      </p>
    </section>
  );
}
