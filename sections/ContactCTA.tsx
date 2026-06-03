import Image from "next/image";
import type { SiteImage } from "@/lib/site-images";
import { Button } from "@/components/Button";
import { SectionHeader } from "@/components/SectionHeader";
import { ScrollReveal } from "@/components/ScrollReveal";

type ContactCTAProps = {
  logo: SiteImage;
};

export function ContactCTA({ logo }: ContactCTAProps) {
  return (
    <section className="section contact relative overflow-hidden" id="contact" aria-labelledby="contact-title">
      <div className="section__inner contact__panel relative z-10 p-8 md:p-16 rounded-2xl bg-cream-deep/30 border border-dashed border-cocoa/20">
        <ScrollReveal direction="up" className="flex flex-col items-center">
          {logo.src ? (
            <Image 
              src={logo.src} 
              alt="Stitchoria Logo" 
              width={90} 
              height={90} 
              className="rounded-full object-cover border-4 border-cream shadow-md mb-6 hover:scale-105 transition-transform duration-300"
            />
          ) : null}
          
          <span className="font-hand text-3xl text-pink-deep mb-2 rotate-[-2deg]">
            Handmade With Love
          </span>
          
          <SectionHeader
            eyebrow="Get In Touch"
            title="Ready To Create Something Special?"
            copy="Whether you want to purchase an existing creation, ask about color options, or suggest a completely custom request, we are here to talk."
            align="center"
          />
          
          <div className="contact__actions flex flex-wrap gap-4 mt-8 justify-center">
            <Button 
              href="https://wa.me/919725895156?text=Hello%20Stitchoria,%0A%0AI%20visited%20your%20website%20and%20I'm%20interested%20in%20a%20crochet%20creation.%0A%0AI%20would%20like%20to%20know%20more%20about:%0A[Product%20Name%20/%20Custom%20Idea]%0A%0AThank%20you." 
              ariaLabel="Contact Stitchoria on WhatsApp"
            >
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.62.962 3.21 1.45 4.887 1.45 5.389 0 9.773-4.381 9.776-9.77 0-2.61-1.015-5.064-2.859-6.91-1.843-1.847-4.294-2.864-6.906-2.864-5.393 0-9.778 4.383-9.782 9.772-.001 1.766.478 3.4 1.391 4.909L2.125 21.84l4.522-1.186zm11.39-7.143c-.302-.15-1.782-.88-2.06-.98-.278-.1-.48-.15-.68.15-.2.3-.778.98-.953 1.18-.175.2-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.795-1.49-1.777-1.665-2.078-.175-.3-.018-.462.13-.61.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.68-1.64-.93-2.245-.244-.59-.49-.51-.68-.52-.176-.01-.377-.01-.578-.01-.2 0-.527.075-.802.375-.275.3-1.05 1.025-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.105 3.213 5.097 4.506.71.309 1.266.494 1.7.632.716.227 1.368.195 1.884.118.575-.085 1.782-.73 2.03-1.435.248-.705.248-1.31.173-1.435-.075-.125-.275-.2-.575-.35z" />
                </svg>
                WhatsApp
              </span>
            </Button>
            <Button 
              href="https://www.instagram.com/the_stitchoria/" 
              variant="secondary" 
              ariaLabel="Contact Stitchoria on Instagram"
            >
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
                Instagram
              </span>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
