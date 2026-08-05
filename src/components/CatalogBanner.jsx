import { machineCatalogue } from '../data/catalog';
import './CatalogBanner.css';

export default function CatalogBanner() {
  return (
    <section className="catalog-banner" id="machine-catalogue">
      <div className="container catalog-banner-inner">
        <div className="catalog-banner-icon" aria-hidden="true">📄</div>
        <div className="catalog-banner-text">
          <h3>{machineCatalogue.label}</h3>
          <p>
            Browse our full SaiWeld welding machine catalogue — models, specifications,
            and product details in one PDF.
          </p>
        </div>
        <div className="catalog-banner-actions">
          <a
            href={machineCatalogue.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            id="view-catalogue-btn"
          >
            View Catalogue
          </a>
          <a
            href={machineCatalogue.href}
            download="saiweld.pdf"
            className="btn-secondary catalog-download-btn"
            id="download-catalogue-btn"
          >
            Download PDF
          </a>
        </div>
      </div>
    </section>
  );
}
