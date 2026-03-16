import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="nav-logo" onClick={() => window.scrollTo(0,0)}>
          Aditya<span>.</span>
        </Link>

        {/* Desktop Nav */}
        <div className="nav-links desktop-only">
          {isHomePage ? (
            navLinks.map((link) => (
              <a key={link.name} href={link.href} className="nav-link">
                {link.name}
              </a>
            ))
          ) : (
            <Link to="/" className="nav-link">Home</Link>
          )}
          <a href="/resume.pdf" download className="btn btn-primary nav-resume-btn">
            Resume
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          {isHomePage ? (
            navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="mobile-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))
          ) : (
            <Link to="/" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
          )}
          <a href="/resume.pdf" download className="btn btn-primary mobile-resume-btn">
            Download Resume
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
