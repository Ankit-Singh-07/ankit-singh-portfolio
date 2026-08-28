import { Link } from 'react-router-dom';
import { Code2, Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { social, person } from '../data/config';

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Education', to: '/education' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Contact', to: '/contact' },
  { label: 'Resume', to: '/resume' },
];

function SocialLink({ href, label, isExternal = true, children }) {
  const base =
    'p-2 rounded-lg border border-white/10 text-slate-500 hover:text-white hover:border-white/25 transition-colors focus-visible:outline-brand-blue';

  if (!href) return null;

  return (
    <a
      href={href}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={base}
      aria-label={label}
      title={label}
    >
      {children}
    </a>
  );
}

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const year = new Date().getFullYear();
  const hasSocial = Boolean(social.github || social.linkedin || social.email);

  return (
    <footer className="relative border-t border-white/[0.06] bg-navy-950/80" role="contentinfo">
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-brand-blue/40 to-transparent"
        aria-hidden="true"
      />

      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div className="flex flex-col gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 w-fit focus-visible:outline-brand-blue"
              aria-label="Ankit Singh — Home"
            >
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-blue to-brand-cyan flex items-center justify-center">
                <Code2 size={18} className="text-white" aria-hidden="true" />
              </span>
              <span className="font-bold text-white text-base tracking-tight">
                {person.name}
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              {person.title} &amp; {person.subtitle}. Building modern web applications
              with React, Node.js, and MongoDB.
            </p>

            {hasSocial && (
              <div
                className="flex items-center gap-3 mt-1"
                aria-label="Social media links"
              >
                <SocialLink href={social.github} label="Open Ankit Singh's GitHub">
                  <GithubIcon size={16} aria-hidden="true" />
                </SocialLink>
                <SocialLink href={social.linkedin} label="Open Ankit Singh's LinkedIn">
                  <LinkedinIcon size={16} aria-hidden="true" />
                </SocialLink>
                <SocialLink
                  href={social.email ? `mailto:${social.email}` : null}
                  label="Email Ankit Singh"
                  isExternal={false}
                >
                  <Mail size={16} aria-hidden="true" />
                </SocialLink>
              </div>
            )}
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4" role="list">
              {footerLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-slate-500 hover:text-brand-blue-light text-sm transition-colors focus-visible:outline-brand-blue"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">
              Get in Touch
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              {person.availability}. Use the contact form to start a conversation.
            </p>
            <Link to="/contact" className="btn-secondary text-sm py-2.5">
              Contact Me
            </Link>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-sm flex items-center gap-1.5 flex-wrap justify-center sm:justify-start">
            © {year} {person.name}.
            {/* <Heart size={13} className="text-red-500 fill-red-500" aria-hidden="true" /> */}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 text-slate-600 hover:text-brand-blue-light text-sm transition-colors focus-visible:outline-brand-blue"
            aria-label="Scroll back to top of page"
          >
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
