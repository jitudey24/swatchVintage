"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { products, years } from "@/data/products";

const VENDOR_LINE = "All Vintage Swatch Watches & Accessories | 1,500+ Models in Stock";

function ArrowLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M8.12109 15.9141c-.21093.1875-.41015.1875-.59765 0L.175781 8.53125c-.210937-.1875-.210937-.375 0-.5625L7.52344.585938c.1875-.1875.38672-.1875.59765 0l.70313.703122c.1875.1875.1875.38672 0 .59766L3.375 7.33594h11.9883c.2812 0 .4219.14062.4219.42187v.98438c0 .28125-.1407.42187-.4219.42187H3.375l5.44922 5.44924c.1875.2109.1875.4101 0 .5976l-.70313.7032z"
        fill="red"
      />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M7.66406.585938c.21094-.1875.41016-.1875.59766 0L15.6094 7.96875c.2109.1875.2109.375 0 .5625L8.26172 15.9141c-.1875.1875-.38672.1875-.59766 0l-.70312-.7032c-.07032-.0703-.10547-.164-.10547-.2812s.03515-.2227.10547-.3164l5.44926-5.44924H.421875C.140625 9.16406 0 9.02344 0 8.74219v-.98438c0-.28125.140625-.42187.421875-.42187H12.4102L6.96094 1.88672c-.1875-.21094-.1875-.41016 0-.59766l.70312z"
        fill="red"
      />
    </svg>
  );
}

export default function YearFinder() {
  const counts = useMemo(() => {
    const map: Record<number, number> = {};
    products.forEach((p) => {
      map[p.year] = (map[p.year] || 0) + 1;
    });
    return map;
  }, []);

  const yearList = useMemo(() => [...years].sort((a, b) => b - a), []);
  const [activeYear, setActiveYear] = useState<number | "">(() => yearList[0] ?? "");
  const [edges, setEdges] = useState({ prev: true, next: true });
  const stripRef = useRef<HTMLDivElement>(null);

  const matched = useMemo(
    () => products.filter((p) => String(p.year) === String(activeYear)),
    [activeYear]
  );

  const hasYear = Boolean(activeYear) && matched.length > 0;

  const status = activeYear
    ? hasYear
      ? `${matched.length} watches available from ${activeYear}`
      : "Try another production year"
    : "Choose a year to begin";

  const title = activeYear
    ? hasYear
      ? `Swatch watches from ${activeYear}`
      : "No watches found for this year"
    : "Find watches by production year";

  const archiveHref = activeYear
    ? `https://swatchvintage.nl/collections/all?filter.p.m.custom.production_year=${activeYear}`
    : "https://swatchvintage.nl/collections/all";
  const archiveLabel = activeYear ? `View all ${activeYear} watches` : "View full archive";

  const updateEdges = () => {
    const el = stripRef.current;
    if (!el) return;
    setEdges({
      prev: el.scrollLeft <= 2,
      next: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  };

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [yearList.length]);

  const centerActive = (smooth: boolean = true) => {
    const el = stripRef.current;
    if (!el) return;
    const btn = el.querySelector<HTMLButtonElement>(".syf-pill.is-active");
    if (!btn) return;
    const left = btn.offsetLeft - el.clientWidth / 2 + btn.offsetWidth / 2;
    el.scrollTo({ left: Math.max(0, left), behavior: smooth ? "smooth" : "auto" });
  };

  useEffect(() => {
    centerActive(false);
    updateEdges();
  }, [activeYear]);

  const scrollBy = (dir: number) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(240, el.clientWidth * 0.6), behavior: "smooth" });
  };

  const selectYear = (year: number | "") => setActiveYear(year);

  return (
    <section className="syf-section" id="finder" aria-labelledby="syf-title">
      <div className="syf-inner">
        <div className="syf-intro">
          <p className="syf-eyebrow">Swatch Finder</p>
          <h2 id="syf-title">Find Vintage Swatch Watches by Year</h2>
          <div>
            <p>Choose a release year, then browse the watches that match the exact production period you want.</p>
          </div>
        </div>

        <div className="syf-box">
          <div className="syf-top">
            <div>
              <span className="syf-status">{status}</span>
              <h3>{title}</h3>
            </div>
            <a className="syf-archive" href={archiveHref}>
              {archiveLabel}
            </a>
          </div>

          <div className="syf-select-wrap">
            <label className="syf-select-label" htmlFor="syf-year-select">
              Choose production year
            </label>
            <select
              id="syf-year-select"
              className="syf-select"
              value={activeYear}
              onChange={(e) => selectYear(e.target.value ? Number(e.target.value) : "")}
            >
              <option value="">Select production year</option>
              {yearList.map((y) => (
                <option key={y} value={y}>
                  {y} ({counts[y]})
                </option>
              ))}
            </select>
          </div>

          <div className="syf-nav">
            <button
              type="button"
              className={`syf-arrow syf-arrow--prev${edges.prev ? " is-off" : ""}`}
              aria-label="Previous years"
              onClick={() => scrollBy(-1)}
            >
              <ArrowLeft />
            </button>

            <div className="syf-strip" ref={stripRef} onScroll={updateEdges}>
              {yearList.map((y) => (
                <button
                  key={y}
                  type="button"
                  className={`syf-pill${String(y) === String(activeYear) ? " is-active" : ""}`}
                  onClick={() => selectYear(y)}
                >
                  <span>{y}</span>
                  <small>{counts[y]}</small>
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`syf-arrow syf-arrow--next${edges.next ? " is-off" : ""}`}
              aria-label="Next years"
              onClick={() => scrollBy(1)}
            >
              <ArrowRight />
            </button>
          </div>

          {!activeYear && (
            <div className="syf-starter">
              <span>⌁</span>
              <h4>Start with a year</h4>
              <p>Select a production year and we’ll show a small curated set of matching Swatch watches.</p>
            </div>
          )}

          {activeYear && matched.length === 0 && (
            <div className="syf-empty">
              <h4>No watches found</h4>
              <p>No products have this year in the selected product metafield.</p>
            </div>
          )}

          <div className="syf-grid">
            {matched.map((p, i) => (
              <article className="syf-card" key={`${p.href}-${i}`}>
                <a className="syf-card-link" href={p.href}>
                  <div className="syf-card-media">
                    <Image
                      src={p.img}
                      alt={p.title}
                      width={360}
                      height={378}
                      sizes="(max-width: 749px) 44vw, (max-width: 990px) 28vw, 220px"
                      loading={i === 0 ? "eager" : "lazy"}
                      priority={i === 0}
                    />
                  </div>
                  <div className="syf-card-body">
                    <h4>{p.title}</h4>
                    <p>{VENDOR_LINE}</p>
                    <strong>{p.price}</strong>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
