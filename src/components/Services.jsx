import React, { useState } from 'react';
import './Services.css';

const services = [
  {
    id: 'web-dev',
    icon: '🌐',
    title: 'Website Development',
    tagline: 'Modern · Responsive · Fast',
    desc: 'Full-stack web development with React, Node.js & Express. I build pixel-perfect, SEO-optimized websites that convert visitors into clients.',
    features: ['Responsive Design', 'SEO Optimization', 'Performance Tuning', 'CMS Integration'],
    price: 'From ₹3,000',
    color: 'cyan',
    popular: false,
  },
  {
    id: 'security',
    icon: '🔐',
    title: 'Web Security Testing',
    tagline: 'VAPT · Penetration Testing · Reports',
    desc: 'Comprehensive vulnerability assessment and penetration testing (VAPT) for your web apps. I find what attackers exploit — before they do.',
    features: ['OWASP Top 10 Testing', 'SQL Injection & XSS', 'Detailed Security Report', 'Fix Recommendations'],
    price: 'From ₹5,000',
    color: 'purple',
    popular: true,
  },
  {
    id: 'bugfix',
    icon: '⚡',
    title: 'Bug Fixing & Optimization',
    tagline: 'Fast · Reliable · Affordable',
    desc: 'Lightning-fast bug resolution and performance upgrades. I diagnose and fix issues that slow down your site or break functionality.',
    features: ['Code Review', 'Performance Audit', 'Speed Optimization', 'Error Resolution'],
    price: 'From ₹1,500',
    color: 'green',
    popular: false,
  },
  {
    id: 'custom-app',
    icon: '🚀',
    title: 'Custom Web Apps',
    tagline: 'Scalable · Secure · SaaS-ready',
    desc: 'End-to-end custom web application development. From dashboards and admin panels to full SaaS platforms — built to scale.',
    features: ['Auth & User Roles', 'REST / GraphQL APIs', 'Database Design', 'Cloud Deployment'],
    price: 'From ₹8,000',
    color: 'blue',
    popular: false,
  },
  {
    id: 'app-dev',
    icon: '📲',
    title: 'App Development',
    tagline: 'Android · iOS · Cross-Platform',
    desc: 'Cross-platform mobile app development using React Native & Flutter. I build smooth, native-feel apps for both Android and iOS with clean UI and secure backends.',
    features: ['React Native / Flutter', 'Android & iOS Support', 'Push Notifications', 'API Integration'],
    price: 'From ₹6,000',
    color: 'orange',
    popular: false,
  },
  {
    id: 'uiux',
    icon: '🎨',
    title: 'UI/UX Design',
    tagline: 'Figma · Prototyping · Stunning Visuals',
    desc: 'Design-first approach to crafting stunning interfaces. I create Figma prototypes with modern design principles that wow users.',
    features: ['Figma Prototypes', 'User Flow Mapping', 'Component Libraries', 'Design Handoff'],
    price: 'From ₹2,000',
    color: 'pink',
    popular: false,
  },
  {
    id: 'mobile-repair',
    icon: '📱',
    title: 'Mobile Repair & Support',
    tagline: 'Hardware · Software · Recovery',
    desc: 'Professional mobile phone repair and technical support. Screen replacements, data recovery, software issues, and hardware diagnostics.',
    features: ['Screen Replacement', 'Data Recovery', 'Software Flashing', 'Hardware Diagnosis'],
    price: 'From ₹500',
    color: 'teal',
    popular: false,
  },
];

const Services = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="services" className="section services">
      <div className="bg-grid" />
      <div className="glow-orb" style={{ width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(189,0,255,0.08), transparent 70%)', top: '10%', right: '-100px' }} />

      <div className="container">
        <div className="section-header">
          <span className="section-tag">// WHAT I DO</span>
          <h2 className="section-title">Services I Offer</h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            From secure code to beautiful interfaces — I cover the full spectrum of digital needs.
          </p>
        </div>

        <div className="services__grid">
          {services.map((svc) => (
            <div
              key={svc.id}
              id={`service-${svc.id}`}
              className={`services__card glass-card color-${svc.color} ${hovered === svc.id ? 'hovered' : ''} ${svc.popular ? 'popular' : ''}`}
              onMouseEnter={() => setHovered(svc.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {svc.popular && (
                <div className="services__popular-badge">⭐ Most Popular</div>
              )}

              <div className="services__icon">{svc.icon}</div>
              <h3 className="services__title">{svc.title}</h3>
              <p className="services__tagline">{svc.tagline}</p>
              <p className="services__desc">{svc.desc}</p>

              <ul className="services__features">
                {svc.features.map(f => (
                  <li key={f}>
                    <span className="services__check">✓</span> {f}
                  </li>
                ))}
              </ul>

              <div className="services__footer">
                <span className="services__price">{svc.price}</span>
                <a
                  href="#contact"
                  className="services__cta"
                  onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                >
                  Get Quote →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing note */}
        <p className="services__note">
          💡 All prices are starting points. Final pricing depends on project complexity.{' '}
          <a href="#contact" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
            Let's discuss your needs →
          </a>
        </p>
      </div>
    </section>
  );
};

export default Services;
