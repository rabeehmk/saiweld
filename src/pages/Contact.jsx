import { useState } from 'react';
import './About.css';
import './Contact.css';
import { machineCatalogue } from '../data/catalog';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    product: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: '', phone: '', email: '', product: '', message: '' });
    }, 1500);
  };

  return (
    <main className="page-wrapper contact-page">
      {/* PAGE HERO */}
      <section className="page-hero" id="contact-hero">
        <div className="container">
          <span className="page-hero-tag">Get In Touch</span>
          <h1>Contact <span>Ess Square</span> Enterprises</h1>
          <p>
            Have a question about a product? Need a quote? Our team is ready to help you
            find the perfect welding solution for your needs.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section contact-section" id="contact-main">
        <div className="container">
          <div className="contact-grid">
            {/* Info Column */}
            <div className="contact-info-col">
              <span className="section-tag">Reach Us</span>
              <h2 className="section-title" style={{ textAlign: 'left', marginTop: '12px' }}>
                We're Here to <span>Help You</span>
              </h2>
              <div className="orange-divider" style={{ margin: '16px 0' }}></div>
              <p className="contact-info-desc">
                Visit our store in Ernakulam or contact us via phone and email.
                Our expert team will assist you in finding the right welding equipment
                and industrial solutions at the best prices in Kerala.
              </p>

              <div className="contact-cards">
                <a href="tel:+919447053315" className="contact-card" id="contact-phone-link">
                  <div className="contact-card-icon">📞</div>
                  <div className="contact-card-text">
                    <span className="contact-card-label">Phone / WhatsApp</span>
                    <span className="contact-card-value">+91 94470 53315</span>
                  </div>
                </a>

                <div className="contact-card" id="contact-location">
                  <div className="contact-card-icon">📍</div>
                  <div className="contact-card-text">
                    <span className="contact-card-label">Our Location</span>
                    <span className="contact-card-value">Ernakulam, Kerala, India</span>
                  </div>
                </div>

                <a href="mailto:esssquare@esssquare.com" className="contact-card" id="contact-email-link">
                  <div className="contact-card-icon">✉️</div>
                  <div className="contact-card-text">
                    <span className="contact-card-label">Email Address</span>
                    <span className="contact-card-value">esssquare@esssquare.com</span>
                  </div>
                </a>

                <a
                  href={machineCatalogue.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card"
                  id="contact-catalogue-link"
                >
                  <div className="contact-card-icon">📄</div>
                  <div className="contact-card-text">
                    <span className="contact-card-label">{machineCatalogue.label}</span>
                    <span className="contact-card-value">View / Download PDF</span>
                  </div>
                </a>
              </div>

              <div className="hours-box">
                <h4>🕐 Business Hours</h4>
                <div className="hours-row">
                  <strong>Monday – Friday</strong>
                  <span>9:30 AM – 6:00 PM</span>
                </div>
                <div className="hours-row">
                  <strong>Saturday</strong>
                  <span>9:30 AM – 6:00 PM</span>
                </div>
                <div className="hours-row">
                  <strong>Sunday</strong>
                  <span>Closed</span>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="contact-form-wrap" id="contact-form-wrap">
              <h3 className="form-title">Send Us an Enquiry</h3>
              <p className="form-subtitle">Fill in the form below and we'll get back to you within 24 hours.</p>

              {!submitted ? (
                <form id="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-name">Full Name *</label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-phone">Phone Number *</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98xxx xxxxx"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-product">Product Category</label>
                    <select
                      id="contact-product"
                      name="product"
                      value={form.product}
                      onChange={handleChange}
                    >
                      <option value="">Select a product category...</option>
                      <option value="welding-machines">Welding Machines (ARC / MIG)</option>
                      <option value="v-belts">Industrial V-Belts (Endura)</option>
                      <option value="consumables">Welding Consumables</option>
                      <option value="safety">Safety Products</option>
                      <option value="mig-spares">MIG Torch & Spares</option>
                      <option value="other">Other / General Enquiry</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">Message / Requirement *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Describe what you need — product details, quantity, or any specific requirements..."
                      required
                    ></textarea>
                  </div>

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    className="form-submit"
                    disabled={loading}
                  >
                    {loading ? (
                      <>⏳ Sending...</>
                    ) : (
                      <>📤 Send Enquiry</>
                    )}
                  </button>
                </form>
              ) : (
                <div className="form-success" id="form-success-msg">
                  <span className="form-success-icon">✅</span>
                  <h4>Enquiry Sent Successfully!</h4>
                  <p>
                    Thank you for contacting Ess Square Enterprises.
                    Our team will reach out to you shortly at your provided number.
                  </p>
                  <button
                    id="send-another-btn"
                    onClick={() => setSubmitted(false)}
                    className="btn-primary"
                    style={{ marginTop: '16px', display: 'inline-flex' }}
                  >
                    Send Another Enquiry
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MAP PLACEHOLDER */}
      <section className="map-section" id="contact-map">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Find Us</span>
            <h2 className="section-title">Our <span>Location</span></h2>
          </div>
          <div className="map-placeholder">
            <div className="map-icon">📍</div>
            <p className="map-address">Ess Square Enterprises</p>
            <p className="map-address-sub">Ernakulam, Kerala, India — PIN 682017</p>
            <a
              href="https://esssquare.nowfloats.com/mapview/9-97938675472206/76-2956657206238"
              target="_blank"
              rel="noopener noreferrer"
              className="map-link-btn"
              id="view-on-map-btn"
            >
              🗺️ View on Map
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
