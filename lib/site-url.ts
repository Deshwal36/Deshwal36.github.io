const configured = process.env.SITE_URL ?? "https://deshwal36.github.io";

function parseSiteOrigin(value: string) {
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "SITE_URL must be an HTTPS origin without credentials, a path, query or fragment.",
    );
  }
  return url.origin;
}

export const siteUrl = parseSiteOrigin(configured);

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}
