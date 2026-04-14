import React, { useState } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Rahul Sharma',
    role: 'Startup Founder',
    company: 'TechNova Pvt. Ltd.',
    avatar: 'RS',
    stars: 5,
    color: 'cyan',
    text: 'Sai built our entire company website and dashboard from scratch. The design was stunning and the code was clean. He delivered ahead of schedule and the cybersecurity audit he ran found vulnerabilities we never knew existed. Highly recommend!',
    tags: ['Web Dev', 'Security Audit'],
  },
  {
    id: 2,
    name: 'Priya Nair',
    role: 'E-Commerce Owner',
    company: 'StyleCart Online',
    avatar: 'PN',
    stars: 5,
    color: 'purple',
    text: 'My online store had major security issues and slow load times. Sai fixed everything within 48 hours, optimized performance by 300%, and now my customers have a seamless experience. His attention to detail is exceptional!',
    tags: ['Bug Fixing', 'Optimization'],
  },
  {
    id: 3,
    name: 'Alex Thompson',
    role: 'CTO',
    company: 'SecureVault Inc. (USA)',
    avatar: 'AT',
    stars: 5,
    color: 'green',
    text: 'We hired Sai for a VAPT audit of our web application before our product launch. His report was incredibly detailed — he found 12 critical vulnerabilities our internal team missed. Professional, knowledgeable, and trustworthy.',
    tags: ['VAPT', 'Security Testing'],
  },
  {
    id: 4,
    name: 'Meera Krishnan',
    role: 'Digital Marketing Agency',
    company: 'PixelPulse Studios',
    avatar: 'MK',
    stars: 5,
    color: 'blue',
    text: 'We needed a custom React dashboard for our clients in just 2 weeks. Sai delivered a beautifully designed, fully functional product on time. The UI was so good our clients thought we hired a design agency too!',
    tags: ['React', 'UI/UX'],
  },
  {
    id: 5,
    name: 'Vijay Kumar',
    role: 'Small Business Owner',
    company: 'Kumar Electronics',
    avatar: 'VK',
    stars: 5,
    color: 'pink',
    text: "Sai repaired 5 of our shop's iPhones in a single day and also built us a repair tracking system. He is extremely skilled with both hardware and software. Will definitely hire again for future projects!",
    tags: ['Mobile Repair', 'Custom App'],
  },
  {
    id: 6,
    name: 'Deepak Reddy',
    role: 'Cybersecurity Student',
    company: 'JNTU Hyderabad',
    avatar: 'DR',
    stars: 5,
    color: 'orange',
    text: 'Sai helped mentor me through VAPT concepts and guided me in building my first security tool. His depth of knowledge in Kali Linux and Burp Suite is remarkable for someone so young. A true professional!',
    tags: ['Mentorship', 'Cybersecurity'],
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="testimonials" className="section testimonials">
      <div className="bg-grid" />
      <div className="glow-orb" style={{ width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(255,0,153,0.06), transparent 70%)', top: '20%', right: '-200px' }} />

      <div className="container">
        <div className="section-header">
          <span className="section-tag">// CLIENT FEEDBACK</span>
          <h2 className="section-title">What Clients Say</h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            Real results, real clients, real impact. Here's what people say about working with me.
          </p>
        </div>

        {/* Satisfaction bar */}
        <div className="testi__satisfaction">
          {[
            { label: 'Client Satisfaction', value: '100%' },
            { label: 'Projects Delivered On Time', value: '98%' },
            { label: 'Repeat Clients', value: '80%' },
            { label: 'Average Rating', value: '5.0 ⭐' },
          ].map(s => (
            <div key={s.label} className="testi__satisfaction-item glass-card">
              <span className="testi__satisfaction-value">{s.value}</span>
              <span className="testi__satisfaction-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Featured Testimonial */}
        <div className="testi__featured">
          <div className={`testi__card testi__card--big glass-card color-${testimonials[active].color}`}>
            <div className="testi__quote-mark">"</div>
            <p className="testi__text">{testimonials[active].text}</p>
            <div className="testi__tags">
              {testimonials[active].tags.map(t => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>
            <div className="testi__author">
              <div className="testi__avatar">{testimonials[active].avatar}</div>
              <div>
                <div className="testi__name">{testimonials[active].name}</div>
                <div className="testi__role">{testimonials[active].role} @ {testimonials[active].company}</div>
              </div>
              <div className="testi__stars">
                {'★'.repeat(testimonials[active].stars)}
              </div>
            </div>
          </div>
        </div>

        {/* Selector cards */}
        <div className="testi__selector">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              className={`testi__dot-card ${i === active ? 'active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`View testimonial from ${t.name}`}
            >
              <div className="testi__dot-avatar">{t.avatar}</div>
              <div className="testi__dot-info">
                <span className="testi__dot-name">{t.name}</span>
                <span className="testi__dot-role">{t.role}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
