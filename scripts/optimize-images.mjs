import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const imagesDir = path.join(process.cwd(), "public", "images");

const SPECIAL_WIDTHS = {
  "hero-vpp-store.png": { maxWidth: 1080, quality: 80 },
  "editorial-vpp-store.png": { maxWidth: 1280, quality: 78 },
  "vpp-store-logo.png": { maxWidth: 480, quality: 85 },
};

async function run() {
  const files = fs.readdirSync(imagesDir).filter((f) => f.endsWith(".png"));
  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of files) {
    const input = path.join(imagesDir, file);
    const output = path.join(imagesDir, file.replace(/\.png$/, ".webp"));
    const statBefore = fs.statSync(input).size;
    totalBefore += statBefore;

    const config = SPECIAL_WIDTHS[file] ?? { maxWidth: 720, quality: 80 };
    await sharp(input)
      .resize({ width: config.maxWidth, withoutEnlargement: true })
      .webp({ quality: config.quality, effort: 5 })
      .toFile(output);

    const statAfter = fs.statSync(output).size;
    totalAfter += statAfter;
    const saved = Math.round((1 - statAfter / statBefore) * 100);
    console.log(
      `${file} -> ${path.basename(output)} (${Math.round(statBefore / 1024)}KB -> ${Math.round(statAfter / 1024)}KB, -${saved}%)`,
    );
  }

  console.log(
    `\nTotal: ${Math.round(totalBefore / 1024)}KB -> ${Math.round(totalAfter / 1024)}KB (-${Math.round((1 - totalAfter / totalBefore) * 100)}%)`,
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
