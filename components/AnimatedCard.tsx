/**
 * @file components/AnimatedCard.tsx
 * @description A styled wrapper component that leverages MotionWrapper to apply smooth,
 * delayed mounting animations to visual cards.
 *
 * @param {AnimatedCardProps} props - Children nodes, custom classes, and animation delay in ms.
 * @returns {JSX.Element} The animated card wrapper.
 */

import type { ReactNode } from "react";
import { MotionWrapper } from "./MotionWrapper";

type AnimatedCardProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function AnimatedCard({ children, className = "", delay = 0 }: AnimatedCardProps) {
  return (
    <MotionWrapper className={`animated-card ${className}`} delay={delay}>
      {children}
    </MotionWrapper>
  );
}
