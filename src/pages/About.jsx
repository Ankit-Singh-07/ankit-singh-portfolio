import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  GraduationCap,
  Code2,
  Lightbulb,
  Target,
  Globe,
  Cpu,
  Sparkles,
  Mail,
  ExternalLink,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import SectionHeading from '../components/SectionHeading';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { person, photo, social } from '../data/config';

const values = [
  {
    icon: Code2,
    title: 'Clean Code',
    desc: 'Writing readable, maintainable, and well-structured code is a core discipline — not an afterthought.',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solving',
    desc: 'Breaking complex problems into clear, logical steps and building software that genuinely solves them.',
  },
  {
    icon: Target,
    title: 'Continuous Learning',
    desc: 'Staying current with the full stack ecosystem and always looking for opportunities to grow as a developer.',
  },
];

const collaborationCategories = [
  {
    title: 'Full Stack Development',
    desc: 'Scalable MERN web applications, robust REST APIs, and database-driven solutions.',
    icon: Code2,
    color: 'text-brand-blue-light',
    bg: 'bg-brand-blue/10',
    border: 'border-brand-blue/20',
  },
  {
    title: 'Web Development',
    desc: 'Responsive, accessible, and high-performance UI/UX built with modern React.js.',
    icon: Globe,
    color: 'text-brand-cyan',
    bg: 'bg-brand-cyan/10',
    border: 'border-brand-cyan/20',
  },
  {
    title: 'AI & Technology',
    desc: 'AI-assisted development, workflow automations, and intelligent web applications.',
    icon: Cpu,
    color: 'text-brand-purple-light',
    bg: 'bg-brand-purple/10',
    border: 'border-brand-purple/20',
  },
  {
    title: 'Open to Opportunities',
    desc: 'Internships, software roles, hackathons, and meaningful collaborative projects.',
    icon: Sparkles,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
];

const socialCards = [
  {
    name: 'LinkedIn',
    handle: 'in/ankit-singh-754237297',
    label: 'Professional Network & Profile',
    href: 'https://www.linkedin.com/in/ankit-singh-754237297',
    Icon: LinkedinIcon,
    isExternal: true,
    color: 'text-brand-cyan',
    border: 'border-brand-cyan/20',
    bg: 'bg-brand-cyan/10',
  },
  {
    name: 'GitHub',
    handle: 'github.com/Ankit-Singh-07',
    label: 'Open Source Code & Repositories',
    href: 'https://github.com/Ankit-Singh-07',
    Icon: GithubIcon,
    isExternal: true,
    color: 'text-slate-300',
    border: 'border-white/10',
    bg: 'bg-white/5',
  },
  {
    name: 'Email',
    handle: 'ankitsingh751899@gmail.com',
    label: 'Direct Email & Collaboration Inquiries',
    href: 'mailto:ankitsingh751899@gmail.com',
    Icon: Mail,
    isExternal: false,
    color: 'text-brand-blue-light',
    border: 'border-brand-blue/20',
    bg: 'bg-brand-blue/10',
  },
];

/**
 * ProfilePhoto — shows real photo if available; initials avatar as graceful fallback.
 */
function ProfilePhoto() {
  const [imgError, setImgError] = useState(false);

  if (photo.url && !imgError) {
    return (
      <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex-shrink-0">
        <img
          src={photo.url}
          alt={photo.alt}
          onError={() => setImgError(true)}
          className="w-full h-full rounded-2xl object-cover border-2 border-brand-blue/30 shadow-glow-blue"
          width={128}
          height={128}
        />
        {/* Online indicator */}
        <span
          className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-navy-900"
          aria-hidden="true"
        />
      </div>
    );
  }

  // Graceful fallback — initials avatar
  return (
    <div
      className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-brand-blue to-brand-cyan flex flex-col items-center justify-center flex-shrink-0 shadow-glow-blue border border-brand-blue/30"
      aria-label="Ankit Singh — profile photo"
    >
      <span className="text-white font-black text-4xl select-none leading-none" aria-hidden="true">
        AS
      </span>
      {/* Online indicator */}
      <span
        className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-navy-900"
        aria-hidden="true"
      />
    </div>
  );
}

export default function About() {
  useScrollReveal();

  return (
    <main id="main-content" aria-label="About page">
      {/* ── Page Hero ── */}
      <div className="page-hero section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Who is Ankit Singh?"
          subtitle="A B.Tech Computer Science student and Full Stack Developer passionate about building modern web applications and AI-driven solutions."
        />
      </div>

      {/* ── Bio & Details Grid ── */}
      <div className="section-container pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Bio */}
          <div className="flex flex-col gap-6 reveal-left">
            <div className="glass-card p-8 flex flex-col gap-6">
              {/* Profile header with photo */}
              <div className="flex items-center gap-5">
                <ProfilePhoto />
                <div>
                  <h2 className="text-white font-bold text-xl">{person.name}</h2>
                  <p className="text-brand-cyan text-sm font-medium mt-0.5">{person.title}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{person.education}</p>
                  {social.email && (
                    <a
                      href={`mailto:${social.email}`}
                      className="text-slate-500 text-xs hover:text-brand-blue-light transition-colors mt-0.5 block"
                      aria-label="Send email to Ankit Singh"
                    >
                      {social.email}
                    </a>
                  )}
                </div>
              </div>

              <div className="h-px bg-white/[0.06]" aria-hidden="true" />

              {/* Bio paragraphs */}
              <div className="flex flex-col gap-4 text-slate-400 text-sm leading-relaxed">
                <p>
                  Hi, I&apos;m <strong className="text-white">Ankit Singh</strong> — a B.Tech Computer Science &amp; Engineering student
                  (2023–2027) and Full Stack Developer passionate about building modern, user-focused web applications
                  that solve real-world problems.
                </p>
                <p>
                  My core stack is the{' '}
                  <span className="text-brand-blue-light font-medium">MERN stack</span> — MongoDB, Express.js,
                  React.js, and Node.js — and I enjoy working across the entire stack, from designing
                  clean UI components to building robust server-side APIs and database schemas.
                </p>
                <p>
                  Beyond web development, I build{' '}
                  <span className="text-brand-purple-light font-medium">AI-powered applications</span> and have hands-on experience with{' '}
                  <span className="text-brand-cyan font-medium">data analytics</span> using Power BI and SQL, combining software engineering with intelligent decision-making.
                </p>
                <p>
                  I&apos;m currently focused on strengthening my full-stack skills, contributing to meaningful
                  projects, and gaining professional experience through internships and open-source collaboration.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/projects" className="btn-primary text-sm py-2.5">
                  View Projects <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn-secondary text-sm py-2.5">
                  Contact Me
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col gap-6">
            {/* Education quick card */}
            <div className="glass-card p-6 flex gap-4 items-start reveal" style={{ transitionDelay: '100ms' }}>
              <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap size={20} className="text-brand-blue-light" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">B.Tech — Computer Science &amp; Engineering</h3>
                <p className="text-slate-500 text-xs mt-0.5">2023 – 2027 (Expected)</p>
                {person.university ? (
                  <p className="text-slate-400 text-xs mt-1">{person.university}</p>
                ) : (
                  <p className="text-slate-700 text-xs mt-1 italic">University coming soon</p>
                )}
              </div>
            </div>

            {/* Values */}
            <div className="flex flex-col gap-4">
              {values.map(({ icon: Icon, title, desc }, i) => (
                <div
                  key={title}
                  className="glass-card p-5 flex gap-4 items-start reveal transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-blue/20"
                  style={{ transitionDelay: `${(i + 2) * 100}ms` }}
                >
                  <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Icon size={17} className="text-brand-cyan" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm">{title}</h3>
                    <p className="text-slate-500 text-xs leading-relaxed mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick facts */}
            <div className="glass-card p-6 reveal" style={{ transitionDelay: '500ms' }}>
              <h3 className="text-white font-semibold text-sm mb-4">Quick Facts</h3>
              <ul className="flex flex-col gap-2.5" role="list">
                {[
                  ['Status', person.status],
                  ['Focus', 'Full Stack Web Development'],
                  ['Stack', 'MERN (MongoDB, Express, React, Node)'],
                  ['Languages', 'JavaScript, C++, Python'],
                  ['Interests', 'Web Dev, Data Analytics, AI/ML'],
                  ['Availability', person.availability],
                ].map(([label, value]) => (
                  <li key={label} className="flex items-start gap-2 text-sm">
                    <span className="text-brand-cyan font-medium min-w-[90px] flex-shrink-0">{label}:</span>
                    <span className="text-slate-400">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ── Connect & Collaborate Section ── */}
      <section
        id="connect-collaborate"
        aria-labelledby="connect-heading"
        className="border-t border-white/[0.06] pt-16 pb-24 relative overflow-hidden"
      >
        {/* Decorative background grid and glow */}
        <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" aria-hidden="true" />
        <div className="hero-blob w-96 h-96 bg-brand-blue/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />

        <div className="section-container relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12 reveal">
            <span className="text-brand-cyan text-xs font-semibold uppercase tracking-widest block mb-2">
              Collaboration
            </span>
            <h2 id="connect-heading" className="text-3xl sm:text-4xl font-black text-white">
              Connect &amp; <span className="gradient-text">Collaborate</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
              Interested in building modern web applications, full-stack solutions, AI-powered projects, or collaborating on exciting technology ideas? Let&apos;s connect and build something meaningful together.
            </p>
          </div>

          {/* 4 Collaboration categories */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10 stagger">
            {collaborationCategories.map(({ title, desc, icon: Icon, color, bg, border }) => (
              <div
                key={title}
                className={`glass-card p-6 flex flex-col gap-3 reveal border ${border} transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover`}
              >
                <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon size={20} className={color} aria-hidden="true" />
                </div>
                <h3 className="text-white font-semibold text-base">{title}</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          {/* Social Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10 stagger">
            {socialCards.map(({ name, handle, label, href, Icon, isExternal, color, border, bg }) => (
              <a
                key={name}
                href={href}
                {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`glass-card p-5 flex items-center gap-4 reveal border ${border} transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40 group`}
                aria-label={`${name}: ${handle}`}
              >
                <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300`}>
                  <Icon size={22} className={color} aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-white font-bold text-sm group-hover:text-brand-blue-light transition-colors">
                      {name}
                    </span>
                    {isExternal && (
                      <ExternalLink size={12} className="text-slate-500 group-hover:text-brand-blue-light transition-colors" aria-hidden="true" />
                    )}
                  </div>
                  <p className="text-slate-400 text-xs font-mono truncate mt-0.5">
                    {handle}
                  </p>
                  <p className="text-slate-500 text-[11px] mt-0.5">
                    {label}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* CTA to Contact Page */}
          <div className="text-center reveal">
            <Link
              to="/contact"
              className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold shadow-glow-blue"
            >
              Connect With Me →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
