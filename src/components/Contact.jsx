import React, { useState } from 'react';
import './Contact.css';

const CONTACT_INFO = [
  {
    icon: '📧',
    label: 'Email',
    value: 'saihanu.chikatipalli@gmail.com',
    href: 'mailto:saihanu.chikatipalli@gmail.com',
    color: 'cyan',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/sai-hanumateja',
    href: 'https://linkedin.com/in/sai-hanumateja',
    color: 'blue',
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/saihanumateja',
    href: 'https://github.com/saihanumateja',
    color: 'purple',
  },
  {
    icon: '📱',
    label: 'WhatsApp',
    value: '+91 98765 43210',
    href: 'https://wa.me/919876543210',
    color: 'green',
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', service: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending' | 'sent' | 'error'

  const handleChange = e => setFormData(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate async submission
    await new Promise(res => setTimeout(res, 1500));
    setStatus('sent');
    setFormData({ name: '', email: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="section contact">
      <div className="bg-grid" />
      <div className="glow-orb" style={{ width: '700px', height: '700px', background: 'radial-gradient(circle, rgba(0,255,209,0.07), transparent 70%)', bottom: '-200px', left: '50%', transform: 'translateX(-50%)' }} />

      <div className="container">
        <div className="section-header">
          <span className="section-tag">// LET'S CONNECT</span>
          <h2 className="section-title">Let's Work Together</h2>
          <div className="divider" />
          <p className="section-subtitle" style={{ marginTop: '16px' }}>
            Ready to build something amazing? I'm just one message away. Let's discuss your project!
          </p>
        </div>

        <div className="contact__grid">
          {/* Left: Info */}
          <div className="contact__info">
            <div className="contact__intro glass-card">
              <h3 className="contact__intro-title">Why Hire Me?</h3>
              {[
                '✅ Fast delivery & transparent communication',
                '🔐 Security-first approach to every project',
                '💡 Creative solutions for complex problems',
                '📞 24/7 support during active projects',
                '💰 Competitive pricing for premium quality',
                '🤝 Long-term partnership mindset',
              ].map(point => (
                <p key={point} className="contact__why-point">{point}</p>
              ))}
            </div>

            <div className="contact__links">
              {CONTACT_INFO.map(info => (
                <a
                  key={info.label}
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`contact__link glass-card color-${info.color}`}
                  id={`contact-${info.label.toLowerCase()}`}
                >
                  <span className="contact__link-icon">{info.icon}</span>
                  <div>
                    <div className="contact__link-label">{info.label}</div>
                    <div className="contact__link-value">{info.value}</div>
                  </div>
                  <span className="contact__link-arrow">→</span>
                </a>
              ))}
            </div>

            {/* Availability badge */}
            <div className="contact__availability">
              <div className="contact__avail-dot" />
              <div>
                <div className="contact__avail-status">Currently Available</div>
                <div className="contact__avail-sub">Accepting new projects — Response within 24 hrs</div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="contact__form-wrap">
            <div className="contact__form-card glass-card">
              <h3 className="contact__form-title">Send a Message</h3>
              <p className="contact__form-sub">Fill in the details and I'll get back to you ASAP.</p>

              {status === 'sent' ? (
                <div className="contact__success">
                  <span className="contact__success-icon">🚀</span>
                  <h4>Message Sent Successfully!</h4>
                  <p>Thanks for reaching out, I'll reply within 24 hours.</p>
                  <button className="btn btn-outline" onClick={() => setStatus(null)}>
                    Send Another
                  </button>
                </div>
              ) : (
                <form className="contact__form" onSubmit={handleSubmit} id="contact-form">
                  <div className="contact__form-row">
                    <div className="contact__field">
                      <label htmlFor="name">Your Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="contact__field">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="contact__field">
                    <label htmlFor="service">Service Needed</label>
                    <select id="service" name="service" value={formData.service} onChange={handleChange}>
                      <option value="">Select a service...</option>
                      <option value="web-dev">Website Development</option>
                      <option value="security">Web Security / VAPT</option>
                      <option value="bugfix">Bug Fixing & Optimization</option>
                      <option value="custom-app">Custom Web App</option>
                      <option value="uiux">UI/UX Design</option>
                      <option value="mobile">Mobile Repair</option>
                      <option value="other">Other / Discuss</option>
                    </select>
                  </div>

                  <div className="contact__field">
                    <label htmlFor="message">Project Details *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      placeholder="Tell me about your project, budget, and timeline..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary contact__submit"
                    disabled={status === 'sending'}
                    id="contact-submit-btn"
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="contact__spinner" /> Sending...
                      </>
                    ) : (
                      '🚀 Send Message'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
