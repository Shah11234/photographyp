"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Photo } from "@/lib/photos";
import Scene from "./Scene";

/** The hero photo. With more than one, they crossfade slowly like a slide projector. */
export default function HeroSlides({ photos }: { photos: Photo[] }) {
  const count = photos.length || 3;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % count), 5200);
    return () => clearInterval(timer);
  }, [count]);

  return (
    <div className="slides">
      {Array.from({ length: count }, (_, i) => (
        <div className="slide" data-active={i === active} key={i} aria-hidden={i !== active}>
          {photos[i] ? (
            <Image src={photos[i].src} alt={photos[i].alt} fill sizes="(max-width: 800px) 90vw, 40vw" quality={85} preload={i === 0} />
          ) : (
            <Scene seed={[4, 0, 3][i]} />
          )}
        </div>
      ))}
    </div>
  );
}
