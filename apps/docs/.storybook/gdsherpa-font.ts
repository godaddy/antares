import { generateCdnUrl } from '@godaddy/generate-cdn-url';

const CDN = 'https://img6.wsimg.com/ux-assets';
const FONT_PACKAGE = '@ux/fonts';
const FONT_VERSION = '4.4.0';

const FONT_FILE = 'GDSherpa-vf4.woff2';
const FONT_WEIGHT = '1 900';

function asset(file: string): string {
  return generateCdnUrl({ cdn: CDN, packageName: FONT_PACKAGE, version: FONT_VERSION, assetPath: file });
}

const woff2 = asset(FONT_FILE);

export const GDSHERPA_PRELOAD_HREFS = [woff2];

export const GDSHERPA_FONT_FACE_CSS = `@font-face {
  font-family: 'gdsherpa';
  font-weight: ${FONT_WEIGHT};
  src: url('${woff2}') format('woff2'), url('${woff2}') format('woff2-variations');
  unicode-range: U+0-10FFFF;
  font-display: swap;
}`;
