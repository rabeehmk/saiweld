import { Link } from 'react-router-dom';
import './Navbar.css';
import logoImg from '../assets/logo.jpg';
import { machineCatalogue } from '../data/catalog';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-glow"></div>
      <div className="footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="navbar-logo" style={{ marginBottom: '12px', display: 'inline-flex' }}>
            <img src={logoImg} className="logo-img" alt="Sai Weld Logo" />
            <div className="logo-text">
              <span className="logo-title">Sai Weld</span>
              <span className="logo-sub">Ess Square Enterprises</span>
            </div>
          </Link>
          <p className="footer-desc">
            Kerala's leading authorized dealer for Sai Weld welding machines, industrial equipment, 
            safety products, and power tools. Serving Kochi and all of Kerala since 2000.
          </p>
          <div className="footer-social">
            <a href="#" className="social-btn" aria-label="Facebook">f</a>
            <a href="#" className="social-btn" aria-label="WhatsApp">W</a>
            <a href="tel:+919447053315" className="social-btn" aria-label="Call">📞</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/products">Our Products</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li>
              <a href={machineCatalogue.href} target="_blank" rel="noopener noreferrer">
                {machineCatalogue.label} (PDF)
              </a>
            </li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Products */}
        <div className="footer-col">
          <h4>Products</h4>
          <ul className="footer-links">
            <li><Link to="/products">Welding Machines</Link></li>
            <li><Link to="/products">MIG Torch & Spares</Link></li>
            <li><Link to="/products">Industrial V-Belts</Link></li>
            <li><Link to="/products">Power Tools</Link></li>
            <li><Link to="/products">Welding Consumables</Link></li>
            <li><Link to="/products">Safety Products</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <div className="footer-contact-item">
            <div className="footer-contact-icon">📍</div>
            <span>Ernakulam, Kerala, India</span>
          </div>
          <div className="footer-contact-item">
            <div className="footer-contact-icon">📞</div>
            <a href="tel:+919447053315">+91 94470 53315</a>
          </div>
          <div className="footer-contact-item">
            <div className="footer-contact-icon">✉️</div>
            <span>esssquare@esssquare.com</span>
          </div>
          <div className="footer-contact-item">
            <div className="footer-contact-icon">🕐</div>
            <span>Mon–Sat: 9:30 AM – 6:00 PM</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} Ess Square Enterprises. All rights reserved.</p>
        <p>Authorized Dealer — <a href="#">SaiWeld Welding Machines</a></p>
      </div>
    </footer>
  );
}
