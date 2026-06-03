/**
 * @file app/about/page.tsx
 * @description The about/story page of the Stitchoria website.
 * Contains narrative sections detailing the brand's creative vision,
 * craftsmanship standards, and core design philosophies.
 *
 * @returns {JSX.Element} The rendered About page layout.
 */

import Image from "next/image";
import type { Metadata } from "next";
import { getSiteImages } from "@/lib/site-images";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/sections/Footer";
import { navItems } from "@/data/nav";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "About Us | Stitchoria",
  description: "Learn the story of Stitchoria, a premium crochet studio dedicated to creativity, quality craftsmanship, and custom handmade creations."
};

export default async function AboutPage() {
  const images = await getSiteImages();
  
  // Use product images for storytelling
  const portrait = images.products[10] || images.logo;
  const workspaceImage = images.products[15] || images.products[0];

  return (
    <div className="about-page bg-cream">
      <Navbar logo={images.logo} items={navItems} />
      
      <main className="about-main">
        {/* Title */}
        <div className="about-header">
          <span className="handwritten-title">
            Crafted With Passion
          </span>
          <h1 className="about-title">
            The Story Of Stitchoria
          </h1>
          <p className="about-subtitle">
            Stitchoria transforms simple yarn into premium handcrafted creations that bring joy, personality, and meaning into everyday life.
          </p>
        </div>

        {/* Narrative Section 1 */}
        <div className="about-story-row">
          <ScrollReveal direction="right" className="about-image-column">
            <div className="about-story-card about-story-card--rotated-left">
              <div className="about-story-card__img-wrap">
                {portrait && portrait.src ? (
                  <Image 
                    src={portrait.src} 
                    alt="Stitchoria premium handcrafted crochet piece" 
                    width={400} 
                    height={500} 
                    className="about-story-card__img"
                  />
                ) : null}
              </div>
              <p className="about-story-card__caption">
                designed with creative freedom
              </p>
            </div>
          </ScrollReveal>
          
          <ScrollReveal direction="left" className="about-text-column">
            <h2 className="about-section-heading">
              Transforming Ideas Into Art
            </h2>
            <div className="about-text-content">
              <p>
                At Stitchoria, we believe that the beauty of a handmade item lies in the connection between imagination and execution. Every design begins with a spark of creativity, choosing the perfect color harmony and structural planning to bring a unique concept to life.
              </p>
              <p>
                Whether it is a detailed floral bouquet, a character plushie, or a personalized keepsake, our core strength is versatility. If you can imagine it, we dedicate the care, skill, and time necessary to translate that vision into a high-quality crochet creation.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Narrative Section 2 */}
        <div className="about-story-row about-story-row--reverse">
          <ScrollReveal direction="right" className="about-image-column">
            <div className="about-story-card about-story-card--rotated-right">
              <div className="about-story-card__img-wrap">
                {workspaceImage && workspaceImage.src ? (
                  <Image 
                    src={workspaceImage.src} 
                    alt="Handmade crochet craftsmanship process" 
                    width={400} 
                    height={400} 
                    className="about-story-card__img"
                  />
                ) : null}
              </div>
              <p className="about-story-card__caption">
                meticulous attention to detail
              </p>
            </div>
          </ScrollReveal>
          
          <ScrollReveal direction="left" className="about-text-column">
            <h2 className="about-section-heading">
              Why Quality Matters
            </h2>
            <div className="about-text-content">
              <p>
                True craftsmanship is defined by patience. We do not rush our stitches, and we do not compromise on quality. Every row is tension-checked, every joint is securely seamed, and every small detail is hand-finished to ensure durability and aesthetic excellence.
              </p>
              <p>
                This standard ensures that when you hold a Stitchoria creation, you are holding something built to last—a premium, meaningful keepsake that speaks to the patience and passion poured into its design.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Philosophy */}
        <div className="about-philosophy-section">
          <h3 className="about-philosophy-title">
            The Stitchoria Philosophy
          </h3>
          <div className="about-values-grid">
            {[
              { title: "Creativity", desc: "Transforming custom requests and original ideas into beautiful, unique physical items." },
              { title: "Craftsmanship", desc: "Crocheting every loop manually with patience, neat stitches, and dedicated attention to detail." },
              { title: "Quality", desc: "Selecting premium materials and implementing meticulous finishing touches for long-lasting keepsakes." }
            ].map((value, idx) => (
              <ScrollReveal key={value.title} delay={idx * 100} className="about-value-card">
                <span className="about-value-number">0{idx + 1}</span>
                <h4 className="about-value-name">{value.title}</h4>
                <p className="about-value-desc">{value.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </main>
      
      <Footer logo={images.logo} />
    </div>
  );
}
