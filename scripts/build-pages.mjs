import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const distDir = path.join(root, "dist");
const zenoDir = path.join(distDir, "zeno");

// Clean and recreate dist/
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(zenoDir, { recursive: true });

// 1. Copy View Clues series hub to dist/index.html (serves at https://viewclues.com/)
fs.copyFileSync(path.join(root, "viewclues-home.html"), path.join(distDir, "index.html"));
fs.copyFileSync(path.join(root, "styles.css"), path.join(distDir, "styles.css"));
fs.mkdirSync(path.join(distDir, "assets", "album"), { recursive: true });
fs.copyFileSync(
  path.join(root, "assets", "album", "page-13.jpg"),
  path.join(distDir, "assets", "album", "page-13.jpg")
);

// 2. Copy the complete Zeno Cat site into dist/zeno/ (serves at https://viewclues.com/zeno/)
const zenoFiles = [
  "index.html",
  "hidden-gems.html",
  "styles.css",
  "app.js",
  "9.ZenoLivingRm.jpg",
  "10.ZenoArtRoom.jpg",
  "11.ZenoBedroomSearch.jpg",
];

for (const file of zenoFiles) {
  const src = path.join(root, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(zenoDir, file));
  }
}

// Copy assets directory recursively into dist/zeno/assets
fs.cpSync(path.join(root, "assets"), path.join(zenoDir, "assets"), { recursive: true });

// Add Cloudflare Pages _redirects so /zeno redirects cleanly to /zeno/
fs.writeFileSync(
  path.join(distDir, "_redirects"),
  "/zeno /zeno/ 301\n",
  "utf8"
);

console.log("Built Cloudflare Pages output in dist/:");
console.log("  - /          -> View Clues series home");
console.log("  - /zeno/     -> Zeno (Cat, Where Are You?) full site & puzzles");
