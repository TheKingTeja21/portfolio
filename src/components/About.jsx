import React, { useEffect, useRef } from 'react';
import './About.css';

const skills = [
  { label: 'Python', level: 90 },
  { label: 'JavaScript / React', level: 88 },
  { label: 'Node.js', level: 82 },
  { label: 'Cybersecurity (VAPT)', level: 85 },
  { label: 'UI/UX Design', level: 78 },
  { label: 'Mobile Repair', level: 80 },
];

const highlights = [
  { icon: '💻', title: 'Web Development', desc: 'React, Node.js, Express, REST APIs' },
  { icon: '🔐', title: 'Cybersecurity', desc: 'VAPT, Kali Linux, Penetration Testing' },
  { icon: '📱', title: 'App & Mobile', desc: 'Mobile apps & hardware repair expertise' },
  { icon: '🎨', title: 'UI/UX Design', desc: 'Figma, modern interfaces, user experience' },
];

const About = () => {
  const barsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
          }
        });
      },
      { threshold: 0.3 }
    );

    barsRef.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section about">
      <div className="bg-grid" />
      <div className="container">
        <div className="section-header">
          <span className="section-tag">// WHO I AM</span>
          <h2 className="section-title">About Me</h2>
          <div className="divider" />
        </div>

        <div className="about__grid">
          {/* Left: Profile */}
          <div className="about__profile">
            <div className="about__avatar-wrapper">
              <div className="about__avatar-ring" />
              <div className="about__avatar">
                <span className="about__avatar-initials">SH</span>
              </div>
              <div className="about__avatar-badge">
                <span>🔐</span> Ethical Hacker
              </div>
            </div>

            <div className="about__intro glass-card">
              <p className="about__intro-text">
                Hi! I'm <span className="neon-text">Sai Hanumateja Chikatipalli</span> — a multi-skilled technologist
                passionate about building <strong>secure, modern digital solutions</strong>. From crafting beautiful
                web apps to hunting vulnerabilities through ethical hacking, I bring a{' '}
                <strong>full-spectrum tech skillset</strong> to every project.
              </p>
              <p className="about__intro-text" style={{ marginTop: '12px' }}>
                With <strong>real-world internship experience</strong> and hands-on expertise in web security,
                mobile ecosystems, and UI/UX — I deliver projects that don't just look great,
                but are also <span className="neon-text">bulletproof</span>.
              </p>

              <div className="about__tags">
                {['Open to Work', 'Remote Ready', 'Fast Delivery', 'Client-First'].map(tag => (
                  <span key={tag} className="tech-tag">✓ {tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="about__details">
            {/* Highlight cards */}
            <div className="about__highlights">
              {highlights.map((h, i) => (
                <div key={h.title} className="about__highlight glass-card" style={{ animationDelay: `${i * 0.1}s` }}>
                  <span className="about__highlight-icon">{h.icon}</span>
                  <div>
                    <h3 className="about__highlight-title">{h.title}</h3>
                    <p className="about__highlight-desc">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Skill bars */}
            <div className="about__skills-section">
              <h3 className="about__subtitle">Core Proficiency</h3>
              <div className="about__skill-bars">
                {skills.map((skill, i) => (
                  <div
                    key={skill.label}
                    className="about__skill-bar"
                    ref={el => barsRef.current[i] = el}
                  >
                    <div className="about__skill-info">
                      <span className="about__skill-name">{skill.label}</span>
                      <span className="about__skill-pct">{skill.level}%</span>
                    </div>
                    <div className="about__bar-track">
                      <div
                        className="about__bar-fill"
                        style={{ '--target-width': `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
