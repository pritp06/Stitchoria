"use client";

/**
 * @file app/collection/CollectionClient.tsx
 * @description A interactive Client Component that renders the Stitchoria collection.
 * Displays category selector buttons and filters the product gallery grid.
 * Each item has an associated WhatsApp inquiry request link.
 *
 * @param {CollectionClientProps} props - The logo and products list.
 * @returns {JSX.Element} The rendered collection gallery with interactive filters.
 */

import { useState, useMemo } from "react";
import Image from "next/image";
import type { SiteImage } from "@/lib/site-images";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/sections/Footer";
import { navItems } from "@/data/nav";
import { collectionCategories } from "@/data/content";
import { ScrollReveal } from "@/components/ScrollReveal";

type CollectionClientProps = {
  logo: SiteImage;
  products: SiteImage[];
};

export function CollectionClient({ logo, products }: CollectionClientProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter products based on selected category
  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") {
      return products;
    }
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <div className="collection-page bg-cream">
      <Navbar logo={logo} items={navItems} />

      <main className="collection-main">
        {/* Page Header */}
        <div className="collection-header-text">
          <span className="handwritten-title">
            The Scrapbook
          </span>
          <h1 className="collection-title">
            Our Crochet Collection
          </h1>
          <p className="collection-subtitle">
            Browse through our handmade creations. Every single piece is crafted slowly by hand with soft yarn, creative details, and endless patience.
          </p>
        </div>

        {/* Category Filters */}
        <div className="category-filters">
          {collectionCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`category-pill ${selectedCategory === category ? "category-pill--active" : ""}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Grid Layout */}
        {filteredProducts.length > 0 ? (
          <div className="collection-masonry">
            {filteredProducts.map((product, index) => {
              const isFeatured = index < 2;
              return (
                <ScrollReveal key={product.id} delay={(index % 4) * 50}>
                  <div className={`collection-item ${isFeatured ? "collection-item--featured" : ""}`}>
                    <div className="collection-item__image-wrap">
                      <Image
                        src={product.src}
                        alt={product.alt}
                        width={product.widthHint}
                        height={product.heightHint}
                        className="collection-item__image"
                      />
                      <span className="collection-item__category-badge">
                        {product.category}
                      </span>
                    </div>

                    <div className="collection-item__content">
                      <div>
                        <h3 className="collection-item__title">
                          {product.title}
                        </h3>
                        <p className="collection-item__meta">
                          One-of-a-kind handmade creation
                        </p>
                      </div>

                      <div className="collection-item__actions">
                        <a
                          href={`https://wa.me/919725895156?text=Hello%20Stitchoria,%0A%0AI%20visited%20your%20website%20and%20I'm%20interested%20in%20a%20crochet%20creation.%0A%0AI%20would%20like%20to%20know%20more%20about:%0A${encodeURIComponent(product.title)}%0A%0AThank%20you.`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-whatsapp"
                        >
                          WhatsApp
                        </a>
                        <a
                          href="https://www.instagram.com/the_stitchoria/"
                          target="_blank"
                          rel="noreferrer"
                          className="btn-instagram"
                        >
                          <svg className="social-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                          </svg>
                          Instagram
                        </a>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        ) : (
          <div className="collection-empty">
            <p>No products found in this category.</p>
            <button
              onClick={() => setSelectedCategory("All")}
              className="btn-reset"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      <Footer logo={logo} />
    </div>
  );
}
