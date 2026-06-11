import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found shell section-pad">
      <span>404</span>
      <h1>This page has left the cabinet.</h1>
      <p>It may be hiding behind the biscuit tin. Best return to safer ground.</p>
      <Link className="button button--dark" href="/">Return home</Link>
    </section>
  );
}
