/**
 * Compress large images to WebP for faster LCP and smaller payloads.
 * Run: node scripts/optimize-images.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.join(process.cwd(), 'public', 'assets', 'images');
const MIN_BYTES = 80 * 1024;
const MAX_WIDTH = 1920;
const WEBP_QUALITY = 78;

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else if (/\.(jpe?g|png)$/i.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

async function optimizeFile(filePath) {
  const stat = await fs.stat(filePath);
  if (stat.size < MIN_BYTES) return null;

  const webpPath = filePath.replace(/\.(jpe?g|png)$/i, '.webp');
  const image = sharp(filePath).rotate();
  const metadata = await image.metadata();

  let pipeline = image;
  if (metadata.width && metadata.width > MAX_WIDTH) {
    pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  }

  await pipeline.webp({ quality: WEBP_QUALITY, effort: 4 }).toFile(webpPath);

  const webpStat = await fs.stat(webpPath);
  return {
    file: path.relative(process.cwd(), filePath),
    webp: path.relative(process.cwd(), webpPath),
    beforeKb: Math.round(stat.size / 1024),
    afterKb: Math.round(webpStat.size / 1024),
  };
}

const files = await walk(ROOT);
const results = [];

for (const file of files) {
  const result = await optimizeFile(file);
  if (result) results.push(result);
}

if (results.length === 0) {
  console.log('No images above threshold needed optimization.');
} else {
  console.log('Optimized images:');
  for (const result of results) {
    console.log(
      `- ${result.file} (${result.beforeKb}KB) -> ${result.webp} (${result.afterKb}KB)`
    );
  }
}
