import { site } from "@/site.config";

/** True once a [PLACEHOLDER] value has been replaced with real details. */
export function isFilled(value: string): boolean {
  return value.trim() !== "" && !/^\[.*\]$/.test(value.trim());
}

export function siteUrl(): string {
  if (site.url) return site.url.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const links = {
  email: isFilled(site.email) ? `mailto:${site.email}` : null,
  phone: isFilled(site.phone) ? `tel:${site.phone.replace(/[^\d+]/g, "")}` : null,
  whatsapp: isFilled(site.whatsapp) ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}` : null,
  instagram: isFilled(site.instagram) ? site.instagram : null,
};

/** "https://instagram.com/name/" → "@name" */
export function instagramHandle(): string {
  if (!links.instagram) return site.instagram;
  const handle = links.instagram.replace(/\/+$/, "").split("/").pop();
  return handle ? `@${handle}` : links.instagram;
}

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
export function roman(n: number): string {
  return ROMAN[n - 1] ?? String(n);
}

export function plate(n: number): string {
  return `Pl. ${String(n).padStart(2, "0")}`;
}

/** "41.9028° N · 12.4964° E" */
export function coordinates(): string {
  const { latitude, longitude } = site.location;
  return `${Math.abs(latitude).toFixed(4)}° ${latitude >= 0 ? "N" : "S"} · ${Math.abs(longitude).toFixed(4)}° ${longitude >= 0 ? "E" : "W"}`;
}

/** "Hotel · Slovenia · 2021" — only the parts that are filled in. */
export function projectMeta(project: { client?: string; location?: string; year?: number }): string {
  return [project.client, project.location, project.year].filter(Boolean).join(" · ");
}
