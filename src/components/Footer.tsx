"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { paymentIcons } from "@/data/payments";

const LOGO =
  "https://swatchvintage.nl/cdn/shop/files/Swatch-Vintage-logo-tagline_d53220e6-e945-4ef3-ace8-25c5ef351223.avif?v=1792828583";

const FACEBOOK_PATH =
  "M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z";

const INSTAGRAM_PATH =
  "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z";

function FacebookIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 320 512" fill="currentColor" aria-hidden="true">
      <path d={FACEBOOK_PATH} />
    </svg>
  );
}

function InstagramIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={INSTAGRAM_PATH} />
    </svg>
  );
}

function EnvelopeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
      <path d="M464 64H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V112c0-26.51-21.49-48-48-48zm0 48v40.805c-22.422 18.259-58.168 46.651-134.587 106.49-16.841 13.247-50.201 45.072-73.413 44.701-23.208.375-56.579-31.459-73.413-44.701C106.18 199.465 70.434 171.067 48 152.805V112h416zM48 400V214.398c22.914 18.251 55.409 43.862 104.938 82.646 21.857 17.205 60.134 55.186 103.062 54.955 42.717.231 80.509-37.199 103.053-54.947 49.528-38.783 82.032-64.401 104.947-82.653V400H48z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 17" fill="none" aria-hidden="true">
      <path
        d="M7.66406.585938c.21094-.1875.41016-.1875.59766 0L15.6094 7.96875c.2109.1875.2109.375 0 .5625L8.26172 15.9141c-.1875.1875-.38672.1875-.59766 0l-.70312-.7032c-.07032-.0703-.10547-.164-.10547-.2812s.03515-.2227.10547-.3164l5.44926-5.44924H.421875C.140625 9.16406 0 9.02344 0 8.74219v-.98438c0-.28125.140625-.42187.421875-.42187H12.4102L6.96094 1.88672c-.1875-.21094-.1875-.41016 0-.59766l.70312z"
        fill="currentColor"
      />
    </svg>
  );
}

type FooterColumn = "store" | "info" | "company" | "news";

const INFORMATION = [
  { label: "Privacy Policy", href: "/policies/privacy-policy" },
  { label: "Shipping Policy", href: "/policies/shipping-policy" },
  { label: "Refund Policy", href: "/policies/refund-policy" },
  { label: "Terms of Service", href: "/policies/terms-of-service" },
  { label: "Contact Information", href: "/pages/contact" },
  { label: "Order Support Center", href: "/pages/order-support-center" },
];

export default function Footer() {
  const [open, setOpen] = useState<Record<FooterColumn, boolean>>({
    store: true,
    info: true,
    company: true,
    news: true,
  });
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const toggle = (key: FooterColumn) => setOpen((prev) => ({ ...prev, [key]: !prev[key] }));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
  };

  const colClass = (key: FooterColumn) => `svf-col svf-col--${key}${open[key] ? " is-open" : ""}`;

  return (
    <footer className="svf-footer">
      <div className="svf-brand container-fluid">
        <Link href="/" className="svf-logo" aria-label="SwatchVintage — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="SwatchVintage" />
        </Link>
        <p className="svf-tagline">Original watches. Remarkable stories. Always unmistakably Swatch.</p>
      </div>

      <div className="svf-middle container-fluid">
        <div className={colClass("store")}>
          <h4 onClick={() => toggle("store")}>Used Swatch Collection</h4>
          <div className="svf-col-body">
            <p>
              Discover authentic used Swatch watches selected for collectors and enthusiasts. Every
              piece is inspected and prepared to help you find the right vintage style.
            </p>
            <div className="svf-socials">
              <a href="https://www.facebook.com/SwatchVintageNL" target="_blank" rel="noreferrer" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href="https://www.instagram.com/swatchvintagenl/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <InstagramIcon />
              </a>
            </div>
          </div>
        </div>

        <div className={colClass("info")}>
          <h4 onClick={() => toggle("info")}>Information</h4>
          <div className="svf-col-body">
            <div className="svf-links">
              {INFORMATION.map((item) => (
                <a key={item.label} href={`https://swatchvintage.nl${item.href}`}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={colClass("company")}>
          <h4 onClick={() => toggle("company")}>Company Information</h4>
          <div className="svf-col-body">
            <p>
              Cayman Kai S.L.
              <br />
              Calle Victoria 6
              <br />
              11170 Medina Sidonia, Spain
              <br />
              VAT: ESB56841208
              <br />
              E-mail: contact@swatchvintage.nl
            </p>
          </div>
        </div>

        <div className={colClass("news")}>
          <h4 onClick={() => toggle("news")}>Stay Updated</h4>
          <div className="svf-col-body">
            <p>Get notified about newly listed used Swatches and special offers.</p>
            <form className="svf-form" onSubmit={onSubmit}>
              <span className="svf-envelope">
                <EnvelopeIcon />
              </span>
              <label className="sr-only" htmlFor="svf-email">
                Email
              </label>
              <input
                id="svf-email"
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSent(false);
                }}
                autoComplete="off"
              />
              <button type="submit" aria-label="Subscribe">
                <ArrowIcon />
              </button>
            </form>
            {sent && (
              <p className="svf-success" role="status">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Thanks for subscribing!
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="svf-base">
        <div className="svf-base-inner container-fluid">
          <div className="svf-copy">©SwatchVintageNL 2026</div>
          <div className="svf-pay">
            <div className="svf-pay-socials">
              <a href="https://www.facebook.com/SwatchVintageNL" target="_blank" rel="noreferrer" aria-label="Facebook">
                <FacebookIcon size={16} />
              </a>
              <a href="https://www.instagram.com/swatchvintagenl/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <InstagramIcon size={16} />
              </a>
            </div>
            <div className="svf-pay-icons">
              {paymentIcons.map((icon) => (
                <span key={icon.name} title={icon.name} dangerouslySetInnerHTML={{ __html: icon.svg }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
