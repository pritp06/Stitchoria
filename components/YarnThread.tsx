"use client";

/**
 * @file components/YarnThread.tsx
 * @description A creative decorative SVG drawing component. It renders interactive
 * yarn curves (cherry, butterfly, bow, etc.) using SVG paths, and implements scroll-revealed
 * path drawing effects via CSS `strokeDasharray` and `strokeDashoffset` dynamically calculated on mount.
 *
 * @param {YarnThreadProps} props - The path drawing shape and custom CSS classes.
 * @returns {JSX.Element} The rendered SVG container with the animated yarn path.
 */

import { useEffect, useRef, useState } from "react";

type YarnThreadProps = {
  shape: "bow" | "butterfly" | "flower" | "cherry" | "heart" | "loop";
  className?: string;
};

export function YarnThread({ shape, className = "" }: YarnThreadProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const path = pathRef.current;
    if (path) {
      observer.observe(path);
    }

    return () => {
      if (path) {
        observer.unobserve(path);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const handleScroll = () => {
      const path = pathRef.current;
      if (!path) return;

      const rect = path.getBoundingClientRect();
      const viewHeight = window.innerHeight;

      // Calculate how far through the viewport the path has scrolled
      const elementTop = rect.top;
      const elementHeight = rect.height;

      // 0 when top enters viewport, 1 when bottom leaves viewport
      const start = viewHeight;
      const end = -elementHeight;
      const current = elementTop;

      const progress = (start - current) / (start - end);
      const clamped = Math.max(0, Math.min(1, progress));
      setScrollPercent(clamped);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isVisible]);

  // Choose path data and viewboxes based on the shape
  let pathData = "";
  let viewBox = "0 0 200 400";
  let width = "100%";
  let height = "100%";

  switch (shape) {
    case "bow":
      // A flowing thread that forms a bow in the middle
      pathData = `
        M 100,0 
        C 100,80 160,100 160,150 
        C 160,190 120,180 100,160 
        C 80,180 40,190 40,150 
        C 40,100 100,80 100,0 
        M 100,160 
        C 90,200 60,250 80,300 
        C 90,320 120,300 100,360
        M 100,160
        C 110,200 140,250 120,300
        C 110,320 80,300 100,400
      `;
      break;

    case "butterfly":
      // Winding thread that forms a butterfly outline
      pathData = `
        M 30,0 
        C 40,80 60,120 100,120 
        C 120,100 150,90 150,120 
        C 150,140 120,145 100,140 
        C 120,145 140,150 140,170 
        C 140,190 115,190 100,170
        C 85,190 60,190 60,170
        C 60,150 80,145 100,140
        C 80,145 50,140 50,120
        C 50,90 80,100 100,120
        M 100,120 
        C 100,90 90,80 80,80
        M 100,120
        C 100,90 110,80 120,80
        M 100,170
        C 100,240 150,280 100,340
        C 70,370 50,320 60,400
      `;
      break;

    case "flower":
      // Thread forming a 5-petal flower
      pathData = `
        M 150,0
        C 120,60 100,100 100,130
        C 80,110 50,110 50,130
        C 50,150 80,150 100,140
        C 90,160 90,190 110,190
        C 130,190 120,160 110,140
        C 130,150 160,150 160,130
        C 160,110 130,110 110,130
        C 110,100 130,70 100,130
        M 100,140
        C 80,200 40,240 100,300
        C 130,330 110,360 80,400
      `;
      break;

    case "cherry":
      // Winding thread forming cherries
      pathData = `
        M 50,0
        C 70,80 100,120 100,150
        C 100,180 70,200 70,220
        C 70,240 90,250 100,240
        C 110,250 130,240 130,220
        C 130,200 100,180 100,150
        M 100,150
        C 120,130 140,140 120,120
        M 100,150
        C 90,220 120,280 80,350
        C 60,380 90,390 100,400
      `;
      break;

    case "heart":
      // Thread forming a clean continuous heart
      pathData = `
        M 100,0
        C 100,80 50,100 100,180
        C 110,170 140,150 150,130
        C 165,110 165,80 140,80
        C 120,80 105,100 100,115
        C 95,100 80,80 60,80
        C 35,80 35,110 50,130
        C 60,150 90,170 100,180
        C 110,220 80,280 120,340
        C 140,370 110,390 100,400
      `;
      break;

    case "loop":
    default:
      // A gentle organic winding loop
      pathData = `
        M 100,0
        C 60,80 140,120 100,200
        C 60,280 140,320 100,400
      `;
      break;
  }

  // Animate path drawing via stroke-dasharray and stroke-dashoffset
  const pathLength = 1200; // rough default fallback path length
  const dashOffset = pathLength - scrollPercent * pathLength;

  return (
    <div
      className={className}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
        opacity: 0.28
      }}
    >
      <svg
        viewBox={viewBox}
        width={width}
        height={height}
        preserveAspectRatio="none"
        style={{
          width: "100%",
          height: "100%",
          display: "block"
        }}
      >
        <path
          ref={pathRef}
          d={pathData.trim()}
          fill="none"
          stroke="var(--pink)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={pathLength}
          style={{
            strokeDashoffset: dashOffset,
            transition: "stroke-dashoffset 0.1s ease-out",
          }}
        />
        {/* Draw a small crochet loop start or needle point at the end */}
        <circle
          cx="100"
          cy="0"
          r="4"
          fill="var(--pink)"
          style={{ opacity: scrollPercent > 0.05 ? 1 : 0, transition: "opacity 0.3s" }}
        />
      </svg>
    </div>
  );
}
