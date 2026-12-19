import Link from "next/link";

export default function NotFound() {
  return (
    <section className="closing">
      <h1 className="display">This page isn’t here</h1>
      <Link className="button button-butter" href="/portfolio">See the portfolio</Link>
    </section>
  );
}
