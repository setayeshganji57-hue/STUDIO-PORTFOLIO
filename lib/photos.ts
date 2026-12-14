import fs from "node:fs";
import path from "node:path";
import type { Category, Project } from "@/site.config";

/** One processed photo, as written by scripts/process-photos.mjs. */
export type Photo = {
  id: string;
  folder: string;
  caption: string;
  width: number;
  height: number;
  orientation: "landscape" | "portrait" | "square";
  /** Path prefix; files are `${src}-${width}.avif` / `.webp`. */
  src: string;
  widths: number[];
  /** Tiny base64 WebP used as the blurred placeholder. */
  blur: string;
};

type Manifest = { folders: Record<string, Photo[]>; og: Record<string, string> };

let manifest: Manifest | null = null;

function load(): Manifest {
  if (!manifest) {
    const file = path.join(process.cwd(), "generated", "photos.json");
    manifest = fs.existsSync(file)
      ? (JSON.parse(fs.readFileSync(file, "utf8")) as Manifest)
      : { folders: {}, og: {} };
  }
  return manifest;
}

export function photosIn(folder: string): Photo[] {
  return load().folders[folder] ?? [];
}

/** Look up "<category>/<project>/<file name without extension>". */
export function photoById(id: string): Photo | undefined {
  const folder = id.slice(0, id.lastIndexOf("/"));
  const photo = photosIn(folder).find((p) => p.id === id);
  if (!photo) console.warn(`⚠ site.config.ts mentions photo "${id}", but there is no such file in /photos.`);
  return photo;
}

export function ogImageFor(folder: string): string | undefined {
  return load().og[folder];
}

/** The /photos folder of one project: "<category folder>/<project slug>". */
export function projectFolder(category: Category, project: Project): string {
  return `${category.folder}/${project.slug}`;
}

export function projectPhotos(category: Category, project: Project): Photo[] {
  return photosIn(projectFolder(category, project));
}

/** A project's cover, falling back to its first photo. */
export function projectCover(category: Category, project: Project): Photo | undefined {
  return photoById(`${projectFolder(category, project)}/${project.cover}`) ?? projectPhotos(category, project)[0];
}

export function categoryPhotoCount(category: Category): number {
  return category.projects.reduce((n, p) => n + projectPhotos(category, p).length, 0);
}
