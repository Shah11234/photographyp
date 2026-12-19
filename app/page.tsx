import Link from "next/link";
import Inquire from "@/components/Inquire";
import Picture from "@/components/Picture";
import Reviews from "@/components/Reviews";
import { about, sessions } from "@/content/site";
import { photosIn, sitePhoto } from "@/lib/photos";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>
          <span className="hero-place">Virginia</span>
          <span className="hero-script">and wherever you take me</span>
        </h1>
        <Picture className="hero-photo" photo={sitePhoto("hero", "A couple photographed by Brynn Rileigh")} seed={4} sizes="(max-width: 800px) 80vw, 36vw" priority />
        <div className="hero-text">
          <p>I’m Brynn. I photograph people in love, and the families and friends around them, on film and digital.</p>
          <Link className="button" href="/inquire">Inquire for a shoot</Link>
        </div>
      </section>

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
