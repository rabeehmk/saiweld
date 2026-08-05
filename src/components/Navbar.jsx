import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import logoImg from '../assets/logo.jpg';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Transparent overlay only on the Home page
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    // Reset on route change
    setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Navbar is transparent only on home page before scroll
  const isTransparent = isHome && !scrolled;

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Products', to: '/products' },
    { label: 'Gallery', to: '/gallery' },
  ];

  return (
    <nav className={`navbar ${isTransparent ? 'transparent' : 'scrolled'}`}>
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo" id="navbar-logo-link">
          <img src={logoImg} className="logo-img" alt="Sai Weld Logo" />
          <div className="logo-text">
            <span className="logo-title">Sai Weld</span>
            <span className="logo-sub">Ess Square Enterprises</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="nav-links" id="desktop-nav-links">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink to="/contact" id="nav-contact-cta" className="nav-link nav-cta">
              Contact Us
            </NavLink>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          id="mobile-menu-btn"
          className={`menu-btn ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {menuOpen && (
        <div className="mobile-nav" id="mobile-nav-dropdown">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/contact" className="nav-link nav-cta">
            Contact Us
          </NavLink>
        </div>
      )}
    </nav>
  );
}
