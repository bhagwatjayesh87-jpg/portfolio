import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiMapPin, FiCopy, FiCheck, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';
import { submitContact } from '../utils/api';

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      const res = await submitContact(form);
      setStatus({ type: 'success', msg: res.message });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', msg: err.message || 'Something went wrong.' });
    }
    setSending(false);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('bhagwatjayesh87@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="section-header">
        <motion.p className="section-label" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}>Contact</motion.p>
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}>
          Let's Connect
        </motion.h2>
        <div className="section-line" />
      </div>

      <div className="contact-grid">
        <motion.div className="contact-info" initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }}>
          <h3>Get in Touch</h3>
          <p>I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>

          <div className="contact-item glass-card">
            <div className="icon-box"><FiMail /></div>
            <div className="info">
              <div className="label">Email</div>
              <div className="value">bhagwatjayesh87@gmail.com</div>
            </div>
            <button className="copy-btn" onClick={copyEmail} aria-label="Copy email">
              {copied ? <FiCheck /> : <FiCopy />}
            </button>
          </div>

          <div className="contact-item glass-card">
            <div className="icon-box"><FiMapPin /></div>
            <div className="info">
              <div className="label">Location</div>
              <div className="value">Dhule, Maharashtra, India</div>
            </div>
          </div>

          <div className="social-links">
            <a href="https://github.com/bhagwatjayesh87-jpg" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub"><FiGithub /></a>
            <a href="https://www.linkedin.com/in/jayesh-bhagwat-23474232a/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href="mailto:bhagwatjayesh87@gmail.com" className="social-link" aria-label="Email"><FiMail /></a>
          </div>
        </motion.div>

        <motion.form className="contact-form" onSubmit={handleSubmit} initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }}>
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} required placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john@example.com" />
          </div>
          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" value={form.subject} onChange={handleChange} required placeholder="Project Discussion" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" value={form.message} onChange={handleChange} required placeholder="Tell me about your project..." />
          </div>
          {status && <div className={`form-status ${status.type}`}>{status.msg}</div>}
          <button type="submit" className="btn btn-primary" disabled={sending} style={{ justifyContent: 'center' }}>
            {sending ? 'Sending...' : <><FiSend /> Send Message</>}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
