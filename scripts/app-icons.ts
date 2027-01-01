import sharp from 'sharp';

const source = 'design/app-icon.svg';
// Android may crop a maskable icon to its middle 80%, so that copy gets extra margin.
const MASKABLE_MARGIN = 40;

async function icon(size: number, name: string, margin = 0): Promise<void> {
  await sharp(source, { density: 144 })
    .resize(size - margin * 2)
    .extend({ top: margin, bottom: margin, left: margin, right: margin, background: '#fff' })
    .flatten({ background: '#fff' })
    .png({ compressionLevel: 9, palette: true })
    .toFile(`public/${name}.png`);
}

await icon(192, 'icon-192');
await icon(512, 'icon-512');
await icon(512, 'icon-maskable', MASKABLE_MARGIN);
await icon(180, 'apple-touch-icon');
