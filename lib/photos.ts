import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

export type Photo = { src: string; width: number; height: number; alt: string };

const root = path.join(process.cwd(), "public", "photos");
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const isImage = /\.(jpe?g|png|webp|avif)$/i;

// "02-walking-by-the-river.jpg" becomes the description "walking by the river"
function describe(file: string) {
  return file.replace(isImage, "").replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " ").trim();
}

function read(folder: string, file: string): Photo {
  const { width, height } = imageSize(fs.readFileSync(path.join(root, folder, file)));
  return { src: `${base}/photos/${folder}/${encodeURIComponent(file)}`, width, height, alt: describe(file) || `Photograph from ${folder}` };
}

/** Every photo in public/photos/<folder>, in file name order. */
export function photosIn(folder: string): Photo[] {
  const dir = path.join(root, folder);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => isImage.test(f)).sort().map((f) => read(folder, f));
}

/** All site photos whose name starts with a prefix: hero-1.jpg, hero-2.jpg … */
export function sitePhotos(prefix: string, alt: string): Photo[] {
  return photosIn("site").filter((p) => decodeURIComponent(p.src).split("/").pop()!.startsWith(prefix)).map((p) => ({ ...p, alt }));
}

/** A named single photo: public/photos/site/<name>.jpg (or png, webp, avif). */
export function sitePhoto(name: string, alt: string): Photo | undefined {
  const dir = path.join(root, "site");
  if (!fs.existsSync(dir)) return undefined;
  const file = fs.readdirSync(dir).find((f) => isImage.test(f) && f.replace(isImage, "") === name);
  return file ? { ...read("site", file), alt } : undefined;
}
