"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/photos";

/** Photos in columns. Selecting one opens it full screen. */
export default function Gallery({ photos, name }: { photos: Photo[]; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  useEffect(() => {
    const d = dialog.current;
    if (index !== null && d && !d.open) d.showModal();
  }, [index]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <div className="gallery" data-count={photos.length}>
        {photos.map((p, i) => (
          <button type="button" key={p.src} onClick={() => setIndex(i)} aria-label={`Open photo: ${p.alt}`}>
            <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 700px) 50vw, 33vw" quality={85} />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="viewer"
        aria-label={`${name} photos`}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {current && (
          <>
            <Image key={current.src} src={current.src} alt={current.alt} width={current.width} height={current.height} sizes="100vw" quality={85} />
            <div className="viewer-bar">
              {photos.length > 1 && <button type="button" onClick={() => step(-1)}>Previous</button>}
              {photos.length > 1 && <p>{index! + 1} of {photos.length}</p>}
              {photos.length > 1 && <button type="button" onClick={() => step(1)}>Next</button>}
              <button type="button" onClick={() => dialog.current?.close()}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
