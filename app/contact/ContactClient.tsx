"use client";

/**
 * @file app/contact/ContactClient.tsx
 * @description Contact page interactive Client Component.
 * Implements form validation and submission state for custom inquiries,
 * along with social cards linking directly to WhatsApp and Instagram chats.
 *
 * @param {ContactClientProps} props - The logo image object.
 * @returns {JSX.Element} The contact page with inquiry form and links.
 */

import { useState } from "react";
import type { SiteImage } from "@/lib/site-images";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/sections/Footer";
import { navItems } from "@/data/nav";
import { ScrollReveal } from "@/components/ScrollReveal";

type ContactClientProps = {
  logo: SiteImage;
};

export function ContactClient({ logo }: ContactClientProps) {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "Custom Creation",
    message: ""
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const productInterests = [
    "Flowers & Bouquets",
    "Plushies & Dolls",
    "Keychains",
    "Accessories & Hair Bows",
    "Scrunchies",
    "Phone Cases & Bags",
    "Religious Creations",
    "Sports-Themed Gifts",
    "Custom Creations"
  ];

  return (
    <div className="contact-page bg-cream">
      <Navbar logo={logo} items={navItems} />
      
      <main className="contact-main">
        {/* Title */}
        <div className="contact-header">
          <span className="handwritten-title">
            Get in touch
          </span>
          <h1 className="contact-title">
            Start a Creation
          </h1>
          <p className="contact-subtitle">
            Have a question or a custom request? Fill out our inquiry form, or message us directly on WhatsApp or Instagram.
          </p>
        </div>

        <div className="contact-layout">
          {/* Quick social links */}
          <div className="contact-social-info">
            <ScrollReveal direction="right">
              <h2 className="contact-sidebar-heading">
                Message Us Directly
              </h2>
              <p className="contact-sidebar-text">
                Direct chats are the fastest way to arrange custom details, choose colors, or check what is currently available.
              </p>
              
              <div className="contact-social-links">
                <a
                  href="https://wa.me/919725895156?text=Hello%20Stitchoria,%0A%0AI%20visited%20your%20website%20and%20I'm%20interested%20in%20a%20crochet%20creation.%0A%0AI%20would%20like%20to%20know%20more%20about:%0A[Product%20Name%20/%20Custom%20Idea]%0A%0AThank%20you."
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-card"
                >
                  <span className="contact-social-icon-wrap contact-social-icon-wrap--whatsapp">
                    <svg className="social-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.62.962 3.21 1.45 4.887 1.45 5.389 0 9.773-4.381 9.776-9.77 0-2.61-1.015-5.064-2.859-6.91-1.843-1.847-4.294-2.864-6.906-2.864-5.393 0-9.778 4.383-9.782 9.772-.001 1.766.478 3.4 1.391 4.909L2.125 21.84l4.522-1.186zm11.39-7.143c-.302-.15-1.782-.88-2.06-.98-.278-.1-.48-.15-.68.15-.2.3-.778.98-.953 1.18-.175.2-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.795-1.49-1.777-1.665-2.078-.175-.3-.018-.462.13-.61.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.68-1.64-.93-2.245-.244-.59-.49-.51-.68-.52-.176-.01-.377-.01-.578-.01-.2 0-.527.075-.802.375-.275.3-1.05 1.025-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.105 3.213 5.097 4.506.71.309 1.266.494 1.7.632.716.227 1.368.195 1.884.118.575-.085 1.782-.73 2.03-1.435.248-.705.248-1.31.173-1.435-.075-.125-.275-.2-.575-.35z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="contact-social-title">WhatsApp Chat</h3>
                    <p className="contact-social-desc">+91 97258 95156</p>
                  </div>
                </a>
                
                <a
                  href="https://www.instagram.com/the_stitchoria/"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-social-card"
                >
                  <span className="contact-social-icon-wrap contact-social-icon-wrap--instagram">
                    <svg className="social-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="contact-social-title">Instagram DMs</h3>
                    <p className="contact-social-desc">@the_stitchoria</p>
                  </div>
                </a>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/the_stitchoria/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-instagram text-center"
                >
                  View More Creations On Instagram
                </a>
              </div>

              <div className="contact-note">
                <span className="contact-note-tagline">A small note</span>
                <p className="contact-note-text">
                  Every item is carefully made to order. There are no automated bots here. We take the time to answer every inquiry personally to make sure your custom creation is perfect.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            <ScrollReveal direction="left">
              <div className="contact-form-card">
                {submitted ? (
                  <div className="form-success-message">
                    <span className="handwritten-title">Thank You!</span>
                    <h3 className="form-success-heading">Inquiry Received</h3>
                    <p className="form-success-text">
                      We have received your request for <strong>{formState.interest}</strong>. A real person will review it and get back to you soon.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-reset"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="contact-form">
                    <h2 className="contact-form-heading">Inquiry Form</h2>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="name" className="form-label">Name</label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          className="form-input"
                          placeholder="Your name"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="phone" className="form-label">Phone Number</label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          className="form-input"
                          placeholder="e.g. +1 234 567 890"
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="email" className="form-label">Email Address</label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="form-input"
                          placeholder="you@example.com"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="interest" className="form-label">Product Interest</label>
                        <div className="select-wrapper">
                          <select
                            id="interest"
                            value={formState.interest}
                            onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                            className="form-select"
                          >
                            {productInterests.map((item) => (
                              <option key={item} value={item}>{item}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="message" className="form-label">Message</label>
                      <textarea
                        id="message"
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="form-textarea"
                        placeholder="Tell us about the piece you have in mind..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="form-submit-btn"
                    >
                      Start Your Custom Crochet Order
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </main>
      
      <Footer logo={logo} />
    </div>
  );
}
