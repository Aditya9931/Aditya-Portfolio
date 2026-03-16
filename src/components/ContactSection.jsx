import React, { useEffect, useRef, useState } from 'react';
import './ContactSection.css';
import { FiMail, FiSend } from 'react-icons/fi';

const ContactSection = () => {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mailto fallback since serverless backend isn't available
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:aditya240804@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact-section section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch.</h2>
          <p className="section-subtitle">Have a question or want to work together? Let's connect.</p>
        </div>
        
        <div className="contact-container">
          <div className="contact-info">
            <div className="contact-card hover-card">
              <div className="contact-icon">
                <FiMail size={24} />
              </div>
              <h3>Email Me</h3>
              <p>aditya240804@gmail.com</p>
              <a href="mailto:aditya240804@gmail.com" className="btn btn-outline" style={{ marginTop: '1rem', width: '100%' }}>
                Send Email
              </a>
            </div>
            
            <div className="contact-card hover-card">
              <h3>Connect</h3>
              <p>Find me on social media</p>
              <div className="social-cta">
                <a href="https://www.linkedin.com/in/aditya-singh-24" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  LinkedIn
                </a>
                <a href="https://github.com/Aditya-24" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  GitHub
                </a>
              </div>
            </div>
          </div>
          
          <div className="contact-form-wrapper hover-card">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                  placeholder="John Doe"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                  placeholder="john@example.com"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  required 
                  rows="5"
                  placeholder="Hello Aditya, I would like to discuss..."
                ></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary submit-btn">
                Send Message <FiSend />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
