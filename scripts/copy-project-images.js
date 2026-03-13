/**
 * Copies project images from assets to public/projects.
 * Run: node scripts/copy-project-images.js
 *
 * If assets are elsewhere, set ASSETS_DIR below.
 */

const fs = require("fs");
const path = require("path");

const ASSETS_DIR = path.join(__dirname, "../assets");
const PROJECT_IMAGES_DIR = path.join(__dirname, "../public/projects");

// Map: target filename -> possible source filenames (partial match)
const IMAGE_MAP = [
  { target: "outdoor-light.png", desc: "outdoor light on brick" },
  { target: "kitchen-faucet-1.png", desc: "kitchen faucet pull-down" },
  { target: "sink-1.png", desc: "stainless sink overhead" },
  { target: "faucet-2.png", desc: "modern faucet" },
  { target: "electrical-work.png", desc: "electrical wiring" },
  { target: "kitchen-sink-double.png", desc: "double basin sink" },
  { target: "sink-2.png", desc: "sink granite counter" },
];

function findAssetsDir() {
  const home = process.env.USERPROFILE || process.env.HOME;
  const candidates = [
    ASSETS_DIR,
    path.join(process.cwd(), "assets"),
    path.join(home, ".cursor", "projects", "c-Users-wero9-Downloads-handyman", "assets"),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir);
      if (files.some((f) => f.endsWith(".png"))) return dir;
    }
  }
  return null;
}

function main() {
  if (!fs.existsSync(PROJECT_IMAGES_DIR)) {
    fs.mkdirSync(PROJECT_IMAGES_DIR, { recursive: true });
  }

  const assetsDir = findAssetsDir();
  if (!assetsDir) {
    console.log("Assets folder not found. Please copy your 7 images manually to:");
    console.log("  " + PROJECT_IMAGES_DIR);
    console.log("\nRename them to:");
    IMAGE_MAP.forEach(({ target }) => console.log("  - " + target));
    process.exit(1);
  }

  const files = fs.readdirSync(assetsDir).filter((f) => f.endsWith(".png"));
  if (files.length < 7) {
    console.log(`Found only ${files.length} PNG(s) in assets. Need 7.`);
  }

  const byIndex = files.sort().slice(0, 7);
  IMAGE_MAP.forEach(({ target }, i) => {
    const src = path.join(assetsDir, byIndex[i] || "placeholder.png");
    const dest = path.join(PROJECT_IMAGES_DIR, target);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
      console.log("Copied:", target);
    } else {
      console.log("Skip (missing):", target);
    }
  });

  console.log("\nDone. Check public/projects/");
}

main();
