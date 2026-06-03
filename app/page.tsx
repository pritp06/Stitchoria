/**
 * @file app/page.tsx
 * @description The main landing/home page of the Stitchoria website.
 * Serves as a Server Component that asynchronously fetches site assets
 * and distributes them to core homepage components (Hero, Brand, Showcase, etc.).
 *
 * @returns {JSX.Element} The rendered homepage structure.
 */

import { ContactCTA } from "@/sections/ContactCTA";
import { CraftsmanshipSection } from "@/sections/CraftsmanshipSection";
import { CustomOrders } from "@/sections/CustomOrders";
import { Footer } from "@/sections/Footer";
import { Hero } from "@/sections/Hero";
import { BrandSection } from "@/sections/BrandSection";
import { InstagramSection } from "@/sections/InstagramSection";
import { ProductShowcase } from "@/sections/ProductShowcase";
import { getSiteImages } from "@/lib/site-images";

export default async function Home() {
  const images = await getSiteImages();

  return (
    <>
      <Hero logo={images.logo} heroImages={images.products.slice(0, 5)} />
      <main>
        <BrandSection />
        <CraftsmanshipSection images={images.products.slice(5, 9)} />
        <ProductShowcase products={images.products.slice(0, 8)} />
        <CustomOrders images={images.products.slice(9, 15)} />
        <InstagramSection images={images.products.slice(15, 21)} />
        <ContactCTA logo={images.logo} />
      </main>
      <Footer logo={images.logo} />
    </>
  );
}
