/**
 * Downloads unique Unsplash images for USA SELL CO LLC marketplace.
 * Hero, categories, banners, lifestyle, products (×2), and review photos.
 * Uses direct images.unsplash.com URLs — no API key required.
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

const POOLS = {
  electronics: [
    "photo-1609091839311-b348d03b8aa3",
    "photo-1550009158-9ebf69173e03",
    "photo-1519558260268-cde7e03a0152",
    "photo-1484704849700-f032a568e944",
    "photo-1507473885765-e6ed557fad36",
  ],
  homeKitchen: [
    "photo-1556911220-e15b29be8c8f",
    "photo-1556910103-1c02745aae4d",
    "photo-1585515320310-259814833e95",
    "photo-1556912172-45b7abe8b7e1",
    "photo-1570222094114-d541195574e9",
  ],
  bathroom: [
    "photo-1584622650111-993a426fbf0a",
    "photo-1620626011764-996317b8d101",
    "photo-1600566753190-17fedebaa088",
  ],
  toys: [
    "photo-1587654780291-39c9404d746b",
    "photo-1566576912321-d58ddd7a6088",
    "photo-1515488042361-ee00e5178171",
    "photo-1596462502278-27bfdc403348",
  ],
  pets: [
    "photo-1583511655852-d21ac8a622af",
    "photo-1548199973-03cce0cfb87f",
    "photo-1450778869180-41d0601e046e",
  ],
  beauty: [
    "photo-1596462502278-27bfdc403348",
    "photo-1522335780783-8b0812a2bb33",
    "photo-1612817288484-6f916006177a",
  ],
  sports: [
    "photo-1592432670736-3299669ea351",
    "photo-1518611012118-696072aa579a",
    "photo-1571019614242-c5c5dee9f50b",
    "photo-1504280390367-361c6d9f38f4",
  ],
  office: [
    "photo-1497366216548-37526070297c",
    "photo-1486312338219-ce68d2c6f44d",
    "photo-1593062096039-9a26b09da705",
  ],
  fashion: [
    "photo-1553062407-98eeb64c6a62",
    "photo-1523381210434-271e8be1f52b",
    "photo-1434389677669-e08b4cac3105",
  ],
  baby: [
    "photo-1515488042361-ee00e5178171",
    "photo-1555252337-59f4fe5e5c77",
    "photo-1519689680058-324335c77eba",
  ],
  health: [
    "photo-1571019614242-c5c5dee9f50b",
    "photo-1506126613408-eca07ce68773",
    "photo-1544367567-0f2fcb009e0b",
  ],
  travel: [
    "photo-1469854523086-cc02fe5d8800",
    "photo-1488646953014-85cb44e25828",
    "photo-1500530855697-b586d89ba3ee",
  ],
  lifestyle: [
    "photo-1600585154340-be6161a56a0c",
    "photo-1497366811353-6870744d04b2",
    "photo-1511895426328-dc8714191300",
    "photo-1504280390367-361c6d9f38f4",
    "photo-1488646953014-85cb44e25828",
    "photo-1498050108023-c5249f4df085",
  ],
};

const CATEGORY_SLUG_POOL = {
  electronics: POOLS.electronics,
  "home-kitchen": POOLS.homeKitchen,
  bathroom: POOLS.bathroom,
  "educational-toys": POOLS.toys,
  "pet-supplies": POOLS.pets,
  beauty: POOLS.beauty,
  "sports-outdoors": POOLS.sports,
  "office-supplies": POOLS.office,
  "fashion-accessories": POOLS.fashion,
  "baby-products": POOLS.baby,
  "toys-games": POOLS.toys,
  "health-wellness": POOLS.health,
  travel: POOLS.travel,
};

const PRODUCT_PRIMARY = {
  "air-fryer": "photo-1570222094114-d541195574e9",
  "coffee-grinder": "photo-1517668808822-9ebb02f2a0e6",
  "bath-towel-set": "photo-1584622650111-993a426fbf0a",
  "dog-bed": "photo-1583511655852-d21ac8a622af",
  "yoga-mat": "photo-1592432670736-3299669ea351",
  "soft-plush-blanket": "photo-1519689680058-324335c77eba",
  "portable-power-bank-65w": "photo-1609091839311-b348d03b8aa3",
  "wireless-hdmi-cast-kit": "photo-1550009158-9ebf69173e03",
  "arc-smart-floor-lamp": "photo-1507473885765-e6ed557fad36",
  "ceramic-nonstick-skillet-set": "photo-1556910103-1c02745aae4d",
  "countertop-ice-maker": "photo-1556912172-45b7abe8b7e1",
  "bamboo-bath-mat-set": "photo-1620626011764-996317b8d101",
  "magnetic-building-tiles": "photo-1587654780291-39c9404d746b",
  "kids-science-lab-kit": "photo-1566576912321-d58ddd7a6088",
  "automatic-pet-fountain": "photo-1548199973-03cce0cfb87f",
  "jade-roller-gua-sha-set": "photo-1612817288484-6f916006177a",
  "heated-eyelash-curler": "photo-1522335780783-8b0812a2bb33",
  "adjustable-kettlebell": "photo-1571019614242-c5c5dee9f50b",
  "camping-hammock-double": "photo-1504280390367-361c6d9f38f4",
  "cork-desk-pad-xl": "photo-1497366216548-37526070297c",
  "vertical-laptop-dock": "photo-1486312338219-ce68d2c6f44d",
  "weekender-duffel-bag": "photo-1553062407-98eeb64c6a62",
  "cashmere-blend-scarf": "photo-1434389677669-e08b4cac3105",
  "white-noise-sleep-machine": "photo-1555252337-59f4fe5e5c77",
  "wooden-train-set-deluxe": "photo-1515488042361-ee00e5178171",
  "outdoor-lawn-games-kit": "photo-1596462502278-27bfdc403348",
  "smart-body-scale": "photo-1506126613408-eca07ce68773",
  "silk-sleep-mask-set": "photo-1544367567-0f2fcb009e0b",
  "compression-packing-cubes": "photo-1469854523086-cc02fe5d8800",
  "tsa-toiletry-bottle-kit": "photo-1488646953014-85cb44e25828",
};

const CATEGORY_IMAGES = {
  electronics: "photo-1550009158-9ebf69173e03",
  "home-kitchen": "photo-1556911220-e15b29be8c8f",
  bathroom: "photo-1620626011764-996317b8d101",
  "educational-toys": "photo-1566576912321-d58ddd7a6088",
  "pet-supplies": "photo-1450778869180-41d0601e046e",
  beauty: "photo-1612817288484-6f916006177a",
  "sports-outdoors": "photo-1518611012118-696072aa579a",
  "office-supplies": "photo-1497366216548-37526070297c",
  "fashion-accessories": "photo-1523381210434-271e8be1f52b",
  "baby-products": "photo-1515488042361-ee00e5178171",
  "toys-games": "photo-1587654780291-39c9404d746b",
  "health-wellness": "photo-1506126613408-eca07ce68773",
  travel: "photo-1469854523086-cc02fe5d8800",
};

function unsplashUrl(photoId, width) {
  return `https://images.unsplash.com/${photoId}?fm=jpg&q=85&w=${width}&auto=format&fit=crop`;
}

function parseProducts() {
  const content = fs.readFileSync(path.join(ROOT, "data", "products.ts"), "utf8");
  const blocks = content.split(/\n  \{/);
  const products = [];
  for (const block of blocks.slice(1)) {
    const slug = block.match(/slug: "([^"]+)"/)?.[1];
    const categorySlug = block.match(/categorySlug: "([^"]+)"/)?.[1];
    if (slug && categorySlug) products.push({ slug, categorySlug });
  }
  return products;
}

function buildTargets() {
  const products = parseProducts();
  const targets = [];

  targets.push({ file: "hero/hero-1.jpg", width: 2000, photoId: "photo-1600585154340-be6161a56a0c" });
  targets.push({ file: "banners/about.jpg", width: 1600, photoId: "photo-1600210492486-724fe5c67fb0" });
  targets.push({ file: "banners/featured.jpg", width: 1600, photoId: "photo-1616486338812-3dadae4b4ace" });
  targets.push({ file: "banners/lifestyle-home.jpg", width: 1400, photoId: POOLS.lifestyle[0] });
  targets.push({ file: "banners/lifestyle-office.jpg", width: 1200, photoId: POOLS.lifestyle[1] });
  targets.push({ file: "banners/lifestyle-family.jpg", width: 1200, photoId: POOLS.lifestyle[2] });
  targets.push({ file: "banners/lifestyle-weekend.jpg", width: 1200, photoId: POOLS.lifestyle[3] });
  targets.push({ file: "banners/lifestyle-travel.jpg", width: 1200, photoId: POOLS.lifestyle[4] });
  targets.push({ file: "banners/lifestyle-creator.jpg", width: 1200, photoId: POOLS.lifestyle[5] });

  for (const [slug, photoId] of Object.entries(CATEGORY_IMAGES)) {
    targets.push({ file: `categories/${slug}.jpg`, width: 800, photoId });
  }

  for (const product of products) {
    const primaryId = PRODUCT_PRIMARY[product.slug];
    const pool = CATEGORY_SLUG_POOL[product.categorySlug] || POOLS.lifestyle;
    const secondaryId = pool.find((id) => id !== primaryId) || pool[0];

    targets.push({
      file: `products/${product.slug}-1.jpg`,
      width: 900,
      photoId: primaryId || pool[0],
    });
    targets.push({
      file: `products/${product.slug}-2.jpg`,
      width: 900,
      photoId: secondaryId,
    });
  }

  const reviewPool = [...POOLS.lifestyle, ...POOLS.electronics, ...POOLS.homeKitchen];
  for (let i = 1; i <= 8; i++) {
    targets.push({
      file: `reviews/review-${i}.jpg`,
      width: 600,
      photoId: reviewPool[i - 1] || reviewPool[0],
    });
  }

  return targets;
}

async function download(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "USASellCoLLC/1.0 (image-setup)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 5000) throw new Error("File too small");
  return buf;
}

function getFallbackPool() {
  return [...new Set(Object.values(POOLS).flat())];
}

async function main() {
  const targets = buildTargets();
  const fallback = getFallbackPool();
  let ok = 0;
  let fail = 0;

  for (const target of targets) {
    const outPath = path.join(PUBLIC, target.file);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });

    let photoId = target.photoId;
    let success = false;

    for (let attempt = 0; attempt < 4 && !success; attempt++) {
      try {
        const buf = await download(unsplashUrl(photoId, target.width));
        fs.writeFileSync(outPath, buf);
        ok++;
        success = true;
        console.log(`✓ ${target.file}`);
      } catch (err) {
        photoId = fallback[(crypto.randomInt(fallback.length) + attempt) % fallback.length];
        if (attempt === 3) {
          fail++;
          console.error(`✗ ${target.file}: ${err.message}`);
        }
      }
    }
  }

  console.log(`\nDone. ${ok} downloaded, ${fail} failed.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
