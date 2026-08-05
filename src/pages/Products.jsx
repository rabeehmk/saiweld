import { useState } from 'react';
import { Link } from 'react-router-dom';
import './About.css';
import './Products.css';
import CatalogBanner from '../components/CatalogBanner';
import { additionalStockItems } from '../data/additionalItems';

const categories = [
  { id: 'all', label: 'All Products' },
  { id: 'workshop', label: 'Workshop Supplies' },
  { id: 'welding-machines', label: 'Welding Machines' },
  { id: 'mig', label: 'MIG Machines' },
  { id: 'v-belts', label: 'Industrial V-Belts' },
  { id: 'consumables', label: 'Consumables' },
  { id: 'safety', label: 'Safety Products' },
];

const products = [
  {
    id: 51,
    cat: 'workshop',
    badge: 'Essential',
    image: '/gallery/welding_cable.png',
    bg: 'linear-gradient(135deg, #ffebee, #ffcdd2)',
    category: 'Welding Cable',
    name: 'Welding Lead & Battery Cable',
    desc: 'Heavy-duty welding lead and car battery cables in multiple gauges. Oil and UV resistant for industrial and workshop use.',
    tags: ['All Gauges', 'UV Resistant', 'Heavy Duty'],
  },
  {
    id: 52,
    cat: 'workshop',
    badge: '',
    image: '/gallery/hoses.png',
    bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
    category: 'Hoses & Fittings',
    name: 'Industrial Hoses & Fittings',
    desc: 'Gas, air, and hydraulic hoses with brass and steel fittings, regulators, valves, and quick-connect couplers.',
    tags: ['Gas Hoses', 'Brass Fittings', 'All Sizes'],
  },
  {
    id: 53,
    cat: 'workshop',
    badge: 'New',
    image: '/gallery/pneumatic_tools.png',
    bg: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
    category: 'Pneumatic Tools',
    name: 'Pneumatic & Power Tools',
    desc: 'Industrial pneumatic and electric power tools for grinding, cutting, and fabrication — built for daily workshop use.',
    tags: ['Pneumatic', 'Power Tools', 'Industrial Grade'],
  },
  {
    id: 54,
    cat: 'workshop',
    badge: '',
    image: '/gallery/pneumatic_fittings.png',
    bg: 'linear-gradient(135deg, #f3e5f5, #e1bee7)',
    category: 'Pneumatic Fittings',
    name: 'Pneumatic Push-to-Connect Fittings',
    desc: 'Full range of pneumatic push-fit connectors, elbows, tees, valves, and flow controllers for air line systems.',
    tags: ['Push-Fit', 'All Sizes', 'Quick Connect'],
  },
  {
    id: 55,
    cat: 'workshop',
    badge: 'Popular',
    image: '/gallery/filler_wires.png',
    bg: 'linear-gradient(135deg, #fff8e1, #ffecb3)',
    category: 'Welding Consumables',
    name: 'Filler Wires',
    desc: 'Stainless steel and mild steel TIG/MIG filler wires in all standard grades and diameters for precision welding.',
    tags: ['SS & MS Wire', 'All Grades', 'TIG / MIG'],
  },
  {
    id: 56,
    cat: 'workshop',
    badge: '',
    image: '/gallery/rotary_burrs.png',
    bg: 'linear-gradient(135deg, #e0f7fa, #b2ebf2)',
    category: 'Rotary Tools',
    name: 'Rotary Burrs',
    desc: 'Diamond and carbide rotary burr sets for grinding, deburring, and shaping metal — compatible with Dremel and die grinders.',
    tags: ['60+ Pieces', 'Carbide & Diamond', 'Multi-Shape'],
  },
  {
    id: 57,
    cat: 'workshop',
    badge: 'Premium',
    image: '/gallery/torque_wrenches.png',
    bg: 'linear-gradient(135deg, #fafafa, #f5f5f5)',
    category: 'Hand Tools',
    name: 'Torque Wrenches',
    desc: 'Professional dual-direction adjustable torque wrench sets with ratchet heads, extensions, and socket accessories.',
    tags: ['Dual Direction', '72-Tooth Ratchet', 'Complete Kit'],
  },
  {
    id: 58,
    cat: 'workshop',
    badge: 'Essential',
    image: '/gallery/abrasives.png',
    bg: 'linear-gradient(135deg, #fce4ec, #f8bbd0)',
    category: 'Abrasives',
    name: 'Abrasives & Grinding Discs',
    desc: 'Grinding discs, flap wheels, sanding belts, SS & MS wire brushes, and abrasive accessories for metal finishing and surface preparation.',
    tags: ['Grinding Discs', 'Flap Wheels', 'Sanding Belts'],
  },
  {
    id: 60,
    cat: 'workshop',
    badge: 'New',
    image: '/gallery/safety_coveralls.png',
    bg: 'linear-gradient(135deg, #ede7f6, #d1c4e9)',
    category: 'Protective Clothing',
    name: 'Safety Coveralls',
    desc: 'High-visibility industrial coveralls with reflective strips. Durable boiler suits for welding, fabrication, and workshop safety.',
    tags: ['High-Visibility', 'Reflective Strips', 'Boiler Suit'],
  },
  ...additionalStockItems,
  {
    id: 13,
    cat: 'welding-machines',
    badge: 'Popular',
    image: '/products/sai_arc200.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
    category: 'Welding Machine',
    name: 'MMA 250 HD',
    desc: 'High-performance ARC 200 welding machine. Compact, lightweight, and highly efficient for everyday welding tasks.',
    tags: ['ARC Welding', '200A Output', 'Reliable Performance'],
  },
  {
    id: 14,
    cat: 'welding-machines',
    badge: 'Heavy Duty',
    image: '/products/sai_arc200_mosfet.jpg',
    bg: 'linear-gradient(135deg, #fbe9e7, #ffccbc)',
    category: 'Welding Machine',
    name: 'SAI WELD ARC 200 MOSFET',
    desc: 'Premium MOSFET technology ARC welding machine. Superior arc stability and power efficiency for professional welding.',
    tags: ['MOSFET Technology', '200A Output', 'High Efficiency'],
  },
  {
    id: 15,
    cat: 'welding-machines',
    badge: 'Popular',
    image: '/products/tig_arc200.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
    category: 'TIG Welding',
    name: 'SAIWELD TIG/ARC 200',
    desc: 'Dual function TIG and ARC inverter welding machine. Compact design, perfect for precision stainless steel and steel welding.',
    tags: ['TIG / MMA', '200A Output', 'Inverter Type'],
  },
  {
    id: 19,
    cat: 'welding-machines',
    badge: 'Advanced',
    image: '/products/tig200a_mos.jpg',
    bg: 'linear-gradient(135deg, #ede7f6, #d1c4e9)',
    category: 'TIG Welding',
    name: 'SAIWELD TIG 200A MOSFET',
    desc: 'Premium MOSFET technology TIG and MMA inverter welder. Excellent stability and high efficiency for thin sheet metal works.',
    tags: ['MOSFET Tech', '200A Output', 'Precision Arc'],
  },
  {
    id: 18,
    cat: 'welding-machines',
    badge: 'New',
    image: '/products/tig300a.jpg',
    bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
    category: 'TIG Welding',
    name: 'SAIWELD TIG 300A',
    desc: '300A high-capacity TIG and ARC inverter welder. Superior arc stability and performance for professional metal fabrication.',
    tags: ['300A Output', 'TIG / ARC', 'High Efficiency'],
  },
  {
    id: 17,
    cat: 'welding-machines',
    badge: 'Heavy Duty',
    image: '/products/tig315bp.jpg',
    bg: 'linear-gradient(135deg, #fbe9e7, #ffccbc)',
    category: 'TIG Welding',
    name: 'SAIWELD TIG 315BP AC/DC',
    desc: 'Professional AC/DC TIG welding machine with pulse controls and heavy-duty trolley. Ideal for high-precision aluminum and steel welding.',
    tags: ['AC / DC TIG', 'Pulse Controls', 'Aluminum Welding'],
  },
  {
    id: 1,
    cat: 'welding-machines',
    badge: 'Best Seller',
    image: '/products/arc400g.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
    category: 'Welding Machine',
    name: 'SAIWELD ARC 400G IGBT',
    desc: 'Heavy duty IGBT model ARC welding machine. Smooth arc with low spatter. Suitable for both thin and thick metals.',
    tags: ['IGBT Technology', '400A Output', 'Industrial Grade'],
  },
  {
    id: 34,
    cat: 'welding-machines',
    badge: 'Award Winner',
    image: '/products/ador_champ_t400.jpg',
    bg: 'linear-gradient(135deg, #ffebee, #ffcdd2)',
    category: 'Welding Machine',
    name: 'ADOR CHAMP T400',
    desc: 'Winner of INDIA DESIGN MARK 2017 in Tools & Equipment category. Professional welding machine with advanced controls and digital display for precision welding.',
    tags: ['India Design Mark 2017', '400A Output', 'Digital Display', 'Ador Brand'],
  },
  {
    id: 3,
    cat: 'mig',
    badge: 'New',
    image: '/products/mig400.jpg',
    bg: 'linear-gradient(135deg, #fff8e1, #ffecb3)',
    category: 'MIG Welding',
    name: 'SAI WELD MIG 400 IJ',
    desc: 'Professional MIG welding machine with advanced inverter technology. Perfect for wire feeding and precision applications.',
    tags: ['MIG / MAG', '400A Output', 'Inverter Type'],
  },
  {
    id: 35,
    cat: 'mig',
    badge: 'New',
    image: '/products/ador_champ_mig400.jpg',
    bg: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
    category: 'MIG Welding',
    name: 'ADOR CHAMP MIG 400',
    desc: 'Professional ADOR CHAMP MIG 400 welding machine with advanced wire feeder. Ideal for heavy industrial applications requiring precise MIG welding.',
    tags: ['MIG Welding', '400A Output', 'Ador Brand', 'Heavy Duty'],
  },
  {
    id: 2,
    cat: 'welding-machines',
    badge: 'Top Rated',
    image: '/products/arc630.jpg',
    bg: 'linear-gradient(135deg, #fbe9e7, #ffccbc)',
    category: 'Welding Machine',
    name: 'SAI WELD ARC 630 I IGBT',
    desc: 'High-capacity IGBT type welding machine for heavy industrial applications. Designed for continuous professional use.',
    tags: ['630A Output', 'Heavy Duty', 'IGBT Model'],
  },
  {
    id: 11,
    cat: 'welding-machines',
    badge: 'Premium',
    image: '/products/schifler_swc40.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe082)',
    category: 'Magnetic Drilling',
    name: 'Schifler SWC 40 Magnetic Drill',
    desc: 'Professional German-designed Schifler SWC 40 magnetic core drilling machine. Heavy-duty magnetic base with high safety standards and precision drilling capacity up to 40mm.',
    tags: ['Schifler Germany', '40mm Capacity', 'Magnetic Base', 'Precision'],
  },
  {
    id: 16,
    cat: 'welding-machines',
    badge: 'Premium',
    image: '/products/tig_torch.jpg',
    bg: 'linear-gradient(135deg, #fff8e1, #ffecb3)',
    category: 'TIG Accessories',
    name: 'SAI WELD WP-17V TIG Torch',
    desc: 'Heavy-duty WP-17V TIG welding torch assembly with standard cable hose. Compatible with most TIG/ARC inverter welding machines.',
    tags: ['WP-17V', 'TIG Torch', 'With Cable Hose'],
  },
  {
    id: 4,
    cat: 'mig',
    badge: '',
    image: '/products/mig_torch.jpg',
    bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
    category: 'MIG Accessories',
    name: 'MIG Torch & Spares Kit',
    desc: 'Complete MIG torch kit with contact tips, nozzles, gas diffusers, and liners. Compatible with all major brands.',
    tags: ['Complete Kit', 'Multi-Brand Fit', 'Durable'],
  },
  {
    id: 23,
    cat: 'welding-machines',
    badge: 'Heavy Duty',
    image: '/products/plasma_torch_p80.jpg',
    bg: 'linear-gradient(135deg, #ede7f6, #d1c4e9)',
    category: 'Plasma Accessories',
    name: 'P80 Plasma Cutting Torch (Hose Assembly)',
    desc: 'Professional P80 style plasma cutter torch with high-density cable hose. Designed for high-current plasma cutting machines.',
    tags: ['P80 Style', 'Plasma Torch', 'Cutting Hose'],
  },
  {
    id: 24,
    cat: 'welding-machines',
    badge: 'New',
    image: '/products/plasma_torch_accessories.jpg',
    bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
    category: 'Plasma Accessories',
    name: 'Plasma Cutting Torch Roller Guide & Spares',
    desc: 'Roller guide attachment for P80 plasma torch to maintain uniform cutting height. Durable brass construction with height adjustment.',
    tags: ['Roller Guide', 'P80 Torch Fit', 'Brass Body'],
  },
  {
    id: 29,
    cat: 'welding-machines',
    badge: 'Professional',
    image: '/products/cutting_torch.jpg',
    bg: 'linear-gradient(135deg, #e8eaf6, #c5cae9)',
    category: 'Gas Equipment',
    name: 'Manual Gas Cutting Blowpipe / Torch',
    desc: 'Heavy duty injector style manual gas cutting blowpipe. Compatible with star/weld craft tips for oxy-acetylene and oxy-LPG cutting.',
    tags: ['Oxy-Fuel', 'Injector Type', 'Star/Weld Craft'],
  },
  {
    id: 7,
    cat: 'v-belts',
    badge: 'Premium',
    image: '/products/v_belts.jpg',
    bg: 'linear-gradient(135deg, #fce4ec, #f8bbd0)',
    category: 'Industrial V-Belts',
    name: 'ENDURA HI-TECH Industrial V-Belts',
    desc: "High performance industrial 'V' belts in all standard sizes. Excellent durability for demanding industrial machinery.",
    tags: ['All Sizes', 'Industrial Grade', 'Endura Brand'],
  },
  {
    id: 8,
    cat: 'consumables',
    badge: '',
    image: '/products/electrodes.png',
    bg: 'linear-gradient(135deg, #f3e5f5, #e1bee7)',
    category: 'Welding Consumables',
    name: 'KOREWELD Electrodes',
    desc: 'Koreweld branded welding electrodes for MMA/SMAW welding. Consistent arc quality and excellent slag detachment.',
    tags: ['Koreweld', 'MMA/SMAW', 'Various Grades'],
  },
  {
    id: 31,
    cat: 'consumables',
    badge: 'Premium',
    image: '/products/electrodes_chosun.jpg',
    bg: 'linear-gradient(135deg, #fffde7, #fff9c4)',
    category: 'Welding Consumables',
    name: 'Cho Sun Stainless Steel Electrodes',
    desc: 'Premium Cho Sun brand stainless steel welding electrodes (NC-308L, NC-316L). Offers excellent arc stability and smooth slag removal.',
    tags: ['Cho Sun Brand', 'Stainless Steel', 'NC-308L / NC-316L'],
  },
  {
    id: 33,
    cat: 'consumables',
    badge: 'Popular',
    image: '/products/ador_electrodes.png',
    bg: 'linear-gradient(135deg, #ffebee, #ffcdd2)',
    category: 'Welding Consumables',
    name: 'ADOR Welding Electrodes',
    desc: 'Premium quality Ador brand welding electrodes. High-efficiency, stable arc, minimal spatter and excellent slag detachability for structural welding applications.',
    tags: ['Ador Brand', 'Mild Steel', 'All-Position', 'Premium Quality'],
  },
  {
    id: 41,
    cat: 'consumables',
    badge: 'Premium',
    image: '/products/hypertherm_plasma_consumables.jpg',
    bg: 'linear-gradient(135deg, #f3e5f5, #e1bee7)',
    category: 'Plasma Consumables',
    name: 'Hypertherm Plasma Consumables',
    desc: 'Genuine Hypertherm plasma cutting consumables for MAXPRO200 and FineCut systems. Ensures optimal performance and cut quality.',
    tags: ['Hypertherm', 'Plasma Cutting', 'MAXPRO200', 'FineCut'],
  },
  {
    id: 9,
    cat: 'consumables',
    badge: '',
    image: '/products/drill_bits.png',
    bg: 'linear-gradient(135deg, #e8eaf6, #c5cae9)',
    category: 'Drill & Cutting',
    name: 'Schifler Hammer Drill Bits',
    desc: 'Schifler brand SDS/TCT hammer drill bits for masonry, concrete, and rock drilling applications.',
    tags: ['Schifler Brand', 'SDS & TCT', 'Professional'],
  },
  {
    id: 12,
    cat: 'consumables',
    badge: '',
    image: '/products/bolts.png',
    bg: 'linear-gradient(135deg, #fafafa, #f5f5f5)',
    category: 'High Tensile Fasteners',
    name: 'UNBRAKO High Tensile Bolts',
    desc: 'Unbrako brand high tensile bolts, nuts and fasteners for critical structural and industrial applications.',
    tags: ['Unbrako', 'High Tensile', 'All Grades'],
  },
  {
    id: 20,
    cat: 'safety',
    badge: 'New',
    image: '/products/safety_shoes.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
    category: 'Safety Footwear',
    name: 'HILSON Industrial Safety Shoes',
    desc: 'Premium quality steel-toe safety shoes with orange inner lining. Slip-resistant and puncture-resistant, perfect for industrial environments.',
    tags: ['Steel Toe', 'Hilson Brand', 'Slip Resistant'],
  },
  {
    id: 21,
    cat: 'safety',
    badge: 'Popular',
    image: '/products/safety_helmet.jpg',
    bg: 'linear-gradient(135deg, #fffde7, #fff9c4)',
    category: 'Head Protection',
    name: 'VENTRA Industrial Safety Helmet',
    desc: 'Highly durable, impact-resistant safety helmet with adjustable head strap. Certified for protection in construction and heavy workshops.',
    tags: ['Impact Resistant', 'Ventra Brand', 'CE Certified'],
  },
  {
    id: 22,
    cat: 'safety',
    badge: 'Essential',
    image: '/products/safety_harness.jpg',
    bg: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
    category: 'Fall Protection',
    name: 'Dual Hook Safety Harness & Lanyard',
    desc: 'Full-body safety harness with dual large snap hooks and shock-absorbing lanyard. Highly reliable fall protection for height works.',
    tags: ['Full Body', 'Dual Hook', 'Fall Arrest'],
  },
  {
    id: 25,
    cat: 'safety',
    badge: 'New',
    image: '/products/respirator_mask.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
    category: 'Respiratory Protection',
    name: 'Industrial Double-Filter Respirator Mask',
    desc: 'Professional dual-filter respiratory dust/gas mask. Soft silicone facepiece with high-efficiency filtration canisters for maximum safety.',
    tags: ['Dual Filter', 'Gas & Dust Protection', 'Silicone Facepiece'],
  },
  {
    id: 26,
    cat: 'safety',
    badge: 'Popular',
    image: '/products/gloves_mma.jpg',
    bg: 'linear-gradient(135deg, #ede7f6, #d1c4e9)',
    category: 'Welding Gloves',
    name: 'MMA Split Leather Welding Gloves',
    desc: 'Premium orange split leather welding gloves with extended cuffs. Heat resistant, durable and comfortable for heavy MMA/arc welding.',
    tags: ['MMA Weld', 'Split Leather', 'Heat Resistant'],
  },
  {
    id: 27,
    cat: 'safety',
    badge: 'Essential',
    image: '/products/welding_goggles.jpg',
    bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
    category: 'Eye Protection',
    name: 'Industrial Flip-up Welding Goggles',
    desc: 'Classic flip-up welding goggles with dual protective lenses. Ventilation ports prevent fogging; elastic strap ensures secure fit.',
    tags: ['Flip-up', 'Dual Lens', 'Anti-Fog'],
  },
  {
    id: 28,
    cat: 'safety',
    badge: 'Premium',
    image: '/products/gloves_esab.jpg',
    bg: 'linear-gradient(135deg, #fce4ec, #f8bbd0)',
    category: 'Welding Gloves',
    name: 'ESAB Heavy Duty Welding Gloves',
    desc: 'Genuine ESAB brand heavy duty leather welding gloves. Superior abrasion resistance and thermal protection for professional fabricators.',
    tags: ['ESAB Brand', 'Heavy Duty', 'Thermal Protection'],
  },
  {
    id: 32,
    cat: 'safety',
    badge: 'Essential',
    image: '/products/welding_helmet.jpg',
    bg: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
    category: 'Safety Products',
    name: 'Auto-Darkening Welding Helmet',
    desc: 'Solar-powered auto-darkening welding helmet with adjustable shade controls. Protects eyes and face from harmful UV/IR radiation.',
    tags: ['Auto-Darkening', 'Solar Powered', 'Shade Adjustable'],
  },
  {
    id: 38,
    cat: 'safety',
    badge: 'Essential',
    image: '/products/safety_jacket.jpg',
    bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
    category: 'Protective Clothing',
    name: 'High-Visibility Safety Jacket',
    desc: 'High-visibility safety jacket with reflective strips for enhanced safety in low-light conditions. Durable and comfortable for outdoor work.',
    tags: ['High-Visibility', 'Reflective', 'Safety Apparel'],
  },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = activeCategory === 'all'
    ? products
    : products.filter(p => p.cat === activeCategory);

  return (
    <main className="page-wrapper products-page">
      {/* PAGE HERO */}
      <section className="page-hero" id="products-hero">
        <div className="container">
          <span className="page-hero-tag">Our Catalog</span>
          <h1>Explore Our <span>Products</span></h1>
          <p>
            Browse torches, cables, hoses, pneumatic tools, abrasives, welding machines,
            safety products, and consumables — everything your workshop needs.
          </p>
        </div>
      </section>

      <CatalogBanner />

      {/* FILTER BAR */}
      <div className="filter-bar" id="products-filter">
        <div className="filter-inner">
          <span className="filter-label">Filter:</span>
          {categories.map(cat => (
            <button
              key={cat.id}
              id={`filter-${cat.id}`}
              className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
          <span className="products-count">
            Showing <span>{filtered.length}</span> products
          </span>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <section className="products-section" id="products-grid">
        <div className="container">
          <div className="full-products-grid">
            {filtered.length > 0 ? (
              filtered.map(product => (
                <article key={product.id} className="full-product-card" id={`product-${product.id}`}>
                  {product.badge && (
                    <span className="product-badge">{product.badge}</span>
                  )}
                  <div className="full-product-img" style={{ background: product.bg }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-real-img"
                      loading="lazy"
                    />
                    <div className="product-img-shine"></div>
                  </div>
                  <div className="full-product-body">
                    <p className="full-product-category">{product.category}</p>
                    <h3 className="full-product-name">{product.name}</h3>
                    <p className="full-product-desc">{product.desc}</p>
                    <div className="full-product-tags">
                      {product.tags.map((tag, i) => (
                        <span key={i} className="full-product-tag">{tag}</span>
                      ))}
                    </div>
                    <a href="tel:+919447053315" className="enquire-btn" id={`enquire-${product.id}`}>
                      📞 Enquire Now
                    </a>
                  </div>
                </article>
              ))
            ) : (
              <div className="no-results">
                <div className="no-results-icon">🔍</div>
                <h3>No products found in this category.</h3>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="products-cta">
        <div className="container">
          <div className="cta-inner">
            <h2 className="cta-title">Can't Find What You Need?</h2>
            <p className="cta-desc">
              We have an even wider range of products. Contact us and our experts will
              help you find the right equipment for your specific requirements.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="btn-white" id="products-cta-btn">
                📞 Contact Us Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
