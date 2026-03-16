import React, { useEffect, useRef } from 'react';
import './CertificationsSection.css';
import { FiAward } from 'react-icons/fi';

const certificationsData = [
  {
    title: 'AWS Academy Cloud Foundations',
    issuer: 'Amazon Web Services',
    url: '/Assets/Certificates/AWS_Academy_Graduate_AWS_Academy_Cloud_Foundations_Badge20250428.pdf'
  },
  {
    title: 'Introduction to Internet of Things',
    issuer: 'NPTEL',
    url: '/Assets/Certificates/Introduction to Internet of Things.pdf'
  },
  {
    title: 'Fundamentals of Network Communication',
    issuer: 'Coursera',
    url: '/Assets/Certificates/Fundamentals of Network Communication.pdf'
  },
  {
    title: 'Oracle Cloud Infrastructure AI Foundations Associate',
    issuer: 'Oracle',
    url: '/Assets/Certificates/Oracle eCertificate.pdf'
  }
];

const CertificationsSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-up');
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section id="certifications" className="certifications-section section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Certifications.</h2>
          <p className="section-subtitle">Continuous learning to stay at the forefront of cloud and networking technologies.</p>
        </div>
        
        <div className="certifications-grid">
          {certificationsData.map((cert, index) => (
            <a 
              key={index} 
              href={cert.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="cert-card hover-card"
              style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', width: '100%' }}>
                <div className="cert-icon">
                  <FiAward size={24} />
                </div>
                <div className="cert-info">
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                </div>
              </div>
              <div className="view-cert-btn">
                <span>View Certificate</span>
                <span className="view-cert-arrow">→</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
