#!/usr/bin/env node
/**
 * Media pipeline for the Gokulum Homes site.
 *
 *   npm run media
 *
 * Reads originals from /source-media and writes web-ready copies to
 * /public/media/<slug>/, plus content/media-manifest.json (sizes, blur
 * placeholders, source resolution). Safe to re-run; it overwrites outputs.
 *
 * Requires ffmpeg on PATH for video. Images use sharp.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "source-media");
const OUT = path.join(ROOT, "public", "media");
const MANIFEST = path.join(ROOT, "content", "media-manifest.json");
const MASTER_LONG_EDGE = 2400;
const ONLY = process.argv.includes("--images-only") ? "images" : process.argv.includes("--videos-only") ? "videos" : "all";

const LATEST = path.join(SRC, "latest");
const L = (stamp, kind = "Image", ext = "jpeg") => path.join(LATEST, `WhatsApp ${kind} 2026-12-18 at ${stamp}.${ext}`);
const P = (n, file) => path.join(SRC, "projects", `project${n}`, file);

/* ------------------------------------------------------------------ */
/* Image jobs: [source, slug, outName, options]                        */
/* ------------------------------------------------------------------ */
const images = [
  // Gokulum Luxera (latest)
  [L("16.29.54"), "latest", "living-room-01"],
  [L("16.31.20"), "latest", "bedroom-01"],
  [L("16.31.31"), "latest", "bedroom-02"],
  [L("16.42.55"), "latest", "facade-day"],
  // Upcoming home (architectural render)
  [path.join(LATEST, "Modern Residence Framed by Lush Greenery.png"), "upcoming", "next-home"],
];

// Stills pulled from video. Reel frames carry burnt-in captions at y≈604–664:
// either a delogo'd frame (only where it was invisible on review) or a crop
// that sits entirely below the caption band.
const REEL = L("16.32.40", "Video", "mp4");
const WALK = L("16.30.29", "Video", "mp4");
const stills = [
  { src: REEL, t: 16.0, out: "bath", vf: "delogo=x=278:y=604:w=170:h=60" },
  { src: REEL, t: 17.5, out: "balcony", vf: "crop=720:600:0:676" },
  { src: REEL, t: 19.2, out: "courtyard-deck", vf: "crop=720:600:0:676" },
  { src: REEL, t: 1.0, out: "facade-dusk", vf: "crop=720:600:0:676" },
  { src: WALK, t: 0.6, out: "sheers", vf: null },
  { src: WALK, t: 4.2, out: "bedroom-walk", vf: null },
];

// Old projects: curated from the previous site's folders (see MEDIA.md).
const old = {
  "park-residence-dlf-phase-iv": { n: 1, cover: "images/7.JPG", gallery: [10, 6, 3, 13, 14, 9, 8, 15, 16, 17, 4], ext: { 6: "JPG", 7: "JPG", 8: "JPG", 13: "JPG", 14: "JPG", 15: "JPG", 16: "JPG", 17: "JPG" } },
  "classic-residence-dlf-phase-i": { n: 2, cover: "Cover.jpg", gallery: [1, 10, 11, 20, 6, 3, 12, 13, 4, 7, 17, 23, 24, 21, 18] },
  "terrace-residence-dlf-phase-i": { n: 3, cover: "Cover.jpg", gallery: [1, 5, 6, 10, 9, 8, 11, 13, 16, 19, 20, 22, 23, 24] },
  "garden-residence-dlf-phase-i": { n: 4, cover: "Cover.jpg", gallery: [3, 16, 2, 6, 7, 8, 12, 14, 17, 21, 25, 28] },
  "the-triplex-dlf-phase-i": { n: 5, cover: "Cover.jpg", gallery: [1] },
};
for (const [slug, cfg] of Object.entries(old)) {
  images.push([P(cfg.n, cfg.cover), slug, "cover"]);
  cfg.gallery.forEach((g, i) => {
    const ext = cfg.ext?.[g] ?? "jpg";
    images.push([P(cfg.n, `images/${g}.${ext}`), slug, `gallery-${String(i + 1).padStart(2, "0")}`]);
  });
}

/* ------------------------------------------------------------------ */
/* Video jobs                                                          */
/* ------------------------------------------------------------------ */
const videos = [
  // Hero "doorway" loop: clean 8.2s walk-through, 60fps → 30fps.
  { src: WALK, out: "walkthrough", ss: 0, t: 8.1, kbps: 1700 },
  // Short ambient loops; sources carry a -90° rotation flag (ffmpeg auto-rotates).
  { src: L("16.28.56", "Video", "mp4"), out: "living-loop-01", ss: 0, t: 3.4, kbps: 1500 },
  { src: L("16.29.04", "Video", "mp4"), out: "living-loop-02", ss: 0, t: 2.9, kbps: 1500 },
];

/* ------------------------------------------------------------------ */
const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {};
const rel = (abs) => "/" + path.relative(path.join(ROOT, "public"), abs).split(path.sep).join("/");
const ensure = (d) => fs.mkdirSync(d, { recursive: true });
const ff = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });

async function writeImage(input, slug, name, srcLongEdge) {
  const dir = path.join(OUT, slug);
  ensure(dir);
  const outFile = path.join(dir, `${name}.jpg`);
  const img = sharp(input, { failOn: "none" }).rotate();
  const buf = await img
    .resize({ width: MASTER_LONG_EDGE, height: MASTER_LONG_EDGE, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true, progressive: true })
    .toBuffer({ resolveWithObject: true });
  fs.writeFileSync(outFile, buf.data);
  const blur = await sharp(buf.data).resize(16, 16, { fit: "inside" }).blur(0.6).jpeg({ quality: 50 }).toBuffer();
  const meta = await sharp(input, { failOn: "none" }).rotate().metadata();
  const sw = meta.autoOrient?.width ?? meta.width;
  const sh = meta.autoOrient?.height ?? meta.height;
  manifest[rel(outFile)] = {
    width: buf.info.width,
    height: buf.info.height,
    srcLongEdge: srcLongEdge ?? Math.max(sw, sh),
    blurDataURL: `data:image/jpeg;base64,${blur.toString("base64")}`,
  };
  console.log("img ", rel(outFile), `${buf.info.width}×${buf.info.height}`, `${Math.round(buf.data.length / 1024)}KB`);
}

async function run() {
  if (ONLY !== "videos") {
    for (const [src, slug, name] of images) {
      if (!fs.existsSync(src)) { console.warn("missing", src); continue; }
      await writeImage(src, slug, name);
    }
    const tmp = path.join(ROOT, ".media-tmp");
    ensure(tmp);
    for (const s of stills) {
      const f = path.join(tmp, `${s.out}.png`);
      ff(["-ss", String(s.t), "-i", s.src, "-frames:v", "1", ...(s.vf ? ["-vf", s.vf] : []), f]);
      await writeImage(f, "latest", s.out, 1280);
    }
    fs.rmSync(tmp, { recursive: true, force: true });
  }

  if (ONLY !== "images") {
    const dir = path.join(OUT, "latest");
    ensure(dir);
    for (const v of videos) {
      const base = path.join(dir, v.out);
      const common = ["-ss", String(v.ss), "-t", String(v.t), "-i", v.src, "-an", "-vf", "scale=720:-2:flags=lanczos,fps=30,format=yuv420p"];
      ff([...common, "-c:v", "libx264", "-profile:v", "high", "-preset", "slow",
        "-b:v", `${v.kbps}k`, "-maxrate", `${Math.round(v.kbps * 1.4)}k`, "-bufsize", `${v.kbps * 2}k`,
        "-movflags", "+faststart", `${base}.mp4`]);
      ff([...common, "-c:v", "libvpx-vp9", "-b:v", `${Math.round(v.kbps * 0.8)}k`, "-deadline", "good",
        "-cpu-used", "2", "-row-mt", "1", `${base}.webm`]);
      const poster = path.join(dir, `${v.out}-poster.png`);
      ff(["-ss", String(v.ss), "-i", v.src, "-frames:v", "1", "-vf", "scale=720:-2", poster]);
      await writeImage(poster, "latest", `${v.out}-poster`, 1280);
      fs.rmSync(poster);
      for (const ext of ["mp4", "webm"]) {
        console.log("vid ", rel(`${base}.${ext}`), `${Math.round(fs.statSync(`${base}.${ext}`).size / 1024)}KB`);
      }
    }
  }

  // Open Graph images (1200×630) from each home's cover.
  if (ONLY !== "videos") {
    const ogDir = path.join(OUT, "og");
    ensure(ogDir);
    const covers = { "gokulum-luxera": path.join(OUT, "latest", "living-room-01.jpg") };
    for (const slug of Object.keys(old)) covers[slug] = path.join(OUT, slug, "cover.jpg");
    for (const [slug, file] of Object.entries(covers)) {
      await sharp(file).resize(1200, 630, { fit: "cover", position: sharp.strategy.attention })
        .jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(ogDir, `${slug}.jpg`));
      console.log("og  ", `/media/og/${slug}.jpg`);
    }
  }

  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  ensure(path.dirname(MANIFEST));
  fs.writeFileSync(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");
  console.log(`manifest: ${Object.keys(sorted).length} entries`);
}

run().catch((e) => { console.error(e); process.exit(1); });
