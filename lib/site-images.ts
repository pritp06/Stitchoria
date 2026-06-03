/**
 * @file lib/site-images.ts
 * @description Core server utility for listing assets and brand logos from the local filesystem.
 * Scans directories dynamically and maps results against the static `PRODUCT_METADATA` database
 * to provide fully typed, search-optimized `SiteImage` models.
 *
 * @returns {Promise<SiteImages>} Typed object mapping logo and products images.
 */

import { promises as fs } from "node:fs";
import path from "node:path";

export type SiteImage = {
  id: string;
  src: string;
  alt: string;
  fileName: string;
  widthHint: number;
  heightHint: number;
  title: string;
  category: string;
};

export type SiteImages = {
  logo: SiteImage;
  products: SiteImage[];
};

const IMAGE_EXTENSIONS = new Set([".avif", ".gif", ".jpeg", ".jpg", ".png", ".webp"]);

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

import { PRODUCT_METADATA } from "@/data/productsMetadata";

function createImage(folder: "assets" | "logo", fileName: string, index: number): SiteImage {
  const meta = folder === "assets" ? PRODUCT_METADATA[fileName] : null;
  const cleanedName = fileName.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ");
  const fallbackAlt =
    folder === "logo"
      ? "Stitchoria handmade crochet brand logo"
      : `Handmade crochet piece from Stitchoria collection ${index + 1}`;

  const finalAlt = meta ? meta.alt : (cleanedName.trim().length > 4 ? `${cleanedName}, handmade crochet by Stitchoria` : fallbackAlt);
  const title = meta ? meta.title : (folder === "logo" ? "Stitchoria Logo" : cleanedName);
  const category = meta ? meta.category : (folder === "logo" ? "Branding" : "Custom Creations");

  return {
    id: `${folder}-${slugify(fileName)}-${index}`,
    src: `/api/assets/${folder}/${encodeURIComponent(fileName)}`,
    alt: finalAlt,
    fileName,
    // Provide clean, portrait-oriented aspect ratios for Pinterest/Scrapbook layout
    widthHint: index % 3 === 0 ? 1000 : 800,
    heightHint: index % 3 === 0 ? 1250 : 1200,
    title,
    category
  };
}

async function listImages(folder: "assets" | "logo") {
  const directory = path.join(process.cwd(), folder);
  const entries = await fs.readdir(directory, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
    .map((entry, index) => createImage(folder, entry.name, index));
}

export async function getSiteImages(): Promise<SiteImages> {
  const [products, logos] = await Promise.all([listImages("assets"), listImages("logo")]);
  const logo = logos[0] ?? {
    id: "logo-fallback",
    src: "",
    alt: "Stitchoria",
    fileName: "logo",
    widthHint: 600,
    heightHint: 600
  };

  return {
    logo,
    products
  };
}
