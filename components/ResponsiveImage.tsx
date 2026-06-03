/**
 * @file components/ResponsiveImage.tsx
 * @description A wrapper over Next.js Image designed to enforce responsive sizes,
 * optimization hints, and alt texts for accessibility while maintaining aspect ratio hints.
 *
 * @param {ResponsiveImageProps} props - The site image metadata, class styles, sizes query, and loading priority.
 * @returns {JSX.Element} The optimized responsive image element.
 */

import Image from "next/image";
import type { SiteImage } from "@/lib/site-images";

type ResponsiveImageProps = {
  image: SiteImage;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function ResponsiveImage({
  image,
  className,
  sizes = "(max-width: 768px) 90vw, 38vw",
  priority = false
}: ResponsiveImageProps) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.widthHint}
      height={image.heightHint}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
