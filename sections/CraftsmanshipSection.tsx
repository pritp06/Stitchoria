import type { SiteImage } from "@/lib/site-images";
import { AnimatedCard } from "@/components/AnimatedCard";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeader } from "@/components/SectionHeader";
import { craftsmanshipSteps } from "@/data/content";
import { YarnThread } from "@/components/YarnThread";
import { ScrollReveal } from "@/components/ScrollReveal";

type CraftsmanshipSectionProps = {
  images: SiteImage[];
};

export function CraftsmanshipSection({ images }: CraftsmanshipSectionProps) {
  return (
    <section className="section craft relative overflow-hidden" aria-labelledby="craft-title">
      {/* Weave the yarn thread forming a flower around the craftsmanship section */}
      <YarnThread shape="flower" className="opacity-30" />
      
      <div className="section__inner craft__grid relative z-10">
        <div>
          <SectionHeader
            eyebrow="Craftsmanship"
            title="The Art Behind Every Stitch"
            copy="Every creation goes through a meticulous, loving process. No machines, no shortcuts—just hooks, soft yarn, and hours of patient work."
          />
          <ol className="craft-steps mt-8 space-y-6">
            {craftsmanshipSteps.map((step, index) => (
              <li key={step.title} className="craft-step-item flex gap-4 items-start">
                <ScrollReveal delay={index * 80} direction="left">
                  <div className="flex gap-4">
                    <span className="font-hand text-3xl text-pink-deep bg-pink/10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 select-none">
                      {step.number}
                    </span>
                    <div>
                      <h4 className="font-heading text-lg font-medium text-cocoa">{step.title}</h4>
                      <p className="text-cocoa-muted text-sm mt-1 leading-relaxed max-w-md">{step.copy}</p>
                    </div>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>

        <div className="craft-board relative self-center">
          <div className="grid grid-cols-2 gap-4">
            {images.slice(0, 4).map((image, index) => (
              <AnimatedCard key={image.id} className={`craft-tile craft-tile--${index + 1}`} delay={index * 100}>
                <ResponsiveImage image={image} sizes="(max-width: 768px) 43vw, 19vw" className="rounded-lg shadow-sm hover:scale-[1.03] transition-transform duration-500" />
              </AnimatedCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
