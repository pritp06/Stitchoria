"use client";

/**
 * @file components/ScrollReveal.tsx
 * @description IntersectionObserver-powered animation wrapper.
 * Observes the element's position on screen and applies transition classes
 * (translation and fade) once the element intersects the layout threshold.
 *
 * @param {ScrollRevealProps} props - Children nodes, styles, delay, and scroll direction.
 * @returns {JSX.Element} The observed animation wrapper container.
 */

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number; // millisecond delay
  direction?: "up" | "down" | "left" | "right" | "fade";
  style?: CSSProperties;
};

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  style = {}
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.unobserve(entry.target); // Reveal only once
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before element enters fully
      }
    );

    const el = elementRef.current;
    if (el) {
      observer.observe(el);
    }

    return () => {
      if (el) {
        observer.unobserve(el);
      }
    };
  }, []);

  // Determine direction class
  let dirClass = "translate-y-8";
  if (direction === "down") dirClass = "-translate-y-8";
  if (direction === "left") dirClass = "translate-x-8";
  if (direction === "right") dirClass = "-translate-x-8";
  if (direction === "fade") dirClass = "";

  return (
    <div
      ref={elementRef}
      className={`transition-all duration-700 ease-out ${
        isRevealed
          ? "opacity-100 translate-x-0 translate-y-0"
          : `opacity-0 ${dirClass}`
      } ${className}`}
      style={{
        ...style,
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
}
