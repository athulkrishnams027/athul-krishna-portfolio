import React from 'react';
import { 
  FileText, 
  Printer, 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Briefcase, 
  GraduationCap, 
  Code, 
  CheckCircle2,
  ExternalLink,
  Layers
} from 'lucide-react';
import { personalInfo, experiences, education, skills, projects } from '../data/portfolioData';
import PageHeader from '../components/PageHeader';
import SEOHead from '../components/SEOHead';
import { handleResumeDownload } from '../utils/downloadResume';
import './ResumePage.css';

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="resume-page">
      <SEOHead
        title="Athul Krishna M S | Professional Resume & CV"
        description="Online verified CV of Athul Krishna M S, Java Full Stack Developer specializing in Spring Boot, REST APIs, Microservices, PostgreSQL, and React."
      />

      <div className="container no-print">
        <PageHeader
          badge="Curriculum Vitae"
          badgeIcon={FileText}
          title="Professional Resume"
          subtitle="Athul Krishna M S — Java Full Stack Developer"
          description="Interactive, verified developer resume formatted for recruitment evaluation and high-fidelity PDF printing."
          breadcrumbs={[{ label: 'Resume', to: '/resume' }]}
        />

        {/* Action Bar */}
        <div className="resume-actions-bar">
          <div className="actions-info">
            <span className="live-status-dot"></span>
            <span>Available for Full-time Roles &amp; Freelance Development</span>
          </div>
          <div className="actions-buttons">
            <a
              href={personalInfo.resumePath}
              download="Athul_Krishna_Resume.pdf"
              onClick={(e) => handleResumeDownload(e, personalInfo.resumePath)}
              className="resume-btn download-btn"
            >
              <Download size={16} /> Download PDF
            </a>
            <button onClick={handlePrint} className="resume-btn print-btn">
              <Printer size={16} /> Print / Save as PDF
            </button>
            <a
              href="mailto:athulkrishnams027@gmail.com?subject=Interview%20Enquiry%20-%20Athul%20Krishna"
              className="resume-btn hire-btn"
            >
              <Mail size={16} /> Hire Athul
            </a>
          </div>
        </div>
      </div>

      {/* Printable Sheet Container */}
      <div className="container resume-sheet-container">
        <article className="resume-sheet">
          {/* Resume Header */}
          <header className="resume-header">
            <div className="header-names">
              <h1 className="resume-candidate-name">{personalInfo.fullName}</h1>
              <p className="resume-candidate-title">{personalInfo.title}</p>
            </div>

            <div className="resume-contact-grid">
              <a href={`mailto:${personalInfo.email}`} className="contact-link">
                <Mail size={14} /> {personalInfo.email}
              </a>
              <a href="tel:+919207591476" className="contact-link">
                <Phone size={14} /> +91 92075 91476
              </a>
              <span className="contact-link static">
                <MapPin size={14} /> {personalInfo.location}
              </span>
              <a
                href={personalInfo.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <Linkedin size={14} /> linkedin.com/in/athulkrishnams
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <Github size={14} /> github.com/athulkrishnams027
              </a>
            </div>
          </header>

          {/* Section: Professional Summary */}
          <section className="resume-section">
            <h2 className="section-title">
              <Briefcase size={16} className="title-icon no-print" /> Professional Summary
            </h2>
            <p className="summary-text">
              Software Developer with hands-on enterprise engineering experience in Java, Spring Boot,
              Spring Security, REST APIs, microservices, relational databases (PostgreSQL, MySQL),
              and modern React frontends. Currently contributing to mission-critical Kerala Government
              platforms at Keltron ITBG, resolving live support tasks, engineering scalable backend
              microservices, and maintaining strict transactional data integrity.
            </p>
          </section>

          {/* Section: Work Experience */}
          <section className="resume-section">
            <h2 className="section-title">
              <Layers size={16} className="title-icon no-print" /> Professional Experience
            </h2>
            <div className="experience-timeline">
              {experiences.map((exp) => (
                <div key={exp.id} className="resume-exp-entry">
                  <div className="exp-entry-header">
                    <div className="company-role-wrap">
                      <h3 className="exp-role">{exp.role}</h3>
                      <span className="exp-company">{exp.company}</span>
                    </div>
                    <div className="exp-meta-wrap">
                      <span className="exp-period">{exp.period}</span>
                      <span className="exp-location">{exp.location}</span>
                    </div>
                  </div>

                  <p className="exp-desc">{exp.description}</p>

                  <ul className="exp-highlights-list">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>

                  <div className="exp-tech-chips">
                    <strong>Tech Stack:</strong>{' '}
                    {exp.technologies.join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Technical Skills */}
          <section className="resume-section">
            <h2 className="section-title">
              <Code size={16} className="title-icon no-print" /> Technical Skills
            </h2>
            <div className="skills-resume-matrix">
              <div className="skill-cat-row">
                <span className="skill-cat-name">Backend Engineering:</span>
                <span className="skill-cat-items">
                  Java (11/17/21), Spring Boot, Spring Security, Spring Data JPA, Hibernate, REST APIs, Microservices, Maven
                </span>
              </div>
              <div className="skill-cat-row">
                <span className="skill-cat-name">Frontend Development:</span>
                <span className="skill-cat-items">
                  React, JavaScript (ES6+), HTML5, CSS3, Responsive Design, State Management
                </span>
              </div>
              <div className="skill-cat-row">
                <span className="skill-cat-name">Databases:</span>
                <span className="skill-cat-items">
                  PostgreSQL, MySQL, Schema Design, Relational Query Optimization, Indexing
                </span>
              </div>
              <div className="skill-cat-row">
                <span className="skill-cat-name">Tools &amp; DevOps:</span>
                <span className="skill-cat-items">
                  Git, GitHub, Docker, Postman, IntelliJ IDEA, Spring Tool Suite, VS Code, DBeaver, Vercel
                </span>
              </div>
            </div>
          </section>

          {/* Section: Featured Projects */}
          <section className="resume-section">
            <h2 className="section-title">
              <CheckCircle2 size={16} className="title-icon no-print" /> Enterprise &amp; Featured Projects
            </h2>
            <div className="projects-resume-list">
              {projects.map((proj) => (
                <div key={proj.id} className="resume-project-item">
                  <div className="proj-item-header">
                    <h3 className="proj-name">
                      {proj.title} {proj.isGovernment && <span className="govt-badge">(Kerala Govt Enterprise)</span>}
                    </h3>
                    <span className="proj-tech">{proj.technologies.slice(0, 5).join(' • ')}</span>
                  </div>
                  <p className="proj-desc">{proj.shortDescription}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Education */}
          <section className="resume-section">
            <h2 className="section-title">
              <GraduationCap size={16} className="title-icon no-print" /> Education &amp; Academics
            </h2>
            <div className="education-resume-list">
              {education.map((edu, idx) => (
                <div key={idx} className="resume-edu-item">
                  <div className="edu-item-header">
                    <h3 className="edu-degree">{edu.degree}</h3>
                    <span className="edu-period">{edu.period}</span>
                  </div>
                  <div className="edu-institution">
                    {edu.institution} — {edu.location}
                  </div>
                  <div className="edu-focus">{edu.focus}</div>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
