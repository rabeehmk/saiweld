import { Link } from 'react-router-dom';
import './About.css';
import { machineCatalogue } from '../data/catalog';
import aboutWeldingImg from '../assets/about_welding.png';
import slideWelder1 from '../assets/slide_welder1.jpg';
import slideWelder2 from '../assets/slide_welder2.jpg';
import weldingMachineTypesImg from '../assets/welding_machine_types.jpg';
import weldingAccessoriesImg from '../assets/welding_accessories.jpg';

const services = [
  {
    icon: '⚡',
    title: 'Welding Equipments',
    desc: 'Full range of ARC, MIG, and TIG welding machines from top manufacturers including SaiWeld, suitable for all industrial applications.',
    image: '/products/arc400g.jpg',
  },
  {
    icon: '🛡️',
    title: 'Industrial Safety Products',
    desc: 'Comprehensive safety gear including welding helmets, gloves, aprons, goggles, and protective clothing for every workspace.',
    image: '/products/sai_arc200.jpg',
  },
  {
    icon: '🔩',
    title: 'Welding Consumables',
    desc: 'High-quality welding electrodes, wires, and rods including Koreweld brand consumables for long-lasting welds.',
    image: '/products/mig400.jpg',
  },
  {
    icon: '⚙️',
    title: 'Industrial V-Belts',
    desc: 'Endura Hi-Tech industrial V-belts for all major machinery — durable, reliable, and available in all standard sizes.',
    image: '/products/v_belts.jpg',
  },
  {
    icon: '🔦',
    title: 'MIG Torch & Spares',
    desc: 'Complete MIG torch kits and replacement spares — contact tips, nozzles, liners, and gas diffusers for all welding machine brands.',
    image: '/products/mig_torch.jpg',
  },
];

const distributorCapabilities = [
  {
    icon: '🏢',
    title: 'Wholesale & Retail Distribution',
    desc: 'Supply premium welding machines, electrodes, safety gear, and industrial V-belts in bulk directly to hardware showrooms and fabrication workshops across Kerala.',
  },
  {
    icon: '🤝',
    title: 'Authorized Brand Partnership',
    desc: 'Authorized dealers of SaiWeld, Koreweld, Ador, Endura Hi-Tech, Unbrako, and Schifler, ensuring 100% genuine industrial products directly from manufacturers.',
  },
  {
    icon: '🚚',
    title: 'Pan-Kerala Logistics Network',
    desc: 'Equipped with a robust supply chain to guarantee swift and safe delivery to dealers and industrial zones in all 14 districts of Kerala.',
  },
  {
    icon: '🔧',
    title: 'Technical Support & Repair Service',
    desc: 'Comprehensive after-sales support including technical consultations, machine demonstrations, and in-house servicing at our Ernakulam center.',
  },
  {
    icon: '⚙️',
    title: 'Specialized Sourcing & Consultation',
    desc: 'Expert assistance in selecting the right grade of welding consumables, specific V-belt dimensions, and high-tensile fasteners for heavy engineering projects.',
  },
];

const values = [
  { icon: '🏆', title: 'Quality First', desc: 'We only supply genuine, certified products from authorized manufacturers.' },
  { icon: '🤝', title: 'Customer Trust', desc: 'Building long-term relationships through honest advice and reliable service.' },
  { icon: '⚡', title: 'Efficiency', desc: 'Quick processing and fast delivery so your work never has to stop.' },
  { icon: '🌍', title: 'Pan-Kerala Reach', desc: 'Covering all districts of Kerala for seamless procurement and support.' },
];

export default function About() {
  return (
    <main className="page-wrapper">
      {/* PAGE HERO */}
      <section className="page-hero" id="about-hero">
        <div className="container">
          <span className="page-hero-tag">Who We Are</span>
          <h1>About <span>Ess Square</span> Enterprises</h1>
          <p>
            Kerala's most trusted welding equipment dealer, committed to delivering industrial 
            excellence to workshops and factories across Ernakulam and beyond.
          </p>
        </div>
      </section>

      {/* ABOUT INTRO */}
      <section className="section about-intro" id="our-story">
        <div className="container">
          <div className="about-intro-grid">
            {/* Visual */}
            <div className="about-image-wrap">
              <div className="about-main-img">
                <img src={aboutWeldingImg} className="about-img" alt="SaiWeld About Us" />
              </div>
              <div className="about-img-badge">
                <span className="about-img-badge-num">25+</span>
                <span className="about-img-badge-text">Years in Business</span>
              </div>
            </div>

            {/* Content */}
            <div className="about-text-content">
              <span className="section-tag">Our Story</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginTop: '12px' }}>
                Leading <span>Welding Machine</span> Dealer in Kerala
              </h2>
              <div className="orange-divider" style={{ margin: '16px 0' }}></div>

              <p className="about-story-text">
                <strong>Ess Square Enterprises</strong> is the leading welding machine dealer in Kerala, 
                headquartered in Ernakulam. We have been serving industries, workshops, and professionals 
                across Kochi and all of Kerala with genuine industrial equipment for over 25 years.
              </p>
              <p className="about-story-text">
                We are the authorized dealer for <strong>SaiWeld</strong> welding machines, 
                <strong> Ador</strong> and <strong>Koreweld</strong> welding electrodes, 
                <strong> Endura Hi-Tech V-belts</strong>, <strong>Schifler</strong> Hammer Drill bits and Magnetic Drilling Machines, 
                and <strong>Unbrako</strong> High Tensile bolts in Kerala.
              </p>
              <p className="about-story-text">
                Our mission is simple: deliver the right product at the right price with unmatched 
                after-sales service, ensuring your operations run without interruption.
              </p>

              <div className="about-highlights">
                <div className="highlight-box">
                  <span className="highlight-box-num">500+</span>
                  <span className="highlight-box-label">Products Available</span>
                </div>
                <div className="highlight-box">
                  <span className="highlight-box-num">6+</span>
                  <span className="highlight-box-label">Premium Brands</span>
                </div>
                <div className="highlight-box">
                  <span className="highlight-box-num">1000+</span>
                  <span className="highlight-box-label">Happy Customers</span>
                </div>
                <div className="highlight-box">
                  <span className="highlight-box-num">14</span>
                  <span className="highlight-box-label">Districts Served</span>
                </div>
              </div>

              <div className="about-intro-actions">
                <Link to="/contact" className="btn-primary" id="about-contact-btn">
                  Get In Touch →
                </Link>
                <a
                  href={machineCatalogue.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  id="about-catalogue-btn"
                >
                  📄 {machineCatalogue.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION SECTION */}
      <section className="section about-vision-mission" id="vision-mission">
        <div className="container">
          <div className="vision-mission-grid">
            <div className="vm-card vision-card">
              <div className="vm-img-box">
                <img src={slideWelder1} alt="Our Vision" className="vm-img" />
              </div>
              <div className="vm-card-text">
                <h3>Our Vision</h3>
                <div className="orange-divider mini"></div>
                <p>
                  To be the benchmark of industrial retail and distribution in Kerala, empowering fabrication workshops, engineering units, and retail dealers with next-generation heavy-duty equipment that increases productivity and builds a safer, stronger infrastructure.
                </p>
              </div>
            </div>
            
            <div className="vm-card mission-card">
              <div className="vm-img-box">
                <img src={slideWelder2} alt="Our Mission" className="vm-img" />
              </div>
              <div className="vm-card-text">
                <h3>Our Mission</h3>
                <div className="orange-divider mini"></div>
                <p>
                  To deliver authentic, top-tier industrial machinery and V-belts at wholesale market prices. We are committed to fostering customer trust by providing transparent guidance, expert service support, and rapid PAN-Kerala logistical fulfillment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO / DISTRIBUTOR CAPABILITIES */}
      <section className="section about-capabilities" id="what-we-do">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What We Do</span>
            <h2 className="section-title">Kerala's Trusted <span>Welding Distributor</span></h2>
            <div className="orange-divider"></div>
            <p className="section-desc">
              As a premier industrial dealer and distributor, we bridge the gap between world-class manufacturers and local businesses, providing wholesale supply, technical expertise, and seamless logistics.
            </p>
          </div>
          <div className="capabilities-grid">
            {distributorCapabilities.map((cap, i) => (
              <div key={i} className="capability-card" id={`capability-card-${i + 1}`}>
                <div className="capability-icon-wrap">
                  <span className="capability-icon">{cap.icon}</span>
                </div>
                <div className="capability-content">
                  <h3>{cap.title}</h3>
                  <p>{cap.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Visual Showcase */}
          <div className="capabilities-showcase">
            <div className="showcase-card" id="showcase-card-machines">
              <div className="showcase-img-wrap">
                <img src={weldingMachineTypesImg} alt="Types of Welding Machines" className="showcase-img" />
              </div>
              <div className="showcase-content">
                <h3>Types of Welding Machines We Distribute</h3>
                <p>We supply a full spectrum of industrial welding machines including Submerged, MIG, TIG, Rectifier, Thyristor, Spot, and Gas welding units to workshops across Kerala.</p>
              </div>
            </div>
            <div className="showcase-card" id="showcase-card-accessories">
              <div className="showcase-img-wrap">
                <img src={weldingAccessoriesImg} alt="Welding Accessories and Spares" className="showcase-img" />
              </div>
              <div className="showcase-content">
                <h3>Premium Accessories, Spares & Safety Gear</h3>
                <p>From auto-darkening helmets and heavy-duty gloves to MIG torches, contact tips, welding electrodes, and wire spools—we stock all essential welding accessories.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE / JOURNEY SECTION */}
      <section className="section about-journey" id="our-journey">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Journey</span>
            <h2 className="section-title">Milestones of <span>Success</span></h2>
            <div className="orange-divider"></div>
            <p className="section-desc">
              Over the last two decades, Ess Square Enterprises has grown from a local retailer 
              to one of Kerala's most trusted industrial distribution networks.
            </p>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-badge">1999</div>
              <div className="timeline-card">
                <h4>Company Inception</h4>
                <p>Started operations as a local industrial equipment store in Ernakulam, serving fabricators in the city.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-badge">2008</div>
              <div className="timeline-card">
                <h4>SaiWeld & Endura Dealership</h4>
                <p>Appointed authorized dealer for SaiWeld heavy-duty inverter welding machines and Endura V-belts, expanding into wholesale distribution.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-badge">2016</div>
              <div className="timeline-card">
                <h4>Pan-Kerala Expansion</h4>
                <p>Established direct sales channels and delivery routes across all 14 districts of Kerala, catering to retailers and industrial projects.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-badge">2026</div>
              <div className="timeline-card">
                <h4>Digital Assistant & Growth</h4>
                <p>Now stocking 500+ product lines, serving over 1,000 satisfied industrial fabrication workshops, and offering real-time AI client support.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES / CATEGORIES */}
      <section className="section about-services" id="our-services">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Product Range</span>
            <h2 className="section-title">Our Industrial <span>Offerings & Products</span></h2>
            <div className="orange-divider"></div>
            <p className="section-desc">
              We specialize in supplying high-performance welding machines, safety products, V-belts, and torch accessories to fabrication and retail businesses across Kerala.
            </p>
          </div>
          <div className="services-grid">
            {services.map((s, i) => (
              <div key={i} className="service-card" id={`service-card-${i + 1}`}>
                <div className="service-card-img-wrap">
                  <img src={s.image} alt={s.title} className="service-card-img" />
                  <span className="service-card-badge">{s.icon}</span>
                </div>
                <div className="service-card-content">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section about-values" id="our-values">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Core Values</span>
            <h2 className="section-title">What Drives <span>Our Work</span></h2>
            <div className="orange-divider"></div>
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-card" id={`value-card-${i + 1}`}>
                <span className="value-icon">{v.icon}</span>
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREERS / STAFF REQUIREMENT */}
      <section className="section about-careers" id="careers">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Join Our Team</span>
            <h2 className="section-title">Staff <span>Requirement</span></h2>
            <div className="orange-divider"></div>
            <p className="section-desc">
              SaiWeld is hiring a Service Technician to join our Ernakulam team. 
              ITI or Diploma holders with hands-on experience are welcome to apply.
            </p>
          </div>

          <div className="careers-posters-grid">
            <div className="careers-poster-card">
              <img
                src="/about/staff_requirement_1.png"
                alt="SaiWeld Staff Requirement — Service Technician"
                className="careers-poster-img"
                loading="lazy"
              />
            </div>
            <div className="careers-poster-card">
              <img
                src="/about/staff_requirement_2.png"
                alt="SaiWeld Staff Requirement for Service Technician"
                className="careers-poster-img"
                loading="lazy"
              />
            </div>
          </div>

          <div className="careers-details">
            <div className="careers-detail-item">
              <span className="careers-detail-label">Position</span>
              <span className="careers-detail-value">Service Technician</span>
            </div>
            <div className="careers-detail-item">
              <span className="careers-detail-label">Qualification</span>
              <span className="careers-detail-value">ITI, Diploma</span>
            </div>
            <div className="careers-detail-item">
              <span className="careers-detail-label">Experience</span>
              <span className="careers-detail-value">2 years preferred — Freshers can also apply</span>
            </div>
            <div className="careers-detail-item">
              <span className="careers-detail-label">Email</span>
              <a href="mailto:saiweldkerala20@gmail.com" className="careers-detail-link">
                saiweldkerala20@gmail.com
              </a>
            </div>
            <div className="careers-detail-item">
              <span className="careers-detail-label">Contact</span>
              <a href="tel:+919447053315" className="careers-detail-link">
                +91 94470 53315
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="about-cta">
        <div className="container">
          <div className="cta-inner">
            <h2 className="cta-title">Let's Work Together</h2>
            <p className="cta-desc">
              Whether you need welding machines, power tools, or safety equipment — 
              we have what you need at the best prices in Kerala.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="btn-white" id="about-cta-btn">
                📞 Call: +91 94470 53315
              </Link>
              <Link to="/products" className="btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }} id="about-products-btn">
                View Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
