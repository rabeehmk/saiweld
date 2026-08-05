import './About.css';
import './Gallery.css';
import { machineCatalogue } from '../data/catalog';
import { additionalGalleryItems } from '../data/additionalItems';

const productCatalog = [
  { id: 2, src: '/gallery/welding_cable.png', alt: 'Welding Cable' },
  { id: 3, src: '/gallery/hoses.png', alt: 'Hoses' },
  { id: 4, src: '/gallery/pneumatic_tools.png', alt: 'Pneumatic Tools' },
  { id: 5, src: '/gallery/pneumatic_fittings.png', alt: 'Pneumatic Fittings' },
  { id: 6, src: '/gallery/filler_wires.png', alt: 'Filler Wires' },
  { id: 7, src: '/gallery/rotary_burrs.png', alt: 'Rotary Burrs' },
  { id: 8, src: '/gallery/torque_wrenches.png', alt: 'Torque Wrenches' },
  { id: 9, src: '/gallery/abrasives.png', alt: 'Abrasives' },
  { id: 11, src: '/gallery/safety_coveralls.png', alt: 'Safety Coveralls' },
  ...additionalGalleryItems,
];

const galleryImages = [
  { id: 1, src: '/products/sai_arc200.jpg', alt: 'SAI WELD ARC 200' },
  { id: 2, src: '/products/sai_arc200_mosfet.jpg', alt: 'SAI WELD ARC 200 MOSFET' },
  { id: 3, src: '/products/tig_arc200.jpg', alt: 'SAIWELD TIG/ARC 200' },
  { id: 4, src: '/products/tig200a_mos.jpg', alt: 'SAIWELD TIG 200A MOSFET' },
  { id: 5, src: '/products/tig300a.jpg', alt: 'SAIWELD TIG 300A' },
  { id: 6, src: '/products/tig315bp.jpg', alt: 'SAIWELD TIG 315BP AC/DC' },
  { id: 7, src: '/products/arc400g.jpg', alt: 'SAIWELD ARC 400G IGBT' },
  { id: 8, src: '/products/ador_champ_t400.jpg', alt: 'ADOR CHAMP T400' },
  { id: 9, src: '/products/mig400.jpg', alt: 'SAI WELD MIG 400 IJ' },
  { id: 10, src: '/products/ador_champ_mig400.jpg', alt: 'ADOR CHAMP MIG 400' },
  { id: 11, src: '/products/arc630.jpg', alt: 'SAI WELD ARC 630 I IGBT' },
  { id: 12, src: '/products/schifler_swc40.jpg', alt: 'Schifler SWC 40 Magnetic Drill' },
  { id: 13, src: '/products/v_belts.jpg', alt: 'Endura Hi-Tech V-Belts' },
  { id: 14, src: '/products/mig_torch.jpg', alt: 'MIG Torch & Spares' },
  { id: 15, src: '/products/plasma_torch_p80.jpg', alt: 'P80 Plasma Cutting Torch' },
  { id: 16, src: '/products/co2_regulator.jpg', alt: 'CO2 Gas Regulator Flowmeter' },
];

function GalleryGrid({ images, variant = 'default' }) {
  return (
    <div className="gallery-grid-layout">
      {images.map((image) => (
        <div
          key={image.id}
          className={`gallery-item-box ${variant === 'catalog' ? 'gallery-item-catalog' : ''}`}
          id={`gallery-item-${image.id}`}
        >
          <img
            src={image.src}
            alt={image.alt}
            className={`gallery-img ${variant === 'catalog' ? 'gallery-img-contain' : ''}`}
            loading="lazy"
          />
          <div className="gallery-hover-overlay">
            <span className="gallery-hover-title">{image.alt}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Gallery() {
  return (
    <main className="page-wrapper">
      {/* PAGE HERO */}
      <section className="page-hero" id="gallery-hero">
        <div className="container">
          <span className="page-hero-tag">Showcase</span>
          <h1>Our <span>Gallery</span></h1>
          <p>A visual display of our premium industrial equipment, welding machinery, and workshop supplies.</p>
        </div>
      </section>

      {/* PRODUCT CATALOG */}
      <section className="section gallery-section gallery-catalog-section" id="gallery-catalog">
        <div className="container">
          <div className="gallery-section-header">
            <span className="section-tag">What We Stock</span>
            <h2 className="section-title">Product <span>Catalog</span></h2>
            <div className="orange-divider"></div>
            <p className="section-desc">
              Torches, cables, hoses, pneumatic tools, abrasives, safety gear, and more — everything your workshop needs.
            </p>
            <div style={{ marginTop: '24px' }}>
              <a
                href={machineCatalogue.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                id="gallery-catalogue-btn"
              >
                📄 View {machineCatalogue.label} (PDF)
              </a>
            </div>
          </div>
          <GalleryGrid images={productCatalog} variant="catalog" />
        </div>
      </section>

      {/* WELDING MACHINES */}
      <section className="section gallery-section gallery-machines-section" id="gallery-grid">
        <div className="container">
          <div className="gallery-section-header">
            <span className="section-tag">Our Equipment</span>
            <h2 className="section-title">Welding <span>Machines</span></h2>
            <div className="orange-divider"></div>
            <p className="section-desc">
              A selection of our premium SaiWeld and partner-brand welding machines and industrial tools.
            </p>
          </div>
          <GalleryGrid images={galleryImages} />
        </div>
      </section>
    </main>
  );
}
