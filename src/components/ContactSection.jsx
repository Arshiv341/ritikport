import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Reveal } from './Reveal';
import { Magnetic } from './Magnetic';

const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({
  id = 'contact',
  kicker = 'Contact',
  heading = 'Get in touch',
  formName = 'contact-software',
  person,
  showPhone = false,
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [fieldError, setFieldError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  useEffect(() => {
    if (EMAILJS_PUBLIC_KEY) {
      emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard may be restricted
    }
  };

  const validateForm = () => {
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) return 'Please enter your full name.';
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      return 'Please enter a valid email address.';
    }
    if (!trimmedMessage) return 'Please enter your message.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const validationError = validateForm();
    if (validationError) {
      setFieldError(validationError);
      setStatus({ type: 'error', text: validationError });
      return;
    }

    if (!EMAILJS_PUBLIC_KEY || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
      setStatus({
        type: 'error',
        text: 'Unable to send your message. Please try again or contact me directly via email.',
      });
      return;
    }

    setFieldError('');
    setIsSending(true);
    setStatus({ type: 'loading', text: 'Sending your message...' });

    const templateParams = {
      from_name: form.name.trim(),
      from_email: form.email.trim(),
      message: form.message.trim(),
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus({
        type: 'success',
        text: "Message sent successfully! Thank you for reaching out. I'll get back to you soon.",
      });
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        text: 'Unable to send your message. Please try again or contact me directly via email.',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id={id} className="editorial-section">
      <Reveal className="editorial-grid">
        <div className="col-main">
          <p className="editorial-kicker">{kicker}</p>
          <h2 className="editorial-h2">{heading}</h2>
          <p>
            Email directly at <a href={`mailto:${person.email}`}>{person.email}</a>
            <button type="button" onClick={handleCopyEmail} className="copy-inline-btn">
              {copiedEmail ? 'Copied' : 'Copy email'}
            </button>
          </p>
          {showPhone && <p className="editorial-muted">Phone: {person.phone}</p>}

          <form
            name={formName}
            noValidate
            onSubmit={handleSubmit}
            className="editorial-form"
          >
            <div className="editorial-field">
              <label htmlFor={`${formName}-name`}>Full Name</label>
              <input
                id={`${formName}-name`}
                name="name"
                type="text"
                required
                disabled={isSending}
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              />
            </div>

            <div className="editorial-field">
              <label htmlFor={`${formName}-email`}>Email Address</label>
              <input
                id={`${formName}-email`}
                name="email"
                type="email"
                required
                disabled={isSending}
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              />
            </div>

            <div className="editorial-field">
              <label htmlFor={`${formName}-message`}>Message</label>
              <textarea
                id={`${formName}-message`}
                name="message"
                rows={4}
                required
                disabled={isSending}
                placeholder="Write your message..."
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              />
            </div>

            <Magnetic>
              <button
                type="submit"
                disabled={isSending}
                className="editorial-btn editorial-btn-primary"
                style={{ opacity: isSending ? 0.65 : 1, cursor: isSending ? 'wait' : 'pointer' }}
              >
                {isSending ? 'Sending...' : 'Send Message'}
              </button>
            </Magnetic>

            {(status.text || fieldError) && (
              <p
                role="status"
                aria-live="polite"
                className={`editorial-form-status ${
                  status.type === 'error'
                    ? 'badge-fail'
                    : status.type === 'success'
                    ? 'badge-ok'
                    : ''
                }`}
              >
                {status.text || fieldError}
              </p>
            )}
          </form>
        </div>

        <aside className="col-meta editorial-meta-block">
          <dl className="editorial-dl">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd>
                <a href={person.github} target="_blank" rel="noreferrer">
                  github.com/Arshiv341
                </a>
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a href={person.linkedin} target="_blank" rel="noreferrer">
                  linkedin.com/in/ritik-tiwari-it
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </Reveal>
    </section>
  );
}
