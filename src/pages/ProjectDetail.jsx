import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiGithub, FiExternalLink } from 'react-icons/fi';
import './ProjectDetail.css';

// Using static data for now, would typically come from an API or a data file
const projectDetails = {
  'cloud-file-manager': {
    title: 'Cloud File Manager',
    tagline: 'A secure cloud file manager using AWS S3 with secure access control.',
    overview: 'This project aims to provide a reliable, scalable, and highly secure cloud storage solution for users to upload, manage, and share files. Built on AWS infrastructure, it leverages serverless technologies to ensure maximum efficiency.',
    problem: 'Traditional file management systems often lack robust fine-grained access control and struggle with scalability when dealing with large volumes of data. Users need a system that ensures their files are secure yet easily shareable via temporary links.',
    approach: 'I designed a serverless architecture using AWS Lambda and API Gateway for the backend, communicating with an S3 bucket for storage. React was chosen for a snappy frontend interface, and CloudFront is used for global content delivery.',
    technologies: ['AWS S3', 'IAM', 'AWS Lambda', 'API Gateway', 'React', 'CloudFront', 'Node.js'],
    solution: 'The resulting application allows secure file management. User authentication is managed securely, and sharing is implemented via presigned URLs that expire after a set time, ensuring temporary, safe access.',
    highlights: [
      'Implemented secure file sharing using AWS S3 presigned URLs.',
      'Designed a highly scalable serverless backend architecture.',
      'Configured fine-grained IAM roles for maximum security.',
      'Reduced latency globally using Amazon CloudFront.'
    ]
  },
  'resume-to-portfolio': {
    title: 'Resume to Portfolio Generator',
    tagline: 'An automated tool to convert static resumes into dynamic personal portfolios.',
    overview: 'This project is a streamlined automation tool designed to take standard resume data and automatically generate a fully functional, aesthetically pleasing personal portfolio website.',
    problem: 'Many developers struggle to find the time to build and maintain a personal portfolio. Creating one from scratch requires design skills, time, and effort that not everyone has.',
    approach: 'I built a parsing engine in Python that extracts relevant information from resume formats. This data is then fed into a pre-designed, highly customizable Next.js template via automated scripts.',
    technologies: ['Python', 'Next.js', 'React', 'REST APIs', 'Vercel'],
    solution: 'The generator significantly reduces the friction of creating a portfolio. In just a few minutes, a user can have a production-ready, beautiful website deployed online.',
    highlights: [
      'Built a robust Python-based resume parser.',
      'Integrated automated deployment scripts.',
      'Created modular, reusable Next.js components for the generated site.',
      'Saving developers an average of 10+ hours of custom development time.'
    ]
  }
};

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projectDetails[id];

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top on mount
  }, [id]);

  if (!project) {
    return (
      <div className="section container not-found">
        <h2>Project not found</h2>
        <Link to="/" className="btn btn-primary mt-4"><FiArrowLeft /> Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="project-detail-page">
      {/* Hero Section */}
      <section className="project-hero">
        <div className="container">
          <Link to="/#projects" className="back-link"><FiArrowLeft /> Back to Projects</Link>
          <div className="project-hero-content animate-fade-up">
            <h1>{project.title}</h1>
            <p className="project-hero-tagline">{project.tagline}</p>
            
            <div className="project-meta">
              <div className="meta-item">
                <span className="meta-label">Role</span>
                <span className="meta-value">Full Stack Developer</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Context</span>
                <span className="meta-value">Personal Project</span>
              </div>
            </div>
            
            {/* Optional Repo/Live Links area */}
            <div className="project-links">
              <button className="btn btn-primary" disabled title="Link coming soon"><FiExternalLink /> Live Demo</button>
              <button className="btn btn-outline" disabled title="Repo strictly private"><FiGithub /> Source Code</button>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Content */}
      <section className="case-study-content section">
        <div className="container case-study-container">
          
          <div className="cs-main">
            <div className="cs-section animate-fade-up">
              <h2>Overview</h2>
              <p>{project.overview}</p>
            </div>

            <div className="cs-section animate-fade-up">
              <h2>The Problem</h2>
              <p>{project.problem}</p>
            </div>

            <div className="cs-section animate-fade-up">
              <h2>My Approach</h2>
              <p>{project.approach}</p>
            </div>

            <div className="cs-section animate-fade-up">
              <h2>The Solution</h2>
              <p>{project.solution}</p>
            </div>
          </div>

          <aside className="cs-sidebar animate-fade-up">
            <div className="cs-sidebar-card">
              <h3>Technologies Used</h3>
              <div className="tech-tags">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            <div className="cs-sidebar-card mt-2">
              <h3>Key Highlights</h3>
              <ul className="highlights-list">
                {project.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>

        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
