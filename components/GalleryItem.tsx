/**
 * @file components/GalleryItem.tsx
 * @description A styled showcase figure card displaying a responsive product image
 * along with a caption detailing its collection serial index.
 *
 * @param {GalleryItemProps} props - The site image object and unique array index.
 * @returns {JSX.Element} The rendered figure and figcaption block.
 */

import type { SiteImage } from "@/lib/site-images";
import { ResponsiveImage } from "./ResponsiveImage";

type GalleryItemProps = {
  image: SiteImage;
  index: number;
};

export function GalleryItem({ image, index }: GalleryItemProps) {
  return (
    <figure className={`gallery-item gallery-item--${(index % 5) + 1}`}>
      <ResponsiveImage image={image} sizes="(max-width: 768px) 48vw, 22vw" />
      <figcaption>Piece {String(index + 1).padStart(2, "0")}</figcaption>
    </figure>
  );
}
