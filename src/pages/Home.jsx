import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import BrandScroller from '../components/BrandScroller';
import { machineCatalogue } from '../data/catalog';
import weldingPartnerImg from '../assets/welding_partner.png';
import slideWelder1 from '../assets/slide_welder1.jpg';
import slideWelder2 from '../assets/slide_welder2.jpg';
import slideWelder3 from '../assets/slide_welder3.jpg';
import homeAboutWelder1 from '../assets/home_about_welder1.jpg';
import homeAboutWelder2 from '../assets/home_about_welder2.jpg';

const featuredProducts = [
  {
    id: 1,
    category: 'Welding Machines',
    name: 'SAIWELD ARC 400G IGBT',
    desc: 'Heavy duty IGBT model welding machine, ideal for industrial and professional use.',
    image: '/products/arc400g.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
  },
  {
    id: 2,
    category: 'MIG Welding',
    name: 'SAI WELD MIG 400 IJ',
    desc: 'Professional MIG welding machine with advanced inverter technology for precision work.',
    image: '/products/mig400.jpg',
    bg: 'linear-gradient(135deg, #fff8e1, #ffecb3)',
  },
  {
    id: 3,
    category: 'Welding Machine',
    name: 'ARC 630 I IGBT TYPE',
    desc: 'Heavy capacity IGBT type arc welding machine built for demanding industrial applications.',
    image: '/products/arc630.jpg',
    bg: 'linear-gradient(135deg, #fbe9e7, #ffccbc)',
  },
  {
    id: 4,
    category: 'Welding Machines',
    name: 'SAI WELD ARC 200',
    desc: 'High-performance compact ARC welding machine, lightweight and efficient for everyday tasks.',
    image: '/products/sai_arc200.jpg',
    bg: 'linear-gradient(135deg, #fff3e0, #ffe0b2)',
  },
  {
    id: 5,
    category: 'Industrial V-Belts',
    name: "ENDURA HI-TECH V-Belts",
    desc: "High-performance industrial 'V' belts suitable for all major industrial machinery.",
    image: '/products/v_belts.jpg',
    bg: 'linear-gradient(135deg, #fce4ec, #f8bbd0)',
  },
  {
    id: 6,
    category: 'MIG Accessories',
    name: 'MIG Torch & Spares',
    desc: 'Complete range of MIG torch accessories and spare parts for all welding setups.',
    image: '/products/mig_torch.jpg',
    bg: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
  },
];

const whyFeatures = [
  {
    icon: '🏆',
    title: 'Authorized Dealer',
    desc: 'Official authorized dealer for SaiWeld and other premium industrial brands in Kerala.',
  },
  {
    icon: '🚚',
    title: 'Fast Delivery',
    desc: 'Quick delivery across all of Kerala and Kochi with reliable logistics partners.',
  },
  {
    icon: '🔧',
    title: 'After-Sales Support',
    desc: 'Dedicated service and technical support team to keep your equipment running at peak efficiency.',
  },
  {
    icon: '💰',
    title: 'Competitive Pricing',
    desc: 'Best market prices on all welding equipment, consumables and safety products. No compromise on quality.',
  },
];



const slides = [slideWelder1, slideWelder2, slideWelder3];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main>
      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-overlay" aria-hidden="true"></div>
        <div className="hero-particles" aria-hidden="true">
          {[1,2,3,4,5,6].map(n => <div key={n} className="particle"></div>)}
        </div>

        <div className="hero-content">
          {/* Left Column: Visual Slideshow Frame */}
          <div className="hero-visual-slideshow">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                style={{ backgroundImage: `url(${slide})` }}
              ></div>
            ))}
            <div className="slide-frame-overlay"></div>
          </div>

          {/* Right Column: Hero Text */}
          <div className="hero-text">
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              Kerala's #1 Welding Equipment Dealer
            </div>
            <h1 className="hero-title">
              Ess Square
              <span className="highlight">Enterprises</span>
            </h1>
            <p className="hero-subtitle">
              Welcome to Kerala's leading authorized dealer of SaiWeld welding machines, 
              Endura industrial V-belts, welding consumables, and safety products. 
              Proudly serving Ernakulam and all of Kerala with premium support for over 25 years.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn-primary" id="hero-products-btn">
                Explore Products →
              </Link>
              <a
                href={machineCatalogue.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                id="hero-catalogue-btn"
              >
                📄 {machineCatalogue.label}
              </a>
              <a href="tel:+919447053315" className="btn-secondary btn-call" id="hero-call-btn">
                📞 Call Sales
              </a>
              <a 
                href="https://wa.me/919447053315?text=Hi%20Ess%20Square%20Enterprises%2C%20I%27m%20interested%20in%20your%20welding%20products." 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-whatsapp" 
                id="hero-whatsapp-btn"
              >
                💬 WhatsApp
              </a>
              <button 
                onClick={() => window.dispatchEvent(new Event('open-chatbot'))} 
                className="btn-chat" 
                id="hero-chat-btn"
              >
                🤖 Ask Assistant
              </button>
            </div>
            
            <div className="hero-contact-strip">
              <span className="hero-contact-item">
                <span className="contact-icon">📞</span> +91 94470 53315
              </span>
              <span className="hero-contact-divider">•</span>
              <span className="hero-contact-item">
                <span className="contact-icon">✉️</span> esssquare@esssquare.com
              </span>
              <span className="hero-contact-divider">•</span>
              <span className="hero-contact-item">
                <span className="contact-icon">📍</span> Ernakulam, Kerala
              </span>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Products</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">6+</span>
                <span className="stat-label">Top Brands</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">25+</span>
                <span className="stat-label">Years Trust</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">Kerala</span>
                <span className="stat-label">Wide Reach</span>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* BRAND SCROLLER — below hero */}
      <BrandScroller sectionId="brand-partners-hero" />

      {/* SERVICES STRIP */}
      <section className="services-strip">
        <div className="strip-inner">
          {[
            { icon: '🚚', title: 'Pan Kerala Delivery', desc: 'Fast shipping across Kerala' },
            { icon: '✅', title: 'Genuine Products', desc: '100% authentic brands' },
            { icon: '🔧', title: 'Expert Support', desc: 'Technical assistance' },
            { icon: '💰', title: 'Best Prices', desc: 'Competitive market rates' },
          ].map((item, i) => (
            <div key={i} className="strip-item">
              <div className="strip-icon">{item.icon}</div>
              <div className="strip-text">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="section home-about" id="home-about">
        <div className="container">
          <div className="about-grid-layout">
            <div className="about-content-col">
              <span className="section-tag">About Ess Square</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginTop: '12px' }}>
                Your Trusted <span>Industrial Partner</span> in Kerala
              </h2>
              <div className="orange-divider" style={{ margin: '16px 0' }}></div>
              <p className="about-paragraph">
                <strong>Ess Square Enterprises</strong> has been the leading welding equipment and industrial product dealer in Kerala for over 25 years. Headquartered in Ernakulam, we cater to fabricating units, industries, and retail shops across all 14 districts.
              </p>
              <p className="about-paragraph">
                We are proud authorized dealers of premium brands like <strong>SaiWeld</strong> (heavy-duty welding machines), <strong>Endura</strong> (industrial V-belts), <strong>Ador & Koreweld</strong> (consumables), and <strong>Schifler</strong> (power drilling solutions), ensuring that you get only genuine, certified products with full manufacturer support.
              </p>
              <div className="about-content-images">
                <div className="about-content-img-box">
                  <img src={homeAboutWelder1} alt="Precision Welding" className="about-content-img" />
                </div>
                <div className="about-content-img-box">
                  <img src={homeAboutWelder2} alt="Workshop Fabrication" className="about-content-img" />
                </div>
              </div>
              <div style={{ marginTop: '24px' }}>
                <Link to="/about" className="btn-primary" id="home-about-learn-more">
                  Read Our Story →
                </Link>
              </div>
            </div>

            <div className="about-highlights-col">
              <div className="highlights-grid">
                <div className="h-box">
                  <span className="h-num">500+</span>
                  <span className="h-label">Products Stocked</span>
                </div>
                <div className="h-box">
                  <span className="h-num">25+</span>
                  <span className="h-label">Years of Experience</span>
                </div>
                <div className="h-box">
                  <span className="h-num">1000+</span>
                  <span className="h-label">Satisfied Clients</span>
                </div>
                <div className="h-box">
                  <span className="h-num">14</span>
                  <span className="h-label">Districts Covered</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section products-preview" id="products-preview">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What We Offer</span>
            <h2 className="section-title">Our <span>Featured Products</span></h2>
            <div className="orange-divider"></div>
            <p className="section-desc">
              From high-performance welding machines to industrial tools and safety equipment — 
              we stock everything your workshop needs.
            </p>
          </div>

          <div className="products-grid">
            {featuredProducts.map((product) => (
              <article key={product.id} className="product-card" id={`product-card-${product.id}`}>
                <div className="product-img-wrap" style={{ background: product.bg }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-real-img"
                    loading="lazy"
                  />
                  <div className="product-img-overlay"></div>
                  <Link to="/products" className="product-view-btn">View Details →</Link>
                </div>
                <div className="product-body">
                  <p className="product-category">{product.category}</p>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-desc">{product.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px', display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/products" className="btn-primary" id="view-all-products-btn">
              View All Products →
            </Link>
            <a
              href={machineCatalogue.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              id="home-catalogue-btn"
            >
              📄 {machineCatalogue.label}
            </a>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section why-us" id="why-us">
        <div className="container">
          <div className="why-grid">
            <div className="why-visual">
              <div className="why-image-main">
                <img src={weldingPartnerImg} className="why-img" alt="SaiWeld Welding Partner" />
              </div>
              <div className="why-badge-floating">
                <div className="why-badge-num">25+</div>
                <div className="why-badge-label">Years of Experience</div>
              </div>
            </div>

            <div className="why-content">
              <span className="section-tag">Why Ess Square?</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginTop: '12px' }}>
                Kerala's Most Trusted <span>Welding Partner</span>
              </h2>
              <div className="orange-divider" style={{ margin: '16px 0' }}></div>
              <p className="section-desc" style={{ textAlign: 'left', maxWidth: 'none', marginBottom: '0' }}>
                With over 25 years of serving industries across Kerala, Ess Square Enterprises 
                has established itself as the most reliable industrial equipment dealer in Ernakulam.
              </p>

              <div className="why-features">
                {whyFeatures.map((feat, i) => (
                  <div key={i} className="why-feature">
                    <div className="why-feature-icon">{feat.icon}</div>
                    <div className="why-feature-text">
                      <h4>{feat.title}</h4>
                      <p>{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '40px' }}>
                <Link to="/about" className="btn-primary" id="learn-more-btn">
                  Learn More About Us →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND SCROLLER */}
      <BrandScroller />

      {/* CTA */}
      <section className="cta-section" id="cta">
        <div className="container">
          <div className="cta-inner">
            <h2 className="cta-title">Ready to Power Up Your Workshop?</h2>
            <p className="cta-desc">
              Get the best welding machines and industrial equipment delivered right to your doorstep across Kerala.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="btn-white" id="cta-contact-btn">
                📞 Call Now: +91 94470 53315
              </Link>
              <Link to="/products" className="btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }} id="cta-products-btn">
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
