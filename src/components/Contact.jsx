import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

// ── Your real contact details ──────────────────────────────
const CONTACT_INFO = [
  {
    icon: '📧',
    label: 'Email',
    value: 'goodboyteja07@gmail.com',
    href: 'mailto:goodboyteja07@gmail.com',
    color: 'cyan',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/teja-goodboy',
    href: 'https://www.linkedin.com/in/teja-goodboy-b55243353/',
    color: 'blue',
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/TheKingTeja21',
    href: 'https://github.com/TheKingTeja21',
    color: 'purple',
  },
  {
    icon: '📱',
    label: 'WhatsApp / Call',
    value: '+91 99854 70971',
    href: 'https://wa.me/919985470971',
    color: 'green',
  },
];

// ── EmailJS IDs — fill these after creating your free account ──
// 1. Sign up at https://www.emailjs.com/
// 2. Add Gmail as a service  → copy Service ID below
// 3. Create an Email Template → copy Template ID below
// 4. Get your Public Key      → copy below
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // e.g. 'template_xyz456'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // e.g. 'A1B2C3D4E5F6G7H8'

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    service: '',
    message: '',
  });
  const [status, setStatus] = useState(null); // 'sending' | 'sent' | 'error'

  const handleChange = e =>
    setFormData(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY,
      );
      setStatus('sent');
      setFormData({ from_name: '', from_email: '', service: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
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
          {/* ── Left: Info ── */}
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
                  target={info.href.startsWith('mailto') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className={`contact__link glass-card color-${info.color}`}
                  id={`contact-${info.label.toLowerCase().replace(/\s/g, '-')}`}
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

          {/* ── Right: Form ── */}
          <div className="contact__form-wrap">
            <div className="contact__form-card glass-card">
              <h3 className="contact__form-title">Send a Message</h3>
              <p className="contact__form-sub">
                Fill in the details — your message lands straight in my Gmail inbox!
              </p>

              {status === 'sent' ? (
                <div className="contact__success">
                  <span className="contact__success-icon">🚀</span>
                  <h4>Message Sent Successfully!</h4>
                  <p>Thanks for reaching out! I'll reply within 24 hours to <strong>{formData.from_email || 'your email'}</strong>.</p>
                  <button className="btn btn-outline" onClick={() => setStatus(null)}>
                    Send Another
                  </button>
                </div>
              ) : (
                <form
                  ref={formRef}
                  className="contact__form"
                  onSubmit={handleSubmit}
                  id="contact-form"
                >
                  <div className="contact__form-row">
                    <div className="contact__field">
                      <label htmlFor="from_name">Your Name *</label>
                      <input
                        type="text"
                        id="from_name"
                        name="from_name"
                        placeholder="John Doe"
                        value={formData.from_name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="contact__field">
                      <label htmlFor="from_email">Email Address *</label>
                      <input
                        type="email"
                        id="from_email"
                        name="from_email"
                        placeholder="john@example.com"
                        value={formData.from_email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="contact__field">
                    <label htmlFor="service">Service Needed</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                    >
                      <option value="">Select a service...</option>
                      <option value="Website Development">Website Development</option>
                      <option value="Web Security / VAPT">Web Security / VAPT</option>
                      <option value="Bug Fixing & Optimization">Bug Fixing &amp; Optimization</option>
                      <option value="Custom Web App">Custom Web App</option>
                      <option value="App Development">App Development</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="Mobile Repair">Mobile Repair</option>
                      <option value="Other / Discuss">Other / Discuss</option>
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

                  {status === 'error' && (
                    <div className="contact__error">
                      ⚠️ Something went wrong. Please email me directly at{' '}
                      <a href="mailto:goodboyteja07@gmail.com">goodboyteja07@gmail.com</a>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary contact__submit"
                    disabled={status === 'sending'}
                    id="contact-submit-btn"
                  >
                    {status === 'sending' ? (
                      <><span className="contact__spinner" /> Sending to Gmail...</>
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
