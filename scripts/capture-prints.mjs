import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const targetDir = path.resolve("assets/prints-whatsapp");
const publicTargetDir = path.resolve("public/prints-whatsapp");

fs.mkdirSync(targetDir, { recursive: true });
fs.mkdirSync(publicTargetDir, { recursive: true });

async function run() {
  const browser = await chromium.launch();

  // Desktop captures
  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await desktopContext.newPage();

  console.log("Capturing Desktop screens...");
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(targetDir, "01-desktop-hero-banner.png"), clip: { x: 0, y: 0, width: 1440, height: 780 } });

  // Categories section
  const categoriesElem = await page.$("section:has-text('Categorias')") || await page.$("section:has-text('Escolha')");
  if (categoriesElem) {
    await categoriesElem.screenshot({ path: path.join(targetDir, "02-desktop-categorias.png") });
  }

  // Featured section
  const featuredElem = await page.$("section:has-text('Favoritos')") || await page.$("section:has-text('Destaques')");
  if (featuredElem) {
    await featuredElem.screenshot({ path: path.join(targetDir, "03-desktop-destaques.png") });
  }

  // Catalog page
  await page.goto("http://localhost:3000/catalogo", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(targetDir, "04-desktop-catalogo.png"), fullPage: false });

  // Product detail page
  await page.goto("http://localhost:3000/produto/vestido-aurora-terracota", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(targetDir, "05-desktop-produto-detalhe.png"), fullPage: false });

  // Cart page
  await page.goto("http://localhost:3000/carrinho", { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(targetDir, "06-desktop-carrinho.png"), fullPage: false });

  // Mobile captures (Perfect for WhatsApp)
  console.log("Capturing Mobile screens (WhatsApp format)...");
  const mobileContext = await browser.newContext({
    viewport: { width: 430, height: 932 },
    deviceScaleFactor: 2,
    isMobile: true,
  });
  const mobilePage = await mobileContext.newPage();

  // Mobile Home / Hero
  await mobilePage.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await mobilePage.screenshot({ path: path.join(targetDir, "07-mobile-hero-home.png") });

  // Mobile Catalog
  await mobilePage.goto("http://localhost:3000/catalogo", { waitUntil: "networkidle" });
  await mobilePage.screenshot({ path: path.join(targetDir, "08-mobile-catalogo.png") });

  // Mobile Product
  await mobilePage.goto("http://localhost:3000/produto/vestido-aurora-terracota", { waitUntil: "networkidle" });
  await mobilePage.screenshot({ path: path.join(targetDir, "09-mobile-produto-vestido.png") });

  await mobilePage.goto("http://localhost:3000/produto/blazer-alfaiataria-camel", { waitUntil: "networkidle" });
  await mobilePage.screenshot({ path: path.join(targetDir, "10-mobile-produto-blazer.png") });

  // Copy to public directory as well
  const files = fs.readdirSync(targetDir);
  for (const file of files) {
    fs.copyFileSync(path.join(targetDir, file), path.join(publicTargetDir, file));
  }

  await browser.close();
  console.log(`Screenshots successfully saved to: ${targetDir}`);
}

run().catch((err) => {
  console.error("Error capturing screenshots:", err);
  process.exit(1);
});
