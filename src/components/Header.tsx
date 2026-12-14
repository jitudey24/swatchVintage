"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const LOGO = "https://swatchvintage.nl/cdn/shop/files/Swatch-Vintage-logo-tagline.png?v=1742792561";

const NAV = [
  { label: "Color", href: "#colors" },
  { label: "Swatch Finder", href: "#finder" },
  { label: "Browse Preloved", href: "https://swatchvintage.nl/collections/used-swatch?view=used-swatch", red: true },
  { label: "Blogs", href: "https://swatchvintage.nl/blogs/article" },
  { label: "Contact", href: "https://swatchvintage.nl/pages/contact" },
];

function SearchIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
  );
}

function HeartIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 21s-7.5-4.7-9.6-9A5.4 5.4 0 0 1 12 6.2 5.4 5.4 0 0 1 21.6 12c-2.1 4.3-9.6 9-9.6 9Z" />
    </svg>
  );
}

function BagIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 8h14l1 12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function UserIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h13" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [stuck, setStuck] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 8);
      if (y > 220 && y > lastY.current + 6) setCollapsed(true);
      else if (y < lastY.current - 6 || y < 140) setCollapsed(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="svh-header">
      <div className={`svh-wrap${collapsed ? " is-collapsed" : ""}${stuck ? " is-stuck" : ""}`}>
        {/* ---------- desktop ---------- */}
        <div className="svh-top container-fluid">
          <div className="svh-logo-cell">
            <Link href="/" className="svh-logo" title="SwatchVintage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO} alt="SwatchVintage" />
            </Link>
          </div>

          <div className="svh-search-cell">
            <form className="svh-search" action="https://swatchvintage.nl/search" method="get" role="search">
              <label className="sr-only" htmlFor="svh-q">
                Search products
              </label>
              <input id="svh-q" name="q" type="search" placeholder="Search products" autoComplete="off" />
              <button className="svh-search-btn" type="submit" aria-label="Search">
                <SearchIcon />
              </button>
            </form>
          </div>

          <div className="svh-actions-cell">
            <div className="svh-actions">
              <a className="svh-action svh-wishlist" href="https://swatchvintage.nl/pages/wishlist" aria-label="Wishlist">
                <HeartIcon />
              </a>
              <a className="svh-action svh-cart" href="https://swatchvintage.nl/cart" aria-label="Shopping bag">
                <BagIcon />
                <span className="svh-cart-count">0</span>
              </a>
              <a className="svh-action" href="https://swatchvintage.nl/account" aria-label="Account">
                <UserIcon />
              </a>
            </div>
          </div>
        </div>

        <nav className="svh-nav" aria-label="Main">
          <div className="svh-nav-inner">
            <ul className="svh-menu">
              <li className="svh-switcher">
                <div className="svh-switcher-head">
                  <span>Shop by</span>
                  <i />
                </div>
                <div className="svh-switcher-opts">
                  <a href="https://swatchvintage.nl/" className="svh-switch-opt">
                    <span className="svh-dot" />
                    <b>New Swatch Watches</b>
                    <small>Unworn Vintage Models</small>
                  </a>
                  <Link href="/" className="svh-switch-opt is-on" aria-current="page">
                    <span className="svh-dot" />
                    <b>Used Swatch watches</b>
                    <small>Pre-Owned &amp; Vintage</small>
                  </Link>
                </div>
              </li>

              {NAV.map((item) => (
                <li key={item.label} className={item.red ? "is-red" : ""}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      {/* ---------- mobile ---------- */}
      <div className="svm-bar">
        <div className="svm-row">
          <button
            type="button"
            className={`svm-burger${open ? " is-open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="svm-burger-box">
              <i />
            </span>
          </button>

          <Link href="/" className="svm-logo" title="SwatchVintage">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="SwatchVintage" />
          </Link>

          <div className="svm-actions">
            <a className="svm-wish" href="https://swatchvintage.nl/pages/wishlist" aria-label="Wishlist">
              <HeartIcon />
            </a>
            <a className="svm-cart" href="https://swatchvintage.nl/cart" aria-label="Shopping bag">
              <BagIcon />
            </a>
          </div>
        </div>

        <div className="svm-search">
          <form action="https://swatchvintage.nl/search" method="get" role="search">
            <label className="sr-only" htmlFor="svm-q">
              Search products
            </label>
            <input id="svm-q" name="q" type="search" placeholder="Search products" autoComplete="off" />
            <button type="submit" aria-label="Search">
              <SearchIcon />
            </button>
          </form>
        </div>

        <div className={`svm-panel${open ? " is-open" : ""}`}>
          <div>
            <div className="svm-switch">
              <a href="https://swatchvintage.nl/">
                <b>New</b>
                <small>Unworn Vintage Models</small>
              </a>
              <Link href="/" className="is-on">
                <b>Used</b>
                <small>Pre-Owned &amp; Vintage</small>
              </Link>
            </div>
            <div className="svm-links">
              {NAV.map((item) => (
                <a key={item.label} href={item.href} className={item.red ? "is-red" : ""} onClick={() => setOpen(false)}>
                  {item.label}
                  <ArrowIcon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
