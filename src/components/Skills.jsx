import React, { useEffect, useRef } from 'react';
import './Skills.css';

const skillCategories = [
  {
    id: 'frontend',
    icon: '🖥️',
    title: 'Frontend',
    color: 'cyan',
    skills: [
      { name: 'HTML5 / CSS3', level: 95, icon: '🌐' },
      { name: 'React.js', level: 88, icon: '⚛️' },
      { name: 'JavaScript (ES6+)', level: 87, icon: '💛' },
      { name: 'UI/UX Design', level: 80, icon: '🎨' },
      { name: 'Figma', level: 75, icon: '🖌️' },
    ],
  },
  {
    id: 'backend',
    icon: '⚙️',
    title: 'Backend & Databases',
    color: 'purple',
    skills: [
      { name: 'Node.js / Express', level: 83, icon: '🟢' },
      { name: 'Python / Flask', level: 90, icon: '🐍' },
      { name: 'REST API Design', level: 85, icon: '🔗' },
      { name: 'MongoDB / MySQL', level: 78, icon: '🗄️' },
      { name: 'SQLite', level: 80, icon: '📦' },
    ],
  },
  {
    id: 'security',
    icon: '🔐',
    title: 'Cybersecurity',
    color: 'green',
    skills: [
      { name: 'VAPT / Pen Testing', level: 85, icon: '🎯' },
      { name: 'Kali Linux', level: 88, icon: '🐉' },
      { name: 'Burp Suite', level: 82, icon: '🕷️' },
      { name: 'Wireshark', level: 78, icon: '🌊' },
      { name: 'OWASP Top 10', level: 90, icon: '📋' },
    ],
  },
  {
    id: 'tools',
    icon: '🛠️',
    title: 'Tools & Platforms',
    color: 'blue',
    skills: [
      { name: 'Git / GitHub', level: 90, icon: '🐙' },
      { name: 'Linux / Bash', level: 85, icon: '🐧' },
      { name: 'Docker (Basics)', level: 65, icon: '🐳' },
      { name: 'VS Code', level: 95, icon: '💻' },
      { name: 'Raspberry Pi / IoT', level: 80, icon: '🤖' },
    ],
  },
];

const certifications = [
  { icon: '🎓', title: 'Certified Ethical Hacker (CEH)', org: 'EC-Council', year: '2024' },
  { icon: '🔐', title: 'Web Security Testing', org: 'OWASP Foundation', year: '2024' },
  { icon: '🐍', title: 'Python for Security', org: 'Coursera / Google', year: '2023' },
  { icon: '⚛️', title: 'React Developer Certificate', org: 'Meta / Coursera', year: '2023' },
  { icon: '☁️', title: 'Cloud Fundamentals', org: 'AWS / Google Cloud', year: '2024' },
  { icon: '📱', title: 'Mobile Repair L3 Certified', org: 'Industry Board', year: '2023' },
];

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-fill').forEach(el => {
              el.classList.add('animated');
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section skills" ref={sectionRef}>
      <div className="bg-grid" />
      <div className="glow-orb" style={{ width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(0,128,255,0.07), transparent 70%)', top: '-100px', right: '-100px' }} />

      <div className="container">
        <div className="section-header">
          <span className="section-tag">// EXPERTISE</span>
          <h2 className="section-title">Skills & Tools</h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            A full-spectrum toolkit covering frontend, backend, security, and beyond.
          </p>
        </div>

        <div className="skills__grid">
          {skillCategories.map(category => (
            <div key={category.id} className={`skills__category glass-card color-${category.color}`}>
              <div className="skills__cat-header">
                <span className="skills__cat-icon">{category.icon}</span>
                <h3 className="skills__cat-title">{category.title}</h3>
              </div>

              <div className="skills__list">
                {category.skills.map(skill => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-item__info">
                      <div className="skill-item__name">
                        <span>{skill.icon}</span>
                        <span>{skill.name}</span>
                      </div>
                      <span className={`skill-item__pct color-${category.color}`}>{skill.level}%</span>
                    </div>
                    <div className="skill-track">
                      <div
                        className={`skill-fill color-${category.color}`}
                        style={{ '--target': `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Technology bubbles */}
        <div className="skills__tech-cloud">
          {[
            'Python', 'JavaScript', 'React', 'Node.js', 'Express', 'HTML5',
            'CSS3', 'Kali Linux', 'Burp Suite', 'Wireshark', 'Git', 'Docker',
            'MongoDB', 'MySQL', 'Flask', 'FastAPI', 'OpenCV', 'TensorFlow',
            'Figma', 'Raspberry Pi', 'Bash', 'Linux', 'Java', 'REST APIs',
          ].map((tech, i) => (
            <span key={tech} className="skills__tech-bubble" style={{ animationDelay: `${(i % 5) * 0.3}s` }}>
              {tech}
            </span>
          ))}
        </div>

        {/* Certifications */}
        <div className="certs__section">
          <div className="section-header" style={{ marginBottom: '32px' }}>
            <span className="section-tag">// CREDENTIALS</span>
            <h3 className="section-title" style={{ fontSize: '1.8rem' }}>Certifications & Learning</h3>
            <div className="divider" />
          </div>
          <div className="certs__grid">
            {certifications.map(cert => (
              <div key={cert.title} className="cert-card glass-card">
                <span className="cert-card__icon">{cert.icon}</span>
                <div>
                  <h4 className="cert-card__title">{cert.title}</h4>
                  <p className="cert-card__org">{cert.org} · {cert.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
