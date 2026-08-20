/**
 * Generates SVG placeholder assets for USA SELL CO LLC.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const colors = {
  primary: "#12355B",
  secondary: "#E63946",
  accent: "#F4C95D",
  light: "#F7F8FA",
  gray: "#D9DEE5",
  white: "#FFFFFF",
};

function createSvg(width, height, bg, label, sublabel = "", textColor = colors.primary) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="${bg}"/>
  <rect x="20" y="20" width="${width - 40}" height="${height - 40}" fill="none" stroke="${textColor}" stroke-width="1" opacity="0.15" rx="12"/>
  <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="${textColor}" font-family="system-ui, sans-serif" font-size="${Math.min(width, height) * 0.06}" font-weight="600">${label}</text>
  ${sublabel ? `<text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="${textColor}" font-family="system-ui, sans-serif" font-size="${Math.min(width, height) * 0.035}" opacity="0.6">${sublabel}</text>` : ""}
</svg>`;
}

function createLogo() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 48" fill="none" role="img" aria-label="USA SELL CO">
  <rect width="48" height="48" rx="10" fill="#12355B"/>
  <path d="M10 34 L24 12 L38 34" stroke="#F4C95D" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M16 34 H32" stroke="#E63946" stroke-width="3.5" stroke-linecap="round"/>
  <text x="60" y="22" fill="#12355B" font-family="DM Sans, Arial, sans-serif" font-size="16" font-weight="800" letter-spacing="0.5">USA SELL CO</text>
  <text x="60" y="38" fill="#667085" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="600" letter-spacing="1.5">LLC</text>
</svg>`;
}

const root = path.join(__dirname, "..", "public");

fs.mkdirSync(path.join(root, "logo"), { recursive: true });
fs.writeFileSync(path.join(root, "logo", "logo.svg"), createLogo());

const bannerItems = [
  { name: "promo-1.svg", label: "Make Everyday Better", sub: "Shop the Collection", bg: colors.primary, textColor: colors.white },
  { name: "about.svg", label: "Shopping Without the Runaround", sub: "USA SELL CO LLC", bg: "#E8EEF5" },
  { name: "featured.svg", label: "Today's Picks", sub: "Everyday Finds", bg: colors.primary, textColor: colors.white },
];
fs.mkdirSync(path.join(root, "banners"), { recursive: true });
bannerItems.forEach((item) => {
  fs.writeFileSync(
    path.join(root, "banners", item.name),
    createSvg(800, 600, item.bg, item.label, item.sub, item.textColor || colors.primary)
  );
});

console.log("Generated USA SELL CO placeholder assets.");
