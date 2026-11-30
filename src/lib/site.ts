export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://moemorad.vercel.app"
).replace(/\/+$/, "");

export const SITE_NAME = "Mohamed Morad";
export const OG_IMAGE_PATH = "/og-image.png";

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
