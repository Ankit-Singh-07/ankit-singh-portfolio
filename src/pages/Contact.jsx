import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import SectionHeading from '../components/SectionHeading';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { social, person } from '../data/config';

/**
 * Contact channels driven from centralized config.js.
 */
function buildContactChannels() {
  return [
    {
      Icon: Mail,
      label: 'EMAIL',
      value: social.email,
      href: `mailto:${social.email}`,
      target: '_self',
      rel: undefined,
      ariaLabel: "Email Ankit Singh",
      color: 'text-brand-blue-light',
      bg: 'bg-brand-blue/10',
      border: 'border-brand-blue/20',
    },
    {
      Icon: GithubIcon,
      label: 'GITHUB',
      value: social.githubHandle ? `github.com/${social.githubHandle}` : 'github.com/Ankit-Singh-07',
      href: social.github,
      target: '_blank',
      rel: 'noopener noreferrer',
      ariaLabel: "Open Ankit Singh's GitHub",
      color: 'text-slate-300',
      bg: 'bg-white/5',
      border: 'border-white/10',
    },
    {
      Icon: LinkedinIcon,
      label: 'LINKEDIN',
      value: social.linkedinHandle ? `linkedin.com/in/${social.linkedinHandle}` : 'linkedin.com/in/ankit-singh-754237297',
      href: social.linkedin,
      target: '_blank',
      rel: 'noopener noreferrer',
      ariaLabel: "Open Ankit Singh's LinkedIn",
      color: 'text-brand-cyan',
      bg: 'bg-brand-cyan/10',
      border: 'border-brand-cyan/20',
    },
  ];
}

export default function Contact() {
  useScrollReveal();

  const formRef = useRef(null);
  const contactChannels = buildContactChannels();

  const [form, setForm] = useState({
    user_name: '',
    user_email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [errorMessage, setErrorMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!form.user_name.trim()) {
      newErrors.user_name = 'Name is required';
    }
    if (!form.user_email.trim()) {
      newErrors.user_email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.user_email.trim())) {
        newErrors.user_email = 'Please enter a valid email address';
      }
    }
    if (!form.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    if (!form.message.trim()) {
      newErrors.message = 'Message is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status) {
      setStatus(null);
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setErrorMessage('');

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    const missingVars = [];
    if (!serviceId) missingVars.push('VITE_EMAILJS_SERVICE_ID');
    if (!templateId) missingVars.push('VITE_EMAILJS_TEMPLATE_ID');
    if (!publicKey) missingVars.push('VITE_EMAILJS_PUBLIC_KEY');

    if (missingVars.length > 0) {
      if (import.meta.env.DEV) {
        console.warn(
          `[EmailJS Diagnostics] Missing environment variable(s): ${missingVars.join(', ')}. Please configure them in your .env file and restart Vite.`
        );
      }
      setErrorMessage(
        'Contact form is not configured yet. Please configure the EmailJS environment variables (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY).'
      );
      setStatus('error');
      setSubmitting(false);
      return;
    }

    try {
      const templateParams = {
        name: form.user_name.trim(),
        user_name: form.user_name.trim(),
        from_name: form.user_name.trim(),
        email: form.user_email.trim(),
        user_email: form.user_email.trim(),
        from_email: form.user_email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        reply_to: form.user_email.trim(),
        to_email: 'ankitsingh751899@gmail.com',
        source: 'Ankit Singh Portfolio Contact Form',
        date: new Date().toLocaleString(),
      };

      const result = await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        {
          publicKey: publicKey,
        }
      );

      if (import.meta.env.DEV) {
        console.log('[EmailJS Success]', result);
      }

      setStatus('success');
      setErrorMessage('');
      setForm({ user_name: '', user_email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error('[EmailJS Diagnostics] Send failed:', {
          status: err?.status,
          text: err?.text,
          message: err?.message,
          error: err,
        });
      }

      let userMsg = 'Unable to send the message right now. Please try again or email me directly.';

      const statusNum = Number(err?.status);
      const errText = (err?.text || err?.message || '').toLowerCase();

      if (
        statusNum === 400 ||
        statusNum === 401 ||
        statusNum === 403 ||
        statusNum === 404 ||
        errText.includes('invalid') ||
        errText.includes('not found') ||
        errText.includes('account') ||
        errText.includes('service') ||
        errText.includes('template') ||
        errText.includes('public key')
      ) {
        userMsg = 'Email service configuration is invalid.';
      } else if (
        statusNum === 0 ||
        errText.includes('network') ||
        errText.includes('failed to fetch') ||
        err?.name === 'TypeError'
      ) {
        userMsg = 'Network error. Please try again.';
      }

      setErrorMessage(userMsg);
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main id="main-content" aria-label="Contact page">
      <div className="page-hero section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Get In Touch"
          subtitle="Have a project idea, internship opportunity, or just want to say hello? I'd love to hear from you."
        />
      </div>

      <div className="section-container pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* ── Left: Contact channels ── */}
          <div className="flex flex-col gap-6">
            <h2 className="text-white font-semibold text-lg reveal">Reach me through</h2>

            <div className="flex flex-col gap-4">
              {contactChannels.map(({ Icon, label, value, href, target, rel, ariaLabel, color, bg, border }) => (
                <div
                  key={label}
                  className={`glass-card p-5 flex items-center gap-4 reveal border ${border} transition-all duration-300 hover:-translate-y-0.5`}
                >
                  <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={20} className={color} aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-400 text-xs uppercase tracking-widest font-medium mb-0.5">{label}</p>
                    <a
                      href={href}
                      target={target}
                      rel={rel}
                      className={`text-sm font-medium ${color} hover:underline truncate focus-visible:outline-brand-blue block`}
                      aria-label={ariaLabel}
                    >
                      {value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Availability */}
            <div className="glass-card p-5 flex items-start gap-3 reveal" style={{ transitionDelay: '300ms' }}>
              <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0 animate-pulse-slow" aria-hidden="true" />
              <div>
                <p className="text-white text-sm font-medium">Currently available</p>
                <p className="text-slate-500 text-xs mt-0.5">
                  {person.availability} as a {person.status}.
                </p>
              </div>
            </div>
          </div>

          {/* ── Right: Contact form ── */}
          <div className="glass-card p-7 reveal" style={{ transitionDelay: '100ms' }}>
            <h2 className="text-white font-semibold text-lg mb-6">Send a Message</h2>

            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-slate-400 text-xs font-medium uppercase tracking-widest"
                  >
                    Name <span aria-hidden="true" className="text-brand-blue">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="user_name"
                    type="text"
                    value={form.user_name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.user_name)}
                    aria-describedby={errors.user_name ? 'name-error' : undefined}
                    className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-slate-600 text-sm focus:outline-none transition-colors ${
                      errors.user_name
                        ? 'border-red-500/60 focus:border-red-500'
                        : 'border-white/10 focus:border-brand-blue/50'
                    }`}
                  />
                  {errors.user_name && (
                    <span id="name-error" className="text-red-400 text-xs mt-0.5">
                      {errors.user_name}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-slate-400 text-xs font-medium uppercase tracking-widest"
                  >
                    Email <span aria-hidden="true" className="text-brand-blue">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="user_email"
                    type="email"
                    value={form.user_email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    placeholder="your@email.com"
                    aria-invalid={Boolean(errors.user_email)}
                    aria-describedby={errors.user_email ? 'email-error' : undefined}
                    className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-slate-600 text-sm focus:outline-none transition-colors ${
                      errors.user_email
                        ? 'border-red-500/60 focus:border-red-500'
                        : 'border-white/10 focus:border-brand-blue/50'
                    }`}
                  />
                  {errors.user_email && (
                    <span id="email-error" className="text-red-400 text-xs mt-0.5">
                      {errors.user_email}
                    </span>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-subject"
                  className="text-slate-400 text-xs font-medium uppercase tracking-widest"
                >
                  Subject <span aria-hidden="true" className="text-brand-blue">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="What is this about?"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-slate-600 text-sm focus:outline-none transition-colors ${
                    errors.subject
                      ? 'border-red-500/60 focus:border-red-500'
                      : 'border-white/10 focus:border-brand-blue/50'
                  }`}
                />
                {errors.subject && (
                  <span id="subject-error" className="text-red-400 text-xs mt-0.5">
                    {errors.subject}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-slate-400 text-xs font-medium uppercase tracking-widest"
                >
                  Message <span aria-hidden="true" className="text-brand-blue">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                  placeholder="Your message..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-slate-600 text-sm focus:outline-none transition-colors resize-none ${
                    errors.message
                      ? 'border-red-500/60 focus:border-red-500'
                      : 'border-white/10 focus:border-brand-blue/50'
                  }`}
                />
                {errors.message && (
                  <span id="message-error" className="text-red-400 text-xs mt-0.5">
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                aria-label={submitting ? 'Sending message...' : 'Send Message'}
              >
                {submitting ? (
                  <>
                    <span
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
                      aria-hidden="true"
                    />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {/* Feedback */}
              {status === 'success' && (
                <div
                  role="alert"
                  className="flex items-center gap-2 text-emerald-400 text-sm bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3"
                >
                  <CheckCircle size={16} className="flex-shrink-0" aria-hidden="true" />
                  <span>Message sent successfully! I&apos;ll get back to you soon.</span>
                </div>
              )}
              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3"
                >
                  <AlertCircle size={16} className="flex-shrink-0" aria-hidden="true" />
                  <span>{errorMessage || 'Unable to send the message right now. Please try again or email me directly.'}</span>
                </div>
              )}
            </form>
          </div>

        </div>
      </div>
    </main>
  );
}
