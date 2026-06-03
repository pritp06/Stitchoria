/**
 * @file components/Button.tsx
 * @description A reusable button component that dynamically handles external links
 * (rendering a standard `a` tag with security attributes) and internal routing (rendering Next.js `Link`).
 *
 * @param {ButtonProps} props - Children label, target href, style variant, and accessibility labels.
 * @returns {JSX.Element} The styled link or anchor element.
 */

import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  ariaLabel?: string;
};

export function Button({ children, href, variant = "primary", ariaLabel }: ButtonProps) {
  const className = `button button--${variant}`;
  const isExternal = href.startsWith("http");

  if (isExternal) {
    return (
      <a className={className} href={href} aria-label={ariaLabel} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link className={className} href={href} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
