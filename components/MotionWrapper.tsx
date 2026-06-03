/**
 * @file components/MotionWrapper.tsx
 * @description A lightweight CSS-driven animation container. It injects a custom
 * `--motion-delay` CSS variable into its style declaration, enabling CSS animations
 * to run with staggered startup delays.
 *
 * @param {MotionWrapperProps} props - The child components, classes, and animation delay in ms.
 * @returns {JSX.Element} The div wrapper with custom style properties.
 */

import type { CSSProperties, ReactNode } from "react";

type MotionWrapperProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function MotionWrapper({ children, className = "", delay = 0 }: MotionWrapperProps) {
  return (
    <div className={`motion-soft ${className}`} style={{ "--motion-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
