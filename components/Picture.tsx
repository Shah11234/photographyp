import Image from "next/image";
import type { Photo } from "@/lib/photos";
import Scene from "./Scene";

type Props = { photo?: Photo; seed?: number; wide?: boolean; sizes: string; className?: string; priority?: boolean; decorative?: boolean };

/** Fills its frame with a photo, or with a drawn landscape until there is one. */
export default function Picture({ photo, seed, wide, sizes, className = "", priority, decorative }: Props) {
  return (
    <div className={`picture ${className}`}>
      {photo ? (
        <Image src={photo.src} alt={decorative ? "" : photo.alt} fill sizes={sizes} quality={85} preload={priority} />
      ) : (
        <Scene seed={seed} wide={wide} />
      )}
    </div>
  );
}
