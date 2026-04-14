import React, { useState } from 'react';
import './Projects.css';

const projects = [
  {
    id: 'ai-vuln',
    emoji: '🤖',
    title: 'AI Code Vulnerability Detector',
    category: 'AI · Security',
    desc: 'A machine learning-powered tool that scans source code for security vulnerabilities such as SQL injection, XSS, and insecure deserialization. Integrated with a modern React dashboard for real-time scanning results.',
    stack: ['Python', 'TensorFlow', 'Flask', 'React', 'NLP'],
    github: 'https://github.com',
    demo: '#',
    color: 'cyan',
    featured: true,
    achievements: ['95% detection accuracy', 'OWASP Top 10 coverage', 'Real-time scan results'],
  },
  {
    id: 'phishing',
    emoji: '🎣',
    title: 'Phishing URL Detection System',
    category: 'ML · Cybersecurity',
    desc: 'A deep learning model that classifies URLs as phishing or legitimate using NLP and feature extraction. Deployed as a Chrome extension and REST API with 97% accuracy on benchmark datasets.',
    stack: ['Python', 'Scikit-learn', 'FastAPI', 'Chrome Extension', 'JavaScript'],
    github: 'https://github.com',
    demo: '#',
    color: 'purple',
    featured: true,
    achievements: ['97% classification accuracy', 'Chrome Extension', 'Live API endpoint'],
  },
  {
    id: 'web-scanner',
    emoji: '🔍',
    title: 'Web Application Vulnerability Scanner',
    category: 'Security · Python',
    desc: 'An automated VAPT tool that crawls web applications and tests for OWASP Top 10 vulnerabilities. Generates professional PDF security reports with risk ratings and remediation steps.',
    stack: ['Python', 'Requests', 'BeautifulSoup', 'SQLite', 'ReportLab'],
    github: 'https://github.com',
    demo: '#',
    color: 'green',
    featured: false,
    achievements: ['Full OWASP coverage', 'PDF report generation', 'Multi-threaded scanning'],
  },
  {
    id: 'forensics',
    emoji: '🕵️',
    title: 'Digital Forensics Log Analyzer',
    category: 'Forensics · Security',
    desc: 'A forensic analysis platform for parsing and correlating system logs, network captures, and memory dumps. Features timeline reconstruction and anomaly detection using AI patterns.',
    stack: ['Python', 'Pandas', 'Wireshark API', 'React', 'D3.js'],
    github: 'https://github.com',
    demo: '#',
    color: 'blue',
    featured: false,
    achievements: ['Multi-format log parsing', 'AI anomaly detection', 'Interactive timeline'],
  },
  {
    id: 'portfolio',
    emoji: '🌐',
    title: 'Personal Portfolio Website',
    category: 'Frontend · React',
    desc: 'This very portfolio! Built with React + Vite featuring cyberpunk neon design, matrix rain animations, glassmorphism effects, and fully responsive layout. Production-ready and SEO optimized.',
    stack: ['React', 'Vite', 'CSS3', 'Framer Motion', 'JavaScript'],
    github: 'https://github.com',
    demo: '#',
    color: 'pink',
    featured: false,
    achievements: ['100 Lighthouse score', 'Fully responsive', 'Custom animations'],
  },
  {
    id: 'edgeguard',
    emoji: '📷',
    title: 'EdgeGuard – Face Recognition Security',
    category: 'IoT · Computer Vision',
    desc: 'A Raspberry Pi-based edge AI security system with real-time face recognition, mobile alerts, and live camera streaming. Features enrollment, live detection, and intruder logging.',
    stack: ['Python', 'OpenCV', 'Flask', 'React Native', 'Raspberry Pi'],
    github: 'https://github.com',
    demo: '#',
    color: 'orange',
    featured: false,
    achievements: ['Edge AI processing', 'Mobile app alerts', 'Real-time streaming'],
  },
];

const FILTERS = ['All', 'AI · Security', 'ML · Cybersecurity', 'Security · Python', 'Frontend · React', 'IoT · Computer Vision'];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="section projects">
      <div className="bg-grid" />
      <div className="glow-orb" style={{ width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(0,255,209,0.06), transparent 70%)', bottom: '-100px', left: '-150px' }} />

      <div className="container">
        <div className="section-header">
          <span className="section-tag">// MY WORK</span>
          <h2 className="section-title">Featured Projects</h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            Real-world projects spanning AI, cybersecurity, web dev & IoT.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="projects__filters">
          {['All', 'AI', 'Security', 'Frontend', 'IoT'].map(f => (
            <button
              key={f}
              className={`projects__filter-btn ${(f === 'All' ? filter === 'All' : filter.includes(f)) ? 'active' : ''}`}
              onClick={() => setFilter(f === 'All' ? 'All' : projects.find(p => p.category.includes(f))?.category || f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <div
              key={project.id}
              id={`project-${project.id}`}
              className={`projects__card glass-card color-${project.color} ${project.featured ? 'featured' : ''} ${expandedId === project.id ? 'expanded' : ''}`}
            >
              {project.featured && (
                <div className="projects__featured-tag">⭐ Featured</div>
              )}

              {/* Header */}
              <div className="projects__card-header">
                <span className="projects__emoji">{project.emoji}</span>
                <div>
                  <span className="projects__category">{project.category}</span>
                  <h3 className="projects__title">{project.title}</h3>
                </div>
              </div>

              {/* Description */}
              <p className="projects__desc">{project.desc}</p>

              {/* Achievements */}
              <div className="projects__achievements">
                {project.achievements.map(a => (
                  <span key={a} className="projects__achievement">
                    <span style={{ color: 'var(--neon-cyan)' }}>▸</span> {a}
                  </span>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="projects__stack">
                {project.stack.map(tech => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>

              {/* Actions */}
              <div className="projects__actions">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="projects__btn projects__btn--github">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  GitHub
                </a>
                <a href={project.demo} className="projects__btn projects__btn--demo">
                  🚀 Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Stats */}
        <div className="projects__github-stats">
          <div className="section-header" style={{ marginBottom: '32px' }}>
            <span className="section-tag">// GITHUB ACTIVITY</span>
            <h3 className="section-title" style={{ fontSize: '1.8rem' }}>GitHub Stats</h3>
            <div className="divider" />
          </div>
          <div className="github-stats__grid">
            {[
              { icon: '📁', label: 'Repositories', value: '20+' },
              { icon: '⭐', label: 'Stars Earned', value: '150+' },
              { icon: '🔀', label: 'Commits (2024)', value: '500+' },
              { icon: '🤝', label: 'Contributions', value: '300+' },
              { icon: '🌿', label: 'Branches', value: '40+' },
              { icon: '🐛', label: 'Issues Closed', value: '80+' },
            ].map(stat => (
              <div key={stat.label} className="github-stat glass-card">
                <span className="github-stat__icon">{stat.icon}</span>
                <span className="github-stat__value">{stat.value}</span>
                <span className="github-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="github-stats__streak">
            <div className="github-stats__streak-inner">
              <span className="github-stats__streak-label">🔥 Current Streak</span>
              <span className="github-stats__streak-days">30+ Days</span>
              <span className="github-stats__streak-sub">Consistent contributor</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
