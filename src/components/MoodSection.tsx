import Image from "next/image";
import type { CSSProperties } from "react";

const CARDS = [
  {
    key: "classic",
    title: "Classic",
    bg: "#ffb000",
    href: "https://swatchvintage.nl/collections/classic?view=used-swatch",
    img: "https://swatchvintage.nl/cdn/shop/files/ChatGPT_Image_Jul_11_2026_12_47_45_PM.png?v=1783767684",
    alt: "Classic used Swatch watch",
    text: "Discover timeless Swatch designs with clean lines, balanced colors, and lasting appeal. Our Classic collection brings together carefully selected pre-owned watches from over 43 years of Swatch history.",
    cta: "Explore Classic",
  },
  {
    key: "bold",
    title: "Bold",
    bg: "#ff3b4f",
    href: "https://swatchvintage.nl/collections/bold?view=used-swatch",
    img: "https://swatchvintage.nl/cdn/shop/files/WhatsApp_Image_2026-07-11_at_8.14.31_PM.jpg?v=1783919411",
    alt: "Bold used Swatch watch",
    text: "Explore Swatch designs with strong personality and unmistakable presence. The Bold collection features carefully selected pre-owned watches with vibrant colors, confident shapes, and collector-worthy details.",
    cta: "Explore Bold",
  },
  {
    key: "funky",
    title: "Funky",
    bg: "#a855f7",
    href: "https://swatchvintage.nl/collections/funky?view=used-swatch",
    img: "https://swatchvintage.nl/cdn/shop/files/content_6.png?v=1783761778",
    alt: "Funky used Swatch watch",
    text: "Discover Swatch designs with an energetic, sport-inspired look. The Sporty collection features carefully selected pre-owned watches with bold straps, fresh colors, and dynamic styling from different Swatch eras.",
    cta: "Explore Funky",
  },
  {
    key: "sporty",
    title: "Sporty",
    bg: "#16c766",
    href: "https://swatchvintage.nl/collections/sporty?view=used-swatch",
    img: "https://swatchvintage.nl/cdn/shop/files/content_7_ebc0930a-eb8c-43fe-b411-d9e547f7ef9c.png?v=1783762705",
    alt: "Sporty used Swatch watch",
    text: "Discover Swatch designs with an energetic, active-inspired look. The Sporty collection features carefully selected pre-owned watches with bold straps, fresh colors, and dynamic styling, including collectible pieces from different eras of Swatch history.",
    cta: "Explore Sporty",
  },
];

export default function MoodSection() {
  return (
    <section className="ucf-section" aria-labelledby="ucf-title">
      <div className="ucf-inner">
        <div className="ucf-head">
          <h2 id="ucf-title">Find Your Swatch Mood</h2>
          <p>
            From timeless classics to loud collector pieces, explore vintage Swatches by the energy
            they bring to your wrist.
          </p>
        </div>

        <div className="ucf-cards">
          {CARDS.map((card, i) => (
            <a
              key={card.key}
              href={card.href}
              className={`ucf-card ucf-card--${i + 1}`}
              style={{ "--card-bg": card.bg } as CSSProperties}
            >
              <div className="ucf-media">
                <Image src={card.img} alt={card.alt} fill sizes="(max-width: 989px) 100vw, 54vw" />
              </div>
              <div className="ucf-body">
                <span className="ucf-rule" />
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <span className="ucf-cta">
                  {card.cta}
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
