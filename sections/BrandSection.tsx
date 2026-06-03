import { YarnThread } from "@/components/YarnThread";
import { ScrollReveal } from "@/components/ScrollReveal";

export function BrandSection() {
  return (
    <section className="section brand-section" style={{ position: "relative", padding: "8rem 1.5rem", background: "var(--linen)" }} aria-labelledby="brand-title">
      <YarnThread shape="butterfly" className="opacity-30" />
      <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <ScrollReveal>
          <span className="handwritten-title" style={{ display: "block", marginBottom: "1rem" }}>Our Philosophy</span>
          <h2 id="brand-title" style={{ fontFamily: "var(--font-heading)", color: "var(--cocoa)", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, lineHeight: 1.2, marginBottom: "2rem" }}>
            Crafted With Passion. Defined By Quality.
          </h2>
          <div style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)", color: "var(--cocoa)", lineHeight: 1.7, fontFamily: "var(--font-body)", fontWeight: 400 }}>
            <p style={{ marginBottom: "1.5rem" }}>
              Stitchoria transforms simple yarn into handcrafted creations that bring joy, personality, and meaning into everyday life.
            </p>
            <p style={{ color: "var(--cocoa-muted)", fontSize: "0.9em" }}>
              Every piece is carefully made by hand with creativity, patience, and attention to detail.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
