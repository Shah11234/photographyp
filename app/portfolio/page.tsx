import type { Metadata } from "next";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import Scene from "@/components/Scene";
import { sessions } from "@/content/site";
import { photosIn } from "@/lib/photos";

export const metadata: Metadata = { title: "Portfolio", description: "Couples, engagements, families, seniors, weddings and elopements photographed by Brynn Rileigh." };

export default function Portfolio() {
  return (
    <>
      <header className="page-head">
        <h1 className="display">Portfolio</h1>
        <nav className="jump" aria-label="Sessions">
          {sessions.map((s) => <a key={s.slug} href={`#${s.slug}`}>{s.name}</a>)}
        </nav>
      </header>
      {sessions.map((s, i) => {
        const photos = photosIn(s.slug);
        return (
          <section className="set" id={s.slug} key={s.slug}>
            <div className="set-head">
              <h2>{s.name}</h2>
              <p>{s.line}</p>
            </div>
            {photos.length ? (
              <Gallery photos={photos} name={s.name} />
            ) : (
              <div className="gallery gallery-empty" data-count="3">
                {[0, 1, 2].map((n) => <Scene key={n} seed={i * 3 + n + 1} />)}
                <p>Photos coming soon.</p>
              </div>
            )}
          </section>
        );
      })}
      <section className="closing">
        <h2 className="display">Yours could be next</h2>
        <Link className="button button-butter" href="/inquire">Inquire for a shoot</Link>
      </section>
    </>
  );
}
