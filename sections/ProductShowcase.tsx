import type { SiteImage } from "@/lib/site-images";
import { Button } from "@/components/Button";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeader } from "@/components/SectionHeader";
import { YarnThread } from "@/components/YarnThread";
import { ScrollReveal } from "@/components/ScrollReveal";

type ProductShowcaseProps = {
  products: SiteImage[];
};

export function ProductShowcase({ products }: ProductShowcaseProps) {
  // Let's take a selection of 8 featured products for the home page collage
  const featured = products.slice(0, 8);

  // Creative tilt classes for scrapbook feeling
  const tilts = [
    "rotate-[-1.5deg] hover:rotate-0 translate-y-2",
    "rotate-[1deg] hover:rotate-0 -translate-y-2",
    "rotate-[-2deg] hover:rotate-0 translate-y-4",
    "rotate-[1.5deg] hover:rotate-0 -translate-y-4",
    "rotate-[-1deg] hover:rotate-0 translate-y-1",
    "rotate-[2deg] hover:rotate-0 -translate-y-1",
    "rotate-[-1.2deg] hover:rotate-0 translate-y-3",
    "rotate-[1.3deg] hover:rotate-0 -translate-y-3"
  ];

  return (
    <section className="section collection relative overflow-hidden" id="collection" aria-labelledby="collection-title">
      {/* Weave yarn thread forming cherries */}
      <YarnThread shape="cherry" className="opacity-35" />
      
      <div className="section__inner relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="Featured Creations"
            title="Handcrafted Keepsakes"
            copy="A slow curation of soft characters, floral bouquets, and cozy accessories. Each piece is unique, carrying its own texture and handwork details."
          />
          <ScrollReveal direction="left">
            <Button href="/collection" variant="primary">
              View Full Collection
            </Button>
          </ScrollReveal>
        </div>

        {/* Creative collage layout instead of standard strict grids */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10 mt-12">
          {featured.map((product, index) => {
            const isFeaturedTwo = index === 0 || index === 1;
            return (
              <ScrollReveal 
                key={product.id} 
                delay={index * 100}
                className={isFeaturedTwo ? "lg:col-span-2" : ""}
              >
                <article 
                  className={`product-card p-3 rounded-xl bg-linen border border-cocoa/10 shadow-sm transition-all duration-500 hover:shadow-md ${tilts[index % tilts.length]}`}
                >
                  <div className={`overflow-hidden rounded-lg bg-cream-deep ${isFeaturedTwo ? "aspect-[4/5] lg:aspect-[4/3]" : "aspect-[4/5]"}`}>
                    <ResponsiveImage 
                      image={product} 
                      sizes={isFeaturedTwo ? "(max-width: 768px) 44vw, (max-width: 1024px) 28vw, 42vw" : "(max-width: 768px) 44vw, (max-width: 1024px) 28vw, 21vw"}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
                    />
                  </div>
                  <div className="mt-3 px-1 pb-1">
                    <span className="text-[10px] text-pink font-semibold uppercase tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="font-heading text-base font-medium text-cocoa leading-tight mt-0.5">
                      {product.title}
                    </h3>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
