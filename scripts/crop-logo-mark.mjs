import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const src = path.join(root, "public/images/logo/astee-horie.png");
const dst = path.join(root, "public/images/logo/astee-horie-mark.png");

const { width = 1024, height = 581 } = await sharp(src).metadata();
const cropHeight = Math.round(height * 0.56);

const cropped = await sharp(src)
  .extract({ left: 0, top: 0, width, height: cropHeight })
  .toBuffer();

await sharp(cropped)
  .trim({ threshold: 12 })
  .resize(400, 110, {
    fit: "contain",
    background: { r: 255, g: 255, b: 255, alpha: 1 },
  })
  .extend({
    top: 10,
    bottom: 10,
    left: 10,
    right: 10,
    background: { r: 255, g: 255, b: 255, alpha: 1 },
  })
  .png()
  .toFile(dst);

const out = await sharp(dst).metadata();
console.log(`Created ${dst} (${out.width}x${out.height})`);
