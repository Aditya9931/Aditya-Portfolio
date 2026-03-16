import React, { useState, useEffect } from 'react';
import './HeroSection.css';
import { FiArrowRight, FiDownload, FiMail, FiCloud, FiServer, FiSettings, FiCode, FiDatabase } from 'react-icons/fi';
import { TypeAnimation } from 'react-type-animation';

const HeroSection = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: e.clientX,
        y: e.clientY
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const calculateOffset = (factor) => {
    if (typeof window === 'undefined') return { x: 0, y: 0 };
    const xOffset = (mousePos.x - window.innerWidth / 2) * factor;
    const yOffset = (mousePos.y - window.innerHeight / 2) * factor;
    return { transform: `translate(${xOffset}px, ${yOffset}px)` };
  };

  return (
    <section id="hero" className="hero-section section">
      {/* Floating Interactive Background */}
      <div className="floating-bg">
        <div style={calculateOffset(0.015)} className="float-wrapper w-1">
          <FiCloud className="float-icon icon-1" />
        </div>
        <div style={calculateOffset(-0.02)} className="float-wrapper w-2">
          <FiServer className="float-icon icon-2" />
        </div>
        <div style={calculateOffset(0.025)} className="float-wrapper w-3">
          <FiCode className="float-icon icon-3" />
        </div>
        <div style={calculateOffset(-0.015)} className="float-wrapper w-4">
          <FiSettings className="float-icon icon-4" />
        </div>
        <div style={calculateOffset(0.02)} className="float-wrapper w-5">
          <FiDatabase className="float-icon icon-5" />
        </div>
      </div>

      <div className="container hero-container">
        <div className="hero-content animate-fade-up">
          <p className="hero-greeting">Hi, I'm</p>
          <h1 className="hero-name">Aditya Kumar Singh.</h1>
          
          <h2 className="hero-title">
            <TypeAnimation
              sequence={[
                'Computer Science Engineering Student | Cloud & DevOps Enthusiast',
                3000,
                'Computer Science Engineering Student | Software Developer',
                3000,
                'Computer Science Engineering Student | Continuous Learner',
                3000,
              ]}
              wrapper="span"
              cursor={true}
              repeat={Infinity}
            />
          </h2>
          
          <div className="hero-tagline">
            <TypeAnimation
              sequence={[
                'Building cloud-based solutions and exploring modern DevOps technologies.',
                1000,
              ]}
              wrapper="span"
              cursor={false}
              speed={60}
            />
          </div>
          
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View Projects <FiArrowRight />
            </a>
            <a href="/Assets/Certificates/Aditya Resume.pdf" download className="btn btn-outline">
              Download Resume <FiDownload />
            </a>
            <a href="#contact" className="btn btn-accent">
              Contact Me <FiMail />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
