import type { Metadata } from "next";
import Link from "next/link";
import Picture from "@/components/Picture";
import { elopementSteps } from "@/content/site";
import { photosIn, sitePhoto } from "@/lib/photos";

export const metadata: Metadata = { title: "Elopements", description: "Elopement photography in Virginia and anywhere you want to go, on 35mm film, Super 8 and digital." };

export default function Elopements() {
  const photos = photosIn("elopements");
  return (
    <>
      <header className="elope-hero">
        <Picture photo={sitePhoto("elopement", "An outdoor session photographed by Brynn Rileigh")} seed={3} sizes="100vw" priority />
        <div>
          <h1 className="display">Just you two</h1>
          <p className="lede">Elopements in Virginia, or anywhere else you’d rather say it.</p>
        </div>
      </header>
      <section className="steps">
        <h2 className="display">How it goes</h2>
        <ol>
          {elopementSteps.map((s) => (
            <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </section>
      <section className="trio">
        {[0, 1, 2].map((n) => <Picture key={n} photo={photos[n]} seed={n + 5} sizes="(max-width: 800px) 90vw, 33vw" />)}
      </section>
      <section className="closing">
        <h2 className="display">Where are we going?</h2>
        <Link className="button button-butter" href="/inquire">Tell me your idea</Link>
      </section>
    </>
  );
}
