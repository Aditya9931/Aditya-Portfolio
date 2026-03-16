import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './ProjectsSection.css';

const projectsData = [
  {
    id: 'cloud-file-manager',
    title: 'Cloud File Manager',
    description: 'A secure cloud file manager that supports uploading, downloading, and sharing files using AWS S3 with secure access control.',
    technologies: ['AWS S3', 'IAM', 'Lambda', 'API Gateway', 'React', 'CloudFront'],
  },
  {
    id: 'resume-to-portfolio',
    title: 'Resume to Portfolio Generator',
    description: 'A tool that converts a resume into a personal portfolio website automatically.',
    technologies: ['Python', 'Next.js templates', 'APIs'],
  }
];

const ProjectsSection = () => {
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
    <section id="projects" className="projects-section section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Selected Works.</h2>
          <p className="section-subtitle">Case studies of my recent modular applications and systems.</p>
        </div>
        
        <div className="projects-grid">
          {projectsData.map((project) => (
            <Link to={`/project/${project.id}`} key={project.id} className="project-card hover-card">
              <div className="project-content">
                <span className="project-tag">Case Study</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                
                <div className="project-tech">
                  {project.technologies.slice(0, 4).map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}
                  {project.technologies.length > 4 && <span>+{project.technologies.length - 4} more</span>}
                </div>
              </div>
              
              <div className="project-footer">
                <span className="view-case-study">Read Case Study <FiArrowRight /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
