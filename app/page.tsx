import Link from "next/link";
import Inquire from "@/components/Inquire";
import Picture from "@/components/Picture";
import Reviews from "@/components/Reviews";
import { about, sessions } from "@/content/site";
import { photosIn, sitePhoto, sitePhotos } from "@/lib/photos";
import Badge from "@/components/Badge";
import HeroSlides from "@/components/HeroSlides";
import Ticker from "@/components/Ticker";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>
          <span className="sr-only">Virginia and wherever you take me</span>
          <span className="hero-place" aria-hidden="true">
            {"Virginia".split("").map((l, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{l}</span>)}
          </span>
          <span className="hero-script" aria-hidden="true">and wherever you take me</span>
        </h1>
        <div className="hero-photo">
          <HeroSlides photos={sitePhotos("hero", "A session photographed by Brynn Rileigh")} />
          <Badge />
        </div>
        <div className="hero-text">
          <p>I’m Brynn. I photograph people in love, and the families and friends around them, on film and digital.</p>
          <Link className="button" href="/inquire">Inquire for a shoot</Link>
        </div>
      </section>

      <Ticker />

      <section className="work">
        <div className="work-head">
          <h2 className="display">The work</h2>
          <p>Choose a session to see more of it.</p>
        </div>
        <ul className="work-grid">
          {sessions.map((s, i) => (
            <li key={s.slug}>
              <Link href={`/portfolio#${s.slug}`}>
                <Picture photo={photosIn(s.slug)[0]} seed={i + 1} wide={i === 5} sizes="(max-width: 800px) 90vw, 45vw" decorative />
                <h3>{s.name}</h3>
                <p>{s.line}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="elope">
        <Picture photo={sitePhoto("elopement", "An outdoor session photographed by Brynn Rileigh")} seed={3} sizes="(max-width: 800px) 100vw, 50vw" />
        <div>
          <h2 className="display">Run away <br />together</h2>
          <p className="lede">A ridge at sunrise, a courthouse on a Tuesday, a field you’ve always loved. If it’s just the two of you, I’d love to be the third.</p>
          <Link className="button button-butter" href="/elopements">See elopements</Link>
        </div>
      </section>

      <Reviews />

      <section className="meet">
        <div className="meet-card">
          <Picture photo={sitePhoto("portrait", "Brynn Rileigh")} seed={2} sizes="(max-width: 800px) 90vw, 35vw" />
          <div>
            <h2 className="script">Meet Brynn</h2>
            <p className="lede">{about.intro}</p>
            <p>{about.story[0]}</p>
            <Link className="button button-dark" href="/about">More about me</Link>
          </div>
        </div>
      </section>

      <Inquire />
    </>
  );
}
