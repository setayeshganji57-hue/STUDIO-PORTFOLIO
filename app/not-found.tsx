import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head">
      <p className="label">404</p>
      <h1 className="display">This page doesn't exist.</h1>
      <p>
        <Link href="/" className="cta">
          Back to the studio
        </Link>
      </p>
    </section>
  );
}
