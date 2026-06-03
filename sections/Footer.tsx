import Image from "next/image";
import Link from "next/link";
import type { SiteImage } from "@/lib/site-images";
import { navItems } from "@/data/nav";

type FooterProps = {
  logo: SiteImage;
};

export function Footer({ logo }: FooterProps) {
  return (
    <footer className="footer bg-cream-deep/60 py-12 px-6 border-t border-cocoa/10 text-cocoa">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Brand Info Column */}
        <div className="flex flex-col items-start gap-4">
          <Link className="footer__brand flex items-center gap-3" href="/">
            {logo.src ? (
              <Image 
                src={logo.src} 
                alt="Stitchoria Logo" 
                width={48} 
                height={48} 
                className="rounded-full object-cover shadow-sm border border-cocoa/10"
              />
            ) : null}
            <span className="font-heading text-xl font-bold tracking-tight text-cocoa">Stitchoria</span>
          </Link>
          <p className="text-cocoa-muted text-sm leading-relaxed max-w-xs">
            Handcrafted Creations Made To Be Cherished
          </p>
          <span className="font-hand text-xl text-pink-deep rotate-[-2deg] mt-2 block">
            Handmade With Love
          </span>
        </div>
        
        {/* Quick Links Column */}
        <div className="flex flex-col items-start gap-3">
          <h4 className="font-heading text-sm font-semibold text-cocoa uppercase tracking-wider mb-1">
            Quick Links
          </h4>
          <nav aria-label="Footer navigation" className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className="text-cocoa-muted hover:text-pink transition-colors text-sm font-medium py-1 inline-block touch-manipulation"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        
        {/* Contact Info Column */}
        <div className="flex flex-col items-start gap-3">
          <h4 className="font-heading text-sm font-semibold text-cocoa uppercase tracking-wider mb-1">
            Contact
          </h4>
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex flex-col">
              <span className="text-xs text-cocoa-muted uppercase font-medium tracking-wide">Instagram</span>
              <a 
                href="https://www.instagram.com/the_stitchoria/" 
                target="_blank" 
                rel="noreferrer"
                className="text-cocoa font-medium hover:text-pink transition-colors mt-0.5"
              >
                @the_stitchoria
              </a>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-cocoa-muted uppercase font-medium tracking-wide">WhatsApp</span>
              <a 
                href="https://wa.me/919725895156" 
                target="_blank" 
                rel="noreferrer"
                className="text-cocoa font-medium hover:text-pink transition-colors mt-0.5"
              >
                +91 97258 95156
              </a>
            </div>
          </div>
        </div>

      </div>
      
      {/* Bottom Copyright */}
      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-cocoa/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-cocoa-muted text-xs">
          &copy; {new Date().getFullYear()} Stitchoria. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
