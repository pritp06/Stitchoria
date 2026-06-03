import type { SiteImage } from "@/lib/site-images";
import { Button } from "@/components/Button";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeader } from "@/components/SectionHeader";
import { ScrollReveal } from "@/components/ScrollReveal";

type InstagramSectionProps = {
  images: SiteImage[];
};

export function InstagramSection({ images }: InstagramSectionProps) {
  // Let's use a nice set of 6 product closeups to represent our Instagram feed
  const posts = images.slice(0, 6);

  return (
    <section className="section instagram relative overflow-hidden bg-cream-deep/45" id="instagram" aria-labelledby="instagram-title">
      <div className="section__inner relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="Instagram Studio"
            title="Follow the Studio Making"
            copy="Get a daily look inside the workspace. We post works in progress, yarn selection palettes, color matching tests, and behind-the-scenes stories of Stitchoria."
          />
          <ScrollReveal direction="left">
            <Button href="https://www.instagram.com/the_stitchoria/" variant="secondary" ariaLabel="Visit Stitchoria on Instagram">
              @the_stitchoria
            </Button>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {posts.map((image, index) => (
            <ScrollReveal key={image.id} delay={index * 80} className="group">
              <a 
                href="https://www.instagram.com/the_stitchoria/"
                target="_blank"
                rel="noreferrer"
                className="block relative aspect-square overflow-hidden rounded-xl lg:rounded-2xl bg-cream border border-cocoa/10 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              >
                <ResponsiveImage 
                  image={image} 
                  sizes="(max-width: 768px) 44vw, (max-width: 1024px) 30vw, 15vw" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-cocoa/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <svg 
                    className="w-6 h-6 text-cream fill-current" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
