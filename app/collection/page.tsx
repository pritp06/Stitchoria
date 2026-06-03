/**
 * @file app/collection/page.tsx
 * @description The product catalog and gallery collection page.
 * Acts as a Next.js Server Component that fetches product asset metadata
 * and delegates the interactive filtering/searching to CollectionClient.
 *
 * @returns {JSX.Element} The collection client view.
 */

import { getSiteImages } from "@/lib/site-images";
import { CollectionClient } from "./CollectionClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Collection | Stitchoria",
  description: "Browse the Stitchoria scrapbook gallery of handmade crochet creations. Flowers, plushies, keychains, bows, phone cases, and custom crafts."
};

export default async function CollectionPage() {
  const images = await getSiteImages();
  
  return <CollectionClient logo={images.logo} products={images.products} />;
}
