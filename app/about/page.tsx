import type { Metadata } from "next";
import Link from "next/link";
import Picture from "@/components/Picture";
import Reviews from "@/components/Reviews";
import { about, formats } from "@/content/site";
import { sitePhoto } from "@/lib/photos";

export const metadata: Metadata = { title: "About", description: about.intro };

export default function About() {
  return (
    <>
      <section className="about">
        <Picture photo={sitePhoto("portrait", "Brynn Rileigh")} seed={2} sizes="(max-width: 800px) 100vw, 45vw" priority />
        <div>
          <h1 className="script">Meet Brynn</h1>
          <p className="lede">{about.intro}</p>
          {about.story.map((p) => <p key={p}>{p}</p>)}
          <h2>A few things about me</h2>
          <ul>{about.facts.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </section>
      <section className="formats">
        <h2 className="display">What I shoot on</h2>
        <dl>
          {formats.map((f) => <div key={f.name}><dt>{f.name}</dt><dd>{f.text}</dd></div>)}
        </dl>
      </section>
      <Reviews />
      <section className="closing">
        <h2 className="display">Now tell me about you</h2>
        <Link className="button button-butter" href="/inquire">Inquire for a shoot</Link>
      </section>
    </>
  );
}
