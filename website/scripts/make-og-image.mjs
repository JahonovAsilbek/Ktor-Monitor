// Draws public/og.png, the picture shown when a link to the site is shared: the name, the tagline
// and two screenshots. Run again after the screenshots change: node scripts/make-og-image.mjs
import sharp from 'sharp';

const images = new URL('../../docs/images/', import.meta.url);
const width = 1200;
const height = 630;

const background = `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b1020"/>
      <stop offset="1" stop-color="#1f2b45"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <rect x="72" y="150" width="64" height="64" rx="16" fill="#2F6FEB"/>
  <path d="M84 186h10l6-14 8 26 6-12h14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="72" y="290" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="72" font-weight="700" fill="#ffffff">Ktor Monitor</text>
  <text font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="30" fill="#c4d6ff">
    <tspan x="72" y="350">See every HTTP call your Ktor client</tspan>
    <tspan x="72" y="392">makes, inside the app.</tspan>
  </text>
  <text x="72" y="470" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="24" fill="#6C9CFF">Android · iOS · Kotlin Multiplatform</text>
</svg>`;

async function screenshot(name, top) {
  const shotHeight = height - 2 * top;
  const resized = await sharp(new URL(name, images).pathname).resize({ height: shotHeight }).png().toBuffer();
  const { width: shotWidth } = await sharp(resized).metadata();
  const radius = 24;
  const mask = Buffer.from(
    `<svg width="${shotWidth}" height="${shotHeight}"><rect width="100%" height="100%" rx="${radius}" fill="#fff"/></svg>`,
  );
  const rounded = await sharp(resized).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  return { buffer: rounded, width: shotWidth };
}

const android = await screenshot('android-list-light.png', 60);
const ios = await screenshot('ios-list-dark.png', 60);
const right = width - 64;

await sharp(Buffer.from(background))
  .composite([
    { input: ios.buffer, left: right - ios.width, top: 60 },
    { input: android.buffer, left: right - ios.width - 24 - android.width, top: 60 },
  ])
  .png()
  .toFile(new URL('../public/og.png', import.meta.url).pathname);

console.log('Wrote public/og.png');
