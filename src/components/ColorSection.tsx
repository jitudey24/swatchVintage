import type { CSSProperties } from "react";

const SITE = "https://swatchvintage.nl";

const COLORS = [
  {
    name: "Red",
    href: "/collections/redused",
    swatch: "#d71920",
    text: "Bold vintage Swatches with iconic red details.",
  },
  {
    name: "Blue",
    href: "/collections/blueused",
    swatch: "#1f5fa8",
    text: "Cool vintage Swatches with timeless blue tones.",
  },
  {
    name: "Black",
    href: "/collections/blackused",
    swatch: "#111111",
    text: "Clean vintage Swatches with bold black details.",
  },
  {
    name: "White",
    href: "/collections/whiteused",
    swatch: "#ffffff",
    text: "Minimal vintage Swatches with soft white tones.",
  },
  {
    name: "Green",
    href: "/collections/greenused",
    swatch: "#008000",
    text: "Playful vintage Swatches with fresh green details.",
  },
  {
    name: "Pink",
    href: "/collections/blueused-copy",
    swatch: "#ffc0cb",
    text: "Cool classic tones for timeless collectors.",
  },
];

function WatchFace() {
  return (
    <svg
      className="vc-face"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke="#b08d57"
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />
      <circle cx="60" cy="60" r="44" stroke="#b08d57" strokeWidth="1.2" />
      <circle
        cx="60"
        cy="60"
        r="30"
        stroke="#b08d57"
        strokeWidth="0.8"
        opacity="0.5"
      />
      <line
        x1="60"
        y1="18"
        x2="60"
        y2="24"
        stroke="#b08d57"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="60"
        y1="96"
        x2="60"
        y2="102"
        stroke="#b08d57"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="18"
        y1="60"
        x2="24"
        y2="60"
        stroke="#b08d57"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="96"
        y1="60"
        x2="102"
        y2="60"
        stroke="#b08d57"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="81.7"
        y1="21.3"
        x2="78.5"
        y2="26.8"
        stroke="#b08d57"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <line
        x1="38.3"
        y1="21.3"
        x2="41.5"
        y2="26.8"
        stroke="#b08d57"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <line
        x1="98.7"
        y1="81.7"
        x2="93.2"
        y2="78.5"
        stroke="#b08d57"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <line
        x1="21.3"
        y1="81.7"
        x2="26.8"
        y2="78.5"
        stroke="#b08d57"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <line
        x1="98.7"
        y1="38.3"
        x2="93.2"
        y2="41.5"
        stroke="#b08d57"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <line
        x1="21.3"
        y1="38.3"
        x2="26.8"
        y2="41.5"
        stroke="#b08d57"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <line
        x1="60"
        y1="60"
        x2="60"
        y2="36"
        stroke="#3a2e26"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="60"
        y1="60"
        x2="78"
        y2="55"
        stroke="#3a2e26"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="60" cy="60" r="3" fill="#b08d57" />
    </svg>
  );
}

export default function ColorSection() {
  return (
    <section className="vc-section" id="colors" aria-labelledby="vc-title">
      <div className="vc-inner">
        <div className="vc-head">
          <span className="vc-eyebrow" aria-hidden="true" />
          <h2 id="vc-title">Discover By Color</h2>
          <p>
            Explore vintage Swatch watches by color and find the perfect tone
            for your wrist or collection.
          </p>
        </div>

        <div className="vc-grid">
          {COLORS.map((color) => (
            <a
              key={color.name}
              href={`${SITE}${color.href}`}
              className="vc-card"
            >
              <div className="vc-top">
                <strong />
              </div>
              <div className="vc-swatch-wrap">
                <div
                  className="vc-swatch"
                  style={{ "--swatch": color.swatch } as CSSProperties}
                >
                  <span />
                </div>
              </div>
              <div className="vc-bottom">
                <h3>{color.name}</h3>
                <p>{color.text}</p>
              </div>
            </a>
          ))}

          <a href={`${SITE}/collections/used-swatch`} className="vc-card">
            <div className="vc-top">
              <strong />
            </div>
            <div className="vc-swatch-wrap">
              <WatchFace />
            </div>
            <div className="vc-bottom">
              <h3>View All Colors</h3>
              <p>Explore the full vintage Swatch color archive.</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
