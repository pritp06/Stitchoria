import type { SiteImage } from "@/lib/site-images";
import { Button } from "@/components/Button";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeader } from "@/components/SectionHeader";
import { YarnThread } from "@/components/YarnThread";
import { ScrollReveal } from "@/components/ScrollReveal";

type CustomOrdersProps = {
  images: SiteImage[];
};

export function CustomOrders({ images }: CustomOrdersProps) {
  const customExamples = [
    { title: "Custom Gifts", desc: "Thoughtful, tailor-made keepsakes for birthdays, anniversaries, or special milestones." },
    { title: "Plushies & Dolls", desc: "Soft, friendly creatures customized with your choice of characters, details, and colors." },
    { title: "Bouquets & Flowers", desc: "Everlasting floral arrangements that never fade, crocheted in your favorite color schemes." },
    { title: "Personalized Items", desc: "From customized name keychains to unique accessories that reflect your style." }
  ];

  return (
    <section className="section custom relative overflow-hidden" id="custom-orders" aria-labelledby="custom-title">
      {/* Weave yarn thread forming a heart */}
      <YarnThread shape="heart" className="opacity-30" />
      
      <div className="section__inner custom__grid relative z-10">
        <div className="custom__photos relative min-h-[380px] md:min-h-[480px]">
          {images.slice(0, 3).map((image, index) => {
            const rotations = ["rotate-[-4deg]", "rotate-[3deg]", "rotate-[-2deg]"];
            const alignments = [
              "left-2 top-2 z-10 w-[52%] lg:w-[46%] lg:top-4 lg:left-0",
              "right-2 top-16 z-20 w-[50%] lg:w-[44%] lg:top-20 lg:right-0",
              "left-12 bottom-2 z-30 w-[48%] lg:w-[42%] lg:bottom-4 lg:left-14"
            ];
            return (
              <ScrollReveal 
                key={image.id} 
                delay={index * 120} 
                className={`absolute aspect-[4/5] ${alignments[index]}`}
              >
                <div className={`p-2 bg-white rounded-xl border border-cocoa/10 shadow-md transition-all duration-500 hover:scale-105 hover:rotate-0 hover:z-40 ${rotations[index]}`}>
                  <ResponsiveImage image={image} sizes="(max-width: 768px) 45vw, (max-width: 1024px) 25vw, 20vw" className="w-full h-full object-cover rounded-lg" />
                </div>
              </ScrollReveal>
            );
          })}
        </div>
        
        <div className="flex flex-col justify-center">
          <SectionHeader
            eyebrow="Custom Creations"
            title="Have An Idea? Let's Create It Together."
            copy="Looking for something unique? From bouquets and plushies to personalized gifts and one-of-a-kind crochet creations, Stitchoria specializes in bringing ideas to life through handmade craftsmanship."
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            {customExamples.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 80} direction="up">
                <div className="p-4 rounded-xl border border-dashed border-cocoa/20 bg-cream/40 hover:bg-cream-deep/60 transition-colors">
                  <h4 className="font-heading text-base font-semibold text-cocoa">{item.title}</h4>
                  <p className="text-cocoa-muted text-xs mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          
          <ScrollReveal delay={200} className="mt-8">
            <Button
              href="https://wa.me/919725895156?text=Hello%20Stitchoria,%0A%0AI%20visited%20your%20website%20and%20I'm%20interested%20in%20a%20crochet%20creation.%0A%0AI%20would%20like%20to%20know%20more%20about:%0A[Product%20Name%20/%20Custom%20Idea]%0A%0AThank%20you."
              ariaLabel="Start a custom order conversation on WhatsApp"
            >
              Start a WhatsApp Request
            </Button>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
