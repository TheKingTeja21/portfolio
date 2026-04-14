import React, { useEffect, useRef, useState } from 'react';
import './Hero.css';

const TYPING_TEXTS = [
  'Freelance Web Developer',
  'Cybersecurity Specialist',
  'Ethical Hacker',
  'App Developer',
  'UI/UX Designer',
  'Mobile Repair Expert',
];

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const canvasRef = useRef(null);

  // Typing effect
  useEffect(() => {
    const current = TYPING_TEXTS[textIndex];
    let timeout;

    if (!deleting) {
      if (charIndex < current.length) {
        timeout = setTimeout(() => {
          setDisplayText(current.slice(0, charIndex + 1));
          setCharIndex(c => c + 1);
        }, 80);
      } else {
        timeout = setTimeout(() => setDeleting(true), 1800);
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setDisplayText(current.slice(0, charIndex - 1));
          setCharIndex(c => c - 1);
        }, 40);
      } else {
        setDeleting(false);
        setTextIndex(i => (i + 1) % TYPING_TEXTS.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, textIndex]);

  // Matrix rain canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const fontSize = 14;
    const cols = Math.floor(canvas.width / fontSize);
    const drops = Array(cols).fill(1);
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ';

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 11, 24, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(0, 255, 209, 0.12)';
      ctx.font = `${fontSize}px Fira Code`;

      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * fontSize, y * fontSize);
        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    };

    const interval = setInterval(draw, 60);
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => { clearInterval(interval); window.removeEventListener('resize', handleResize); };
  }, []);

  return (
    <section id="home" className="hero">
      <canvas ref={canvasRef} className="hero__matrix" />
      <div className="hero__bg-glow hero__bg-glow--cyan" />
      <div className="hero__bg-glow hero__bg-glow--purple" />
      <div className="bg-grid" />

      <div className="hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Available for Freelance
        </div>

        <p className="hero__greeting">
          <span className="hero__code">{'// '}</span>Hello World, I&apos;m
        </p>

        <h1 className="hero__name">
          Sai Hanumateja
          <span className="hero__name-line2"> Chikatipalli</span>
        </h1>

        <div className="hero__title-wrapper">
          <span className="hero__title-static">I&apos;m a </span>
          <span className="hero__typing">{displayText}</span>
          <span className="hero__cursor">|</span>
        </div>

        <p className="hero__subtitle">
          I build <span className="neon-text">secure</span>, <span className="neon-text">scalable</span>, and{' '}
          <span className="neon-text">modern</span> websites & applications.
          Specializing in web security, ethical hacking, and premium UI experiences.
        </p>

        <div className="hero__stats">
          {[
            { value: '15+', label: 'Projects' },
            { value: '5+', label: 'Services' },
            { value: '100%', label: 'Secure Code' },
            { value: '24/7', label: 'Support' },
          ].map(s => (
            <div key={s.label} className="hero__stat">
              <span className="hero__stat-value">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="hero__actions">
          <a href="#contact" className="btn btn-primary" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
            🚀 Hire Me
          </a>
          <a href="#projects" className="btn btn-outline" onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
            View Projects
          </a>
        </div>

        <div className="hero__social">
          <a href="https://github.com/TheKingTeja21" target="_blank" rel="noopener noreferrer" className="hero__social-link" aria-label="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
          </a>
          <a href="https://www.linkedin.com/in/teja-goodboy-b55243353/" target="_blank" rel="noopener noreferrer" className="hero__social-link" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </a>
          <a href="mailto:goodboyteja07@gmail.com" className="hero__social-link" aria-label="Email">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
          </a>
        </div>
      </div>

      {/* Floating tech bubbles */}
      <div className="hero__floating-tags">
        {['React', 'Node.js', 'Python', 'Kali Linux', 'Burp Suite', 'VAPT'].map((tag, i) => (
          <span key={tag} className="hero__float-tag" style={{ animationDelay: `${i * 0.5}s` }}>
            {tag}
          </span>
        ))}
      </div>

      <div className="hero__scroll-indicator">
        <span>Scroll Down</span>
        <div className="hero__scroll-arrow" />
      </div>
    </section>
  );
};

export default Hero;
