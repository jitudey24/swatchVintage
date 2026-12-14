import Link from "next/link";

export default function NotFound() {
  return (
    <main className="nf-page">
      <div className="nf-card">
        <span className="nf-code">404</span>
        <h1 className="nf-title">Page not found</h1>
        <p className="nf-text">
          The page you are looking for does not exist on this site. It may have been moved, or the
          link may point to our full catalog.
        </p>
        <div className="nf-actions">
          <Link href="/" className="nf-btn nf-btn--primary">
            Back to home
          </Link>
          <a className="nf-btn" href="https://swatchvintage.nl/pages/used-swatches">
            Visit our full catalog
          </a>
        </div>
      </div>
    </main>
  );
}
