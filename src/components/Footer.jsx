import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>Aditya<span>.</span></h3>
            <p>Computer Science Engineering Student | Cloud & DevOps Enthusiast</p>
          </div>
          
          <div className="footer-links">
            <a href="https://github.com/Aditya-24" target="_blank" rel="noopener noreferrer" className="social-link">
              <FiGithub size={20} />
              <span>GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/aditya-singh-24" target="_blank" rel="noopener noreferrer" className="social-link">
              <FiLinkedin size={20} />
              <span>LinkedIn</span>
            </a>
            <a href="mailto:aditya240804@gmail.com" className="social-link">
              <FiMail size={20} />
              <span>Email</span>
            </a>
            <a href="/resume.pdf" download className="social-link">
              <span>Download Resume</span>
            </a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Aditya Kumar Singh. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
