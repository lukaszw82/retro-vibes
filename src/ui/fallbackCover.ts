import { PLATFORM_META, type Ownership, type Platform } from '../domain/types';

export type CoverKind = 'box' | 'media' | 'screen';

export interface CoverArtOptions {
  title: string;
  subtitle?: string;
  platform: Platform;
  ownership: Ownership;
  kind?: CoverKind;
  palette?: [string, string, string];
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapLines(text: string, maxChars = 17): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length <= maxChars) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

export function createFallbackCover(options: CoverArtOptions): string {
  const plat = PLATFORM_META[options.platform];
  const [bg, primary, accent] = options.palette ?? ['#1d2029', plat.accent, '#fcbf49'];
  const kind = options.kind ?? 'box';
  const subtitle =
    options.subtitle ??
    (options.ownership === 'physical'
      ? `${plat.shortName} Physical Copy`
      : `${plat.shortName} Digital License`);
  const lines = wrapLines(options.title.toUpperCase());

  const titleSvg = lines
    .map(
      (line, i) =>
        `<text x="320" y="${210 + i * 42}" text-anchor="middle" fill="#ffffff" font-family="monospace" font-weight="900" font-size="34" letter-spacing="2">${escapeXml(line)}</text>`
    )
    .join('');

  const centerVisual =
    kind === 'media'
      ? options.platform === 'Commodore 64'
        ? `
          <rect x="130" y="105" width="380" height="240" rx="14" fill="#1b1815" stroke="${accent}" stroke-width="5"/>
          <rect x="165" y="132" width="310" height="108" rx="6" fill="${primary}"/>
          <text x="320" y="176" text-anchor="middle" fill="#0d0d12" font-family="monospace" font-weight="900" font-size="22">${escapeXml(options.title.toUpperCase().slice(0, 20))}</text>
          <text x="320" y="206" text-anchor="middle" fill="#0d0d12" font-family="monospace" font-weight="700" font-size="14">DATA CASSETTE // SIDE A</text>
          <circle cx="245" cy="285" r="24" fill="#0d0d12" stroke="#f5f5f5" stroke-width="4"/>
          <circle cx="395" cy="285" r="24" fill="#0d0d12" stroke="#f5f5f5" stroke-width="4"/>
          <rect x="275" y="268" width="90" height="34" fill="#2b2622" stroke="#666" stroke-width="2"/>
        `
        : options.platform.startsWith('Nintendo')
          ? `
            <rect x="215" y="96" width="210" height="275" rx="16" fill="#20232b" stroke="${accent}" stroke-width="5"/>
            <rect x="240" y="136" width="160" height="185" rx="8" fill="${primary}"/>
            <text x="320" y="218" text-anchor="middle" fill="#ffffff" font-family="monospace" font-weight="900" font-size="18">${escapeXml(plat.shortName)}</text>
            <text x="320" y="246" text-anchor="middle" fill="#111" font-family="monospace" font-weight="700" font-size="13">GAME CARD</text>
            <polygon points="320,348 308,332 332,332" fill="#888"/>
          `
          : `
            <circle cx="320" cy="238" r="138" fill="url(#disc)" stroke="${accent}" stroke-width="5"/>
            <circle cx="320" cy="238" r="46" fill="${bg}" stroke="#ffffff" stroke-width="4"/>
            <circle cx="320" cy="238" r="18" fill="#090a0f"/>
            <text x="320" y="148" text-anchor="middle" fill="#ffffff" font-family="monospace" font-weight="900" font-size="17">${escapeXml(plat.shortName)} OPTICAL DISC</text>
            <text x="320" y="340" text-anchor="middle" fill="${accent}" font-family="monospace" font-weight="700" font-size="14">${escapeXml(subtitle.toUpperCase())}</text>
          `
      : kind === 'screen'
        ? `
          <rect x="64" y="88" width="512" height="300" rx="22" fill="#07090f" stroke="${primary}" stroke-width="6"/>
          <line x1="64" y1="312" x2="576" y2="312" stroke="${accent}" stroke-width="3"/>
          <polygon points="100,312 195,180 280,312" fill="${primary}" opacity="0.45"/>
          <polygon points="240,312 365,150 480,312" fill="${accent}" opacity="0.5"/>
          <circle cx="465" cy="156" r="36" fill="${accent}" opacity="0.85"/>
          <text x="92" y="128" fill="#38f9d7" font-family="monospace" font-weight="700" font-size="16">1P  048200</text>
          <text x="415" y="128" fill="#ffd166" font-family="monospace" font-weight="700" font-size="16">HI  999900</text>
          <text x="320" y="356" text-anchor="middle" fill="#ffffff" font-family="monospace" font-weight="700" font-size="17">${escapeXml(subtitle.toUpperCase())}</text>
        `
        : `
          <polygon points="0,375 210,130 430,375" fill="${primary}" opacity="0.28"/>
          <polygon points="230,375 450,95 640,375" fill="${accent}" opacity="0.26"/>
          <rect x="78" y="135" width="484" height="215" fill="#090b12" fill-opacity="0.72" stroke="${accent}" stroke-width="4"/>
          ${titleSvg}
          <text x="320" y="330" text-anchor="middle" fill="${accent}" font-family="monospace" font-weight="700" font-size="15" letter-spacing="2">${escapeXml(subtitle.toUpperCase())}</text>
        `;

  const badgeLabel = options.ownership === 'physical' ? 'PHYSICAL COPY' : 'DIGITAL LICENSE';
  const badgeColor = options.ownership === 'physical' ? '#22c55e' : '#f59e0b';

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 460" width="640" height="460">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="#090b12"/>
      </linearGradient>
      <linearGradient id="disc" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${primary}"/>
        <stop offset="50%" stop-color="#e2e8f0"/>
        <stop offset="100%" stop-color="${accent}"/>
      </linearGradient>
      <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="640" height="460" fill="url(#bg)"/>
    <rect width="640" height="460" fill="url(#grid)"/>
    <rect x="0" y="0" width="640" height="54" fill="${plat.accent}"/>
    <text x="24" y="35" fill="#090b12" font-family="monospace" font-weight="900" font-size="22" letter-spacing="2">${escapeXml(options.platform.toUpperCase())}</text>
    <rect x="420" y="11" width="200" height="32" fill="#090b12"/>
    <text x="520" y="32" text-anchor="middle" fill="${badgeColor}" font-family="monospace" font-weight="700" font-size="13" letter-spacing="1">${badgeLabel}</text>
    ${centerVisual}
    <rect x="0" y="424" width="640" height="36" fill="#05060a" fill-opacity="0.88"/>
    <text x="24" y="447" fill="#94a3b8" font-family="monospace" font-size="13">RETRO VIBES ARCHIVE // ADD REAL PHOTOS IN public/images/</text>
  </svg>
  `.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
