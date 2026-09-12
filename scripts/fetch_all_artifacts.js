const fs = require('fs');
const path = require('path');
const { downloadFile, processImage } = require('./download_and_optimize');

const artifacts = [
  {
    key: 'dancing-girl',
    name: 'Dancing Girl of Mohenjo-daro',
    url: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Bronze_%22Dancing_Girl%2C%22_Mohenjo-daro%2C_c._2500_BC.jpg',
    rawFilename: 'dancing-girl-raw.jpg',
    outputNormal: 'public/images/artifacts/dancing-girl.webp',
    outputLarge: 'public/images/artifacts/dancing-girl-large.webp',
  },
  {
    key: 'lion-capital',
    name: 'Lion Capital of Ashoka',
    url: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Lion_Capital_of_Ashoka_3.jpg',
    rawFilename: 'lion-capital-raw.jpg',
    outputNormal: 'public/images/artifacts/lion-capital.webp',
    outputLarge: 'public/images/artifacts/lion-capital-large.webp',
  },
  {
    key: 'sarnath-buddha',
    name: 'Sarnath Buddha in Dharmachakra Mudra',
    url: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Gautama_Buddha_first_sermon_in_Sarnath.jpg',
    rawFilename: 'sarnath-buddha-raw.jpg',
    outputNormal: 'public/images/artifacts/sarnath-buddha.webp',
    outputLarge: 'public/images/artifacts/sarnath-buddha-large.webp',
  },
  {
    key: 'khajuraho-vrikshika',
    name: 'Khajuraho Surasundari / Vrikshika',
    url: 'https://upload.wikimedia.org/wikipedia/commons/3/36/Surasundari_awating_her_Lover%27s_Presence_at_Khajuraho.jpg',
    rawFilename: 'khajuraho-vrikshika-raw.jpg',
    outputNormal: 'public/images/artifacts/khajuraho-vrikshika.webp',
    outputLarge: 'public/images/artifacts/khajuraho-vrikshika-large.webp',
  },
  {
    key: 'chola-nataraja',
    name: 'Chola Bronze Nataraja',
    url: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Clevelandart_1930.331.jpg',
    rawFilename: 'chola-nataraja-raw.jpg',
    outputNormal: 'public/images/artifacts/chola-nataraja.webp',
    outputLarge: 'public/images/artifacts/chola-nataraja-large.webp',
  },
  {
    key: 'mughal-miniature',
    name: "Jahangir's Dream (Abu'l Hasan)",
    url: 'https://upload.wikimedia.org/wikipedia/commons/3/31/Abu%27l_-_The_St._Petersburg_Album-_Allegorical_representation_of_Emperor_Jahangir_and_Shah_-_Google_Art_Project.jpg',
    rawFilename: 'mughal-miniature-raw.jpg',
    outputNormal: 'public/images/artifacts/mughal-miniature.webp',
    outputLarge: 'public/images/artifacts/mughal-miniature-large.webp',
  },
  {
    key: 'raja-ravi-varma',
    name: 'Shakuntala by Raja Ravi Varma',
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Raja_Ravi_Varma_-_Mahabharata_-_Shakuntala.jpg',
    rawFilename: 'raja-ravi-varma-raw.jpg',
    outputNormal: 'public/images/artifacts/raja-ravi-varma.webp',
    outputLarge: 'public/images/artifacts/raja-ravi-varma-large.webp',
  },
];

async function main() {
  const tempDir = path.join(__dirname, '..', 'temp_images');
  if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
  }

  const publicDir = path.join(__dirname, '..', 'public', 'images', 'artifacts');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  for (const item of artifacts) {
    console.log(`\n----------------------------------------`);
    console.log(`Processing: ${item.name}`);
    const rawPath = path.join(tempDir, item.rawFilename);

    if (!fs.existsSync(rawPath)) {
      console.log(`Downloading from ${item.url} ...`);
      try {
        await downloadFile(item.url, rawPath);
        console.log(`Downloaded to ${rawPath}`);
      } catch (err) {
        console.error(`Error downloading ${item.name}:`, err.message);
        continue;
      }
    } else {
      console.log(`Raw file already exists at ${rawPath}`);
    }

    const outNormalPath = path.join(__dirname, '..', item.outputNormal);
    const outLargePath = path.join(__dirname, '..', item.outputLarge);

    console.log(`Optimizing to WebP (${item.outputNormal}) ...`);
    try {
      await processImage(rawPath, outNormalPath, outLargePath);
      console.log(`✓ Successfully processed ${item.name}`);
    } catch (err) {
      console.error(`Error processing ${item.name}:`, err.message);
    }
  }

  console.log(`\n========================================`);
  console.log(`All artifacts successfully processed!`);
}

main().catch(console.error);
