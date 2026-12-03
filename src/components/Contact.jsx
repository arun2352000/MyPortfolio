import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import { submitContactMessage } from '../services/aalyApi';
import { defaultProfile } from '../data/defaultPortfolioData';

const Contact = ({ profile, addToast }) => {
  const contactInfo = {
    email: profile?.email || defaultProfile.email,
    phone: profile?.phone || defaultProfile.phone,
    name: profile?.fullName || defaultProfile.fullName,
    address: profile?.location || defaultProfile.location,
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setCopiedEmail(true);
    if (addToast) addToast('Email copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    if (!formData.name || !formData.email || !formData.message) {
      setIsSubmitting(false);
      setSubmitStatus('error');
      if (addToast) addToast('Please fill in your name, email, and message.');
      return;
    }

    try {
      await submitContactMessage(formData);
      setSubmitStatus('success');
      if (addToast) addToast('Message sent! It is saved in my inbox and emailed to me.');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setSubmitStatus('error');
      if (addToast) addToast(err.message || 'Could not send your message right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="bg-glow" style={{ bottom: '5%', right: '-10%' }} />

      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>
          Contact <span style={{ color: 'var(--accent-color)' }}>Me</span>
        </h2>
        <div style={{ width: '60px', height: '4px', backgroundColor: 'var(--accent-color)', margin: '0 auto', borderRadius: '2px' }} />
        <p style={{ marginTop: '16px', color: 'var(--text-secondary)' }}>
          Let's discuss AI full-stack engineering, agentic workflows, or new collaborations!
        </p>
      </div>

      <div className="grid-2">
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'left' }}>
          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '24px' }}>Direct Info</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-color)' }}>
                  <span style={{ fontSize: '1rem', fontWeight: 'bold' }}>AP</span>
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Name</div>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{contactInfo.name}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-color)' }}>
                    <Mail size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Email</div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', wordBreak: 'break-all' }}>{contactInfo.email}</div>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: copiedEmail ? '#10b981' : 'var(--text-secondary)', padding: '8px', display: 'flex' }}
                  title="Copy email"
                >
                  {copiedEmail ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-color)' }}>
                  <Phone size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Phone</div>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{contactInfo.phone}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-color)' }}>
                  <MapPin size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Location</div>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{contactInfo.address}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <form
            onSubmit={handleSubmit}
            className="glass-card"
            style={{ padding: '32px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>Send a Message</h3>

            <div>
              <label htmlFor="name" style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '6px', color: 'var(--text-primary)' }}>Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'rgba(0,0,0,0.05)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.95rem' }}
                className="form-input"
              />
            </div>

            <div>
              <label htmlFor="email" style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '6px', color: 'var(--text-primary)' }}>Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'rgba(0,0,0,0.05)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.95rem' }}
                className="form-input"
              />
            </div>

            <div>
              <label htmlFor="phone" style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '6px', color: 'var(--text-primary)' }}>Phone Number (Optional)</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'rgba(0,0,0,0.05)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.95rem' }}
                className="form-input"
              />
            </div>

            <div>
              <label htmlFor="message" style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '6px', color: 'var(--text-primary)' }}>Your Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                required
                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'rgba(0,0,0,0.05)', color: 'var(--text-primary)', outline: 'none', fontSize: '0.95rem', resize: 'vertical' }}
                className="form-input"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
              style={{ padding: '14px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
            >
              {isSubmitting ? (
                <span>Sending Message...</span>
              ) : submitStatus === 'success' ? (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Check size={18} /> Sent Successfully!</span>
              ) : (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Send size={16} /> Submit Message</span>
              )}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .form-input:focus {
          border-color: var(--accent-color) !important;
          box-shadow: 0 0 0 2px rgba(var(--accent-h), var(--accent-s), var(--accent-l), 0.2);
        }
      `}</style>
    </section>
  );
};

export default Contact;
