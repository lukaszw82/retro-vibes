const SLUG_PATTERN = /^#title\/([a-z0-9-]+)$/i;

export function parseTitleHash(hash: string): string | null {
  const match = hash.trim().match(SLUG_PATTERN);
  return match ? match[1] : null;
}

export function formatTitleHash(slug: string | null): string {
  return slug ? `#title/${slug}` : '';
}

export function resolveMediaUrl(src: string, baseUrl: string = import.meta.env.BASE_URL): string {
  if (/^(data:|https?:\/\/|blob:)/i.test(src)) {
    return src;
  }
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const normalizedSrc = src.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedSrc}`;
}
