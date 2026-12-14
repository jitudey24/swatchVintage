const DESKTOP_IMG =
  "https://swatchvintage.nl/cdn/shop/files/Screenshot_2026-07-09_at_4.12.21_PM.png?v=1783591966";
const MOBILE_IMG =
  "https://swatchvintage.nl/cdn/shop/files/content_29_3664c79d-90a5-4eea-84e2-05aa66cc0f85.png?v=1784698402";

export default function Hero() {
  return (
    <section className="usc-hero" aria-label="Used Swatch">
      <picture className="usc-picture">
        <source media="(max-width: 749px)" srcSet={`${MOBILE_IMG}&width=1200`} />
        <img
          className="usc-hero-img"
          src={`${DESKTOP_IMG}&width=2600`}
          alt="Pre-loved authentic vintage Swatch watches"
          width={2600}
          height={704}
          fetchPriority="high"
        />
      </picture>

      <div className="usc-content">
        <div className="usc-eyebrow">Pre-loved. Authentic. Timeless.</div>
        <h1 className="usc-title">Wear a Piece of History</h1>
        <p className="usc-text">
          From colorful classics to rare finds, browse our collection of pre-loved authentic vintage
          Swatch watches and rediscover an icon that never goes out of style.
        </p>
      </div>
    </section>
  );
}
