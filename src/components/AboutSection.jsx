import React, { useEffect, useRef } from 'react';
import './AboutSection.css';

const AboutSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-up');
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section id="about" className="about-section section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me.</h2>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <p>
              Hello! I'm Aditya, a <strong>B.Tech Computer Science Engineering student</strong> at Lovely Professional University.
            </p>
            <p>
              I am passionate about <strong>cloud computing, DevOps, and software development</strong>. My journey in tech is driven by an intense curiosity to understand how systems scale globally, bringing reliability and efficiency to users.
            </p>
            <p>
              Currently, I'm focusing on building scalable applications and learning new technologies. As a continuous learner with a strong problem-solving mindset, I enjoy exploring cloud infrastructure, automating deployments, and architecting robust backends.
            </p>
          </div>
          
          <div className="about-stats">
            <div className="stat-card hover-card">
              <h3>Education</h3>
              <p>B.Tech CSE, Lovely Professional University</p>
            </div>
            <div className="stat-card hover-card">
              <h3>Focus</h3>
              <p>Cloud Architecture & CI/CD Pipelines</p>
            </div>
            <div className="stat-card hover-card">
              <h3>Mindset</h3>
              <p>Continuous Learner & Problem Solver</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
