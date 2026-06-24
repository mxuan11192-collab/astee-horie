/**
 * Extract PNG images from catalogue PPTX, organized per slide.
 * Run: node scripts/extract-ppt-images.mjs
 */
import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const pptxPath =
  process.env.PPTX_PATH ||
  "C:\\Users\\AHVN\\Downloads\\Beige Neutral Luxury Elegant Furniture Product Line Catalogue Presentation.pptx";
const tempZip = path.join(root, ".tmp-catalogue.zip");
const extractDir = path.join(root, ".tmp-pptx-extract");
const outDir = path.join(root, "public", "images", "catalogue");

const SLIDE_MEDIA = {
  1: ["image2.png", "image1.png"],
  2: ["image7.png", "image3.png", "image5.png", "image8.png"],
  3: ["image9.png", "image8.png"],
  4: ["image10.png", "image11.png", "image12.png", "image13.png", "image14.png"],
  5: ["image15.png", "image16.png"],
  6: ["image17.png", "image18.png", "image19.png", "image20.png"],
  7: [
    "image21.png",
    "image22.png",
    "image23.png",
    "image24.png",
    "image27.png",
    "image28.png",
    "image29.png",
  ],
  8: ["image30.png", "image31.png", "image12.png", "image22.png"],
  9: ["image32.png"],
  10: ["image33.png", "image34.png"],
};

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function main() {
  if (!fs.existsSync(pptxPath)) {
    console.error("PPTX not found:", pptxPath);
    process.exit(1);
  }

  fs.copyFileSync(pptxPath, tempZip);
  if (fs.existsSync(extractDir)) {
    fs.rmSync(extractDir, { recursive: true, force: true });
  }
  fs.mkdirSync(extractDir, { recursive: true });

  execSync(
    `powershell -NoProfile -Command "Expand-Archive -LiteralPath '${tempZip.replace(/'/g, "''")}' -DestinationPath '${extractDir.replace(/'/g, "''")}' -Force"`,
    { stdio: "inherit" },
  );

  const mediaDir = path.join(extractDir, "ppt", "media");
  if (!fs.existsSync(mediaDir)) {
    console.error("No ppt/media in extract");
    process.exit(1);
  }

  if (fs.existsSync(outDir)) {
    fs.rmSync(outDir, { recursive: true, force: true });
  }

  const manifest = { slides: [] };

  for (const [slideNum, files] of Object.entries(SLIDE_MEDIA)) {
    const slide = Number(slideNum);
    const images = [];

    files.forEach((file, index) => {
      const src = path.join(mediaDir, file);
      if (!fs.existsSync(src)) {
        console.warn("Missing:", file);
        return;
      }
      const destName = index === 0 ? "hero.png" : `${String(index).padStart(2, "0")}.png`;
      const dest = path.join(outDir, `slide-${String(slide).padStart(2, "0")}`, destName);
      copyFile(src, dest);
      images.push(`/images/catalogue/slide-${String(slide).padStart(2, "0")}/${destName}`);
    });

    if (images.length > 0) {
      manifest.slides.push({ slide, hero: images[0], images });
    }
  }

  const manifestPath = path.join(root, "src", "data", "ppt-media.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log("Wrote", manifestPath);
  console.log("Extracted", manifest.slides.length, "slides");

  fs.unlinkSync(tempZip);
  fs.rmSync(extractDir, { recursive: true, force: true });
}

main();
