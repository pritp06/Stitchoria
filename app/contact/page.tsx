/**
 * @file app/contact/page.tsx
 * @description The contact and custom inquiry page.
 * Server Component that fetches the brand logo assets and renders ContactClient.
 *
 * @returns {JSX.Element} The contact client wrapper.
 */

import { getSiteImages } from "@/lib/site-images";
import { ContactClient } from "./ContactClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Stitchoria",
  description: "Send inquiries for custom crochet bouquets, plushies, hair bows, and custom keepsakes. Chat with Stitchoria directly on WhatsApp or Instagram."
};

export default async function ContactPage() {
  const images = await getSiteImages();
  
  return <ContactClient logo={images.logo} />;
}
