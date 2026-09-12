const fs = require('fs');
const path = require('path');
const https = require('https');
const sharp = require('sharp');

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const get = (targetUrl) => {
      https.get(targetUrl, {
        headers: {
          'User-Agent': 'IndianArtMuseumHistory/1.0 (contact@artmuseum.edu)'
        }
      }, response => {
        if (response.statusCode === 301 || response.statusCode === 302 || response.statusCode === 307 || response.statusCode === 308) {
          return get(response.headers.location);
        }
        if (response.statusCode !== 200) {
          return reject(new Error(`Failed to download ${targetUrl}: HTTP ${response.statusCode}`));
        }
        response.pipe(file);
        file.on('finish', () => {
          file.close(() => resolve(dest));
        });
      }).on('error', err => {
        fs.unlink(dest, () => reject(err));
      });
    };
    get(url);
  });
}

async function processImage(rawPath, outputNormal, outputLarge, maxNormalWidth = 1200, maxLargeWidth = 2400) {
  const meta = await sharp(rawPath).metadata();
  console.log(`Original: ${meta.width}x${meta.height}, format: ${meta.format}`);

  // Normal version for cards & standard viewers (WebP, quality 85)
  await sharp(rawPath)
    .resize({ width: Math.min(meta.width, maxNormalWidth), withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile(outputNormal);

  const normalStat = fs.statSync(outputNormal);
  console.log(`Created normal: ${outputNormal} (${Math.round(normalStat.size / 1024)} KB)`);

  // Large version for high-magnification zoom (WebP, quality 90)
  await sharp(rawPath)
    .resize({ width: Math.min(meta.width, maxLargeWidth), withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(outputLarge);

  const largeStat = fs.statSync(outputLarge);
  console.log(`Created large: ${outputLarge} (${Math.round(largeStat.size / 1024)} KB)`);
}

module.exports = { downloadFile, processImage };
