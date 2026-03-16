import React, { useEffect, useRef } from 'react';
import './SkillsSection.css';
import { 
  SiCplusplus, SiPython, SiDart, SiJavascript,
  SiDocker, SiJenkins
} from 'react-icons/si';
import { FaAws, FaMicrosoft, FaDatabase, FaJava } from 'react-icons/fa';
import { FiCpu, FiUsers, FiRefreshCw } from 'react-icons/fi';

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'C++', icon: <SiCplusplus /> },
      { name: 'Python', icon: <SiPython /> },
      { name: 'Java', icon: <FaJava /> },
      { name: 'Dart', icon: <SiDart /> },
      { name: 'JavaScript', icon: <SiJavascript /> }
    ]
  },
  {
    title: 'Technologies & Tools',
    skills: [
      { name: 'Docker', icon: <SiDocker /> },
      { name: 'AWS', icon: <FaAws /> },
      { name: 'Jenkins', icon: <SiJenkins /> },
      { name: 'Azure', icon: <FaMicrosoft /> },
      { name: 'MS SQL Server', icon: <FaDatabase /> }
    ]
  },
  {
    title: 'Soft Skills',
    skills: [
      { name: 'Problem Solving', icon: <FiCpu /> },
      { name: 'Collaboration', icon: <FiUsers /> },
      { name: 'Adaptability', icon: <FiRefreshCw /> }
    ]
  }
];

const SkillsSection = () => {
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
    <section id="skills" className="skills-section section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Skills & Tools.</h2>
          <p className="section-subtitle">A diverse toolkit for building modern, scalable software.</p>
        </div>
        
        <div className="skills-content">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-grid">
                {category.skills.map((skill, i) => (
                  <div key={i} className="skill-card hover-card">
                    <div className="skill-icon">{skill.icon}</div>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
