import React, { useEffect, useRef } from 'react';
import './EducationSection.css';
import { FiDownload, FiBookOpen } from 'react-icons/fi';
import { FaGraduationCap, FaSchool } from 'react-icons/fa';
const EducationSection = () => {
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
    <section id="education" className="education-section section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Education.</h2>
        </div>
        
        <div className="education-list">
          <div className="education-card hover-card">
            <div className="edu-icon">
              <FiBookOpen size={28} />
            </div>
            <div className="edu-content">
              <div className="edu-header">
                <h3 className="edu-school">Lovely Professional University</h3>
                <span className="edu-years">2023 – Present</span>
              </div>
              <h4 className="edu-degree">B.Tech Computer Science Engineering</h4>
              <p className="edu-cgpa">CGPA: <strong>7.2</strong></p>
              
              <div className="edu-actions">
                <a href="/resume.pdf" download className="btn btn-outline">
                  Download Resume <FiDownload />
                </a>
              </div>
            </div>
          </div>

          <div className="education-card hover-card">
            <div className="edu-icon">
              <FaSchool size={28} />
            </div>
            <div className="edu-content">
              <div className="edu-header">
                <h3 className="edu-school">D.A.V Public School, Bokaro, Jharkhand</h3>
                <span className="edu-years">Mar 2021 – May 2023</span>
              </div>
              <h4 className="edu-degree">Intermediate (PCM)</h4>
              <p className="edu-cgpa">Score: <strong>80%</strong></p>
            </div>
          </div>

          <div className="education-card hover-card">
            <div className="edu-icon">
              <FaGraduationCap size={28} />
            </div>
            <div className="edu-content">
              <div className="edu-header">
                <h3 className="edu-school">D.A.V Public School, Bokaro, Jharkhand</h3>
                <span className="edu-years">Mar 2020 – May 2021</span>
              </div>
              <h4 className="edu-degree">Matriculation</h4>
              <p className="edu-cgpa">Score: <strong>90%</strong></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
