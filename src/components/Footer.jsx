import React from 'react';
import './Footer.css';

const Footer = () => {
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="logo__bracket">&lt;</span>
              <span className="logo__name">SAI</span>
              <span className="logo__dot">.</span>
              <span className="logo__dev">DEV</span>
              <span className="logo__bracket">/&gt;</span>
            </div>
            <p className="footer__tagline">
              Building secure, scalable, and stunning digital experiences.<br />
              From code to security — I've got you covered.
            </p>
            <div className="footer__socials">
              {[
                { label: 'GH', href: 'https://github.com/saihanumateja', title: 'GitHub' },
                { label: 'LI', href: 'https://linkedin.com/in/sai-hanumateja', title: 'LinkedIn' },
                { label: 'EM', href: 'mailto:saihanu.chikatipalli@gmail.com', title: 'Email' },
                { label: 'WA', href: 'https://wa.me/919876543210', title: 'WhatsApp' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="footer__social" title={s.title}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer__links-group">
            <h4>Navigation</h4>
            <ul>
              {['home', 'about', 'services', 'projects', 'skills', 'testimonials', 'contact'].map(id => (
                <li key={id}>
                  <button onClick={() => scrollTo(id)}>{id.charAt(0).toUpperCase() + id.slice(1)}</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__links-group">
            <h4>Services</h4>
            <ul>
              {['Website Development', 'Web Security / VAPT', 'Bug Fixing', 'Custom Web Apps', 'UI/UX Design', 'Mobile Repair'].map(s => (
                <li key={s}><button onClick={() => scrollTo('services')}>{s}</button></li>
              ))}
            </ul>
          </div>

          <div className="footer__links-group">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:saihanu.chikatipalli@gmail.com">📧 Email Me</a></li>
              <li><a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">💼 LinkedIn</a></li>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer">🐙 GitHub</a></li>
              <li><span style={{ color: 'var(--neon-green)', fontSize: '0.82rem' }}>🟢 Open to Work</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Sai Hanumateja Chikatipalli. All rights reserved.
          </p>
          <p className="footer__made">
            Crafted with <span style={{ color: '#FF0099' }}>♥</span> using React + Vite
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
