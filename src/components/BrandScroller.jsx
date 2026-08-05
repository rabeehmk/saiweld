import './BrandScroller.css';

const brandLogos = [
  { name: 'Hillson', img: '/logos/hillson.png', alt: 'Hillson - we want you SAFE' },
  { name: 'Torque Master', img: '/logos/torque_master.png', alt: 'Torque Master' },
  { name: 'Mitutoyo', img: '/logos/mitutoyo.png', alt: 'Mitutoyo Precision Tools' },
  { name: 'ESAB', img: '/logos/esab.png', alt: 'ESAB - Your partner in Welding and Cutting' },
  { name: 'Mitutoyo Orange', img: '/logos/mitutoyo_orange.png', alt: 'Mitutoyo Industrial' },
];

export default function BrandScroller({ sectionId = 'brand-partners' }) {
  // Duplicate brands array for seamless infinite loop
  const loopBrands = [...brandLogos, ...brandLogos, ...brandLogos];

  return (
    <section className="brand-scroller-section" id={sectionId} aria-label="Our Brand Partners">
      <div className="brand-scroller-header">
        <span className="section-tag">Our Trusted Brands</span>
        <h2 className="brand-scroller-title">
          Authorized Dealer of <span>Premium Brands</span>
        </h2>
        <div className="orange-divider" style={{ margin: '14px auto' }}></div>
        <p className="brand-scroller-subtitle">
          We proudly partner with globally recognized brands to bring you the best in welding, safety, and precision tools.
        </p>
      </div>

      <div className="brand-scroller-track-container" aria-hidden="true">
        {/* Fade edges */}
        <div className="scroller-fade scroller-fade-left"></div>
        <div className="scroller-fade scroller-fade-right"></div>

        <div className="brand-scroller-track">
          {loopBrands.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="brand-logo-card"
              title={brand.alt}
            >
              <img
                src={brand.img}
                alt={brand.alt}
                className="brand-logo-img"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
