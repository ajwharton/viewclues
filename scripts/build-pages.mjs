import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const distDir = path.join(root, "dist");
const zenoDir = path.join(distDir, "zeno");
const frDir = path.join(distDir, "fr");
const playDir = path.join(distDir, "play");
const gamesDir = path.join(distDir, "games");

// Clean and recreate dist/
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(zenoDir, { recursive: true });
fs.mkdirSync(frDir, { recursive: true });
fs.mkdirSync(playDir, { recursive: true });
fs.mkdirSync(gamesDir, { recursive: true });

// 1. Copy View Clues series hub to dist/index.html (serves at https://viewclues.com/)
fs.copyFileSync(path.join(root, "viewclues-home.html"), path.join(distDir, "index.html"));
fs.copyFileSync(path.join(root, "styles.css"), path.join(distDir, "styles.css"));
fs.mkdirSync(path.join(distDir, "assets", "album"), { recursive: true });
fs.copyFileSync(
  path.join(root, "assets", "album", "page-13.jpg"),
  path.join(distDir, "assets", "album", "page-13.jpg")
);

// 2. Copy the complete English Zeno Cat site into dist/zeno/ (serves at https://viewclues.com/zeno/)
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

fs.cpSync(path.join(root, "assets"), path.join(zenoDir, "assets"), { recursive: true });

// 3. Copy the French sample edition into dist/fr/ (serves at https://viewclues.com/fr/)
fs.cpSync(path.join(root, "fr"), frDir, { recursive: true });

// 4. Copy Zeno's Spyglass mobile web game into dist/play/ (serves at https://viewclues.com/play/)
fs.cpSync(path.join(root, "play"), playDir, { recursive: true });

// 5. Copy View Clues Playroom (4 spatial games) into dist/games/ (serves at https://viewclues.com/games/)
fs.cpSync(path.join(root, "games"), gamesDir, { recursive: true });

// 6. Clean redirects
fs.writeFileSync(
  path.join(distDir, "_redirects"),
  [
    "/zeno /zeno/ 301",
    "/fr /fr/ 301",
    "/fr/zeno /fr/ 301",
    "/fr/zeno/ /fr/ 301",
    "/play /play/ 301",
    "/games /games/ 301",
  ].join("\n") + "\n",
  "utf8"
);

console.log("Built Cloudflare Workers Static Assets output in dist/:");
console.log("  - /          -> View Clues series home (EN)");
console.log("  - /zeno/     -> Zeno (Cat, Where Are You?) (EN)");
console.log("  - /fr/       -> Zeno (Chat, où es-tu ?) (FR sample)");
console.log("  - /play/     -> Zeno's Spyglass (real-world camera game)");
console.log("  - /games/    -> View Clues Playroom (4 spatial games)");
