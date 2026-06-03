/**
 * @file sections/Hero.tsx
 * @description The hero / above-the-fold section of the Stitchoria homepage.
 * Renders a magazine-style editorial layout with layered product photography,
 * brand headline, and call-to-action buttons.
 */

import type { SiteImage } from "@/lib/site-images";
import { Button } from "@/components/Button";
import { Navbar } from "@/components/Navbar";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { YarnThread } from "@/components/YarnThread";
import { navItems } from "@/data/nav";

type HeroProps = {
  logo: SiteImage;
  heroImages: SiteImage[];
};

export function Hero({ logo, heroImages }: HeroProps) {
  const [primary, secondary, tertiary, fourth, fifth] = heroImages;

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <Navbar logo={logo} items={navItems} />
      <YarnThread shape="bow" className="opacity-40" />
      <div className="paper-grain" aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow flex items-center gap-2 font-medium tracking-widest text-pink-deep text-xs uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-pink-deep" />
            Handmade Crochet Studio
          </p>
          <h1 id="hero-title" className="font-heading font-bold text-cocoa leading-tight tracking-tight">
            Handcrafted Creations <br />
            <span className="text-pink-deep font-semibold">Made To Be Cherished</span>
          </h1>
          <p className="text-cocoa-muted font-body text-base md:text-lg mt-6 leading-relaxed max-w-xl">
            From bouquets and plushies to personalized crochet creations, every piece is handcrafted with creativity, craftsmanship, and attention to detail.
          </p>
          <div className="hero__actions flex flex-wrap gap-4 mt-8">
            <Button href="/collection" ariaLabel="Explore Collection">
              Explore Collection
            </Button>
            <Button href="/contact" variant="secondary" ariaLabel="Create Something Custom">
              Create Something Custom
            </Button>
          </div>
        </div>

        <div className="hero__scrapbook relative w-full mt-8 md:mt-0 flex items-center justify-center" aria-label="A scrapbook arrangement of Stitchoria crochet pieces">
          {primary ? (
            <div className="absolute w-[58%] md:w-[50%] lg:w-[52%] aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border-[6px] border-white rotate-[-3deg] hover:rotate-0 transition-all duration-500 hover:scale-[1.02] z-20 left-[2%] top-[3%]">
              <ResponsiveImage image={primary} priority sizes="(max-width: 768px) 58vw, (max-width: 1280px) 26vw, 22vw" className="w-full h-full object-cover" />
            </div>
          ) : null}
          {secondary ? (
            <div className="absolute w-[46%] md:w-[40%] lg:w-[42%] aspect-[1/1] rounded-2xl overflow-hidden shadow-lg border-[6px] border-white rotate-[5deg] hover:rotate-0 transition-all duration-500 hover:scale-[1.02] z-30 right-[2%] top-[6%]">
              <ResponsiveImage image={secondary} priority sizes="(max-width: 768px) 46vw, (max-width: 1280px) 20vw, 17vw" className="w-full h-full object-cover" />
            </div>
          ) : null}
          {tertiary ? (
            <div className="absolute w-[42%] md:w-[36%] lg:w-[38%] aspect-[4/3] rounded-2xl overflow-hidden shadow-md border-[4px] border-white rotate-[-5deg] hover:rotate-0 transition-all duration-500 hover:scale-[1.02] z-10 right-[8%] bottom-[10%]">
              <ResponsiveImage image={tertiary} sizes="(max-width: 768px) 42vw, (max-width: 1280px) 18vw, 15vw" className="w-full h-full object-cover" />
            </div>
          ) : null}
          {fourth ? (
            <div className="absolute w-[34%] md:w-[28%] lg:w-[30%] aspect-[3/4] rounded-2xl overflow-hidden shadow-md border-[4px] border-white rotate-[7deg] hover:rotate-0 transition-all duration-500 hover:scale-[1.02] z-0 left-[6%] bottom-[6%] hidden sm:block">
              <ResponsiveImage image={fourth} sizes="(max-width: 768px) 34vw, (max-width: 1280px) 14vw, 12vw" className="w-full h-full object-cover" />
            </div>
          ) : null}
          {fifth ? (
            <div className="absolute w-[22%] aspect-[1/1] rounded-xl overflow-hidden shadow-sm border-[3px] border-white rotate-[-8deg] hover:rotate-0 transition-all duration-500 hover:scale-[1.02] z-40 right-[0%] bottom-[2%] hidden lg:block">
              <ResponsiveImage image={fifth} sizes="12vw" className="w-full h-full object-cover" />
            </div>
          ) : null}
          <span className="thread-label font-hand text-2xl md:text-3xl text-pink-deep absolute bottom-2 left-1/2 -translate-x-1/2 rotate-[-2deg] bg-white/90 backdrop-blur-sm px-5 py-2 rounded-full border border-pink/20 shadow-md z-40 select-none whitespace-nowrap">
            made one loop at a time
          </span>
        </div>
      </div>
    </section>
  );
}
