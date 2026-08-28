import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Download,
  Mail,
  ChevronDown,
  Cpu,
  Globe,
  Layers,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { person } from '../data/config';
import ProfileCard from '../components/ProfileCard';
import TechnologyMarquee from '../components/TechnologyMarquee';

/**
 * useTyping — simple typewriter hook cycling through an array of words.
 */
function useTyping(words, speed = 80, pause = 1600) {
  const [text, setText] = useState('');
  const stateRef = useRef({ wordIndex: 0, charIndex: 0, deleting: false });
  const timeoutRef = useRef(null);

  useEffect(() => {
    const tick = () => {
      const s = stateRef.current;
      const word = words[s.wordIndex];
      if (!s.deleting) {
        if (s.charIndex < word.length) {
          setText(word.slice(0, s.charIndex + 1));
          s.charIndex += 1;
          timeoutRef.current = setTimeout(tick, speed);
        } else {
          timeoutRef.current = setTimeout(() => {
            s.deleting = true;
            tick();
          }, pause);
        }
      } else {
        if (s.charIndex > 0) {
          setText(word.slice(0, s.charIndex - 1));
          s.charIndex -= 1;
          timeoutRef.current = setTimeout(tick, speed / 2);
        } else {
          s.deleting = false;
          s.wordIndex = (s.wordIndex + 1) % words.length;
          timeoutRef.current = setTimeout(tick, 300);
        }
      }
    };
    timeoutRef.current = setTimeout(tick, 600);
    return () => clearTimeout(timeoutRef.current);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return text;
}

const highlights = [
  {
    icon: Cpu,
    iconColor: 'text-brand-blue',
    title: 'Full Stack Development',
    desc: 'End-to-end web applications with React, Node.js, Express.js, and MongoDB.',
  },
  {
    icon: Globe,
    iconColor: 'text-brand-cyan',
    title: 'Modern Web Interfaces',
    desc: 'Responsive, accessible, performant UIs built with focus on real-world usability.',
  },
  {
    icon: Layers,
    iconColor: 'text-brand-purple-light',
    title: 'Data & AI/ML Projects',
    desc: 'Analytics dashboards with Power BI and AI-assisted application development.',
  },
];

const typingWords = [
  'Full Stack Developer',
  'AI & Web Developer',
  'MERN Stack Developer',
];

export default function Home() {
  useScrollReveal();
  const typedText = useTyping(typingWords);

  const scrollToHighlights = () => {
    document.getElementById('highlights')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main id="main-content" aria-label="Home page">

      {/* ═══════════════════════════════
           HERO — Two-column split layout
      ═══════════════════════════════ */}
      <section
        aria-labelledby="hero-heading"
        className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay"
      >
        {/* Decorative blobs */}
        <div className="hero-blob w-[500px] h-[500px] bg-brand-blue/15 -top-32 -left-32" aria-hidden="true" />
        <div className="hero-blob w-[400px] h-[400px] bg-brand-cyan/12 bottom-10 -right-20" aria-hidden="true" />
        <div className="hero-blob w-72 h-72 bg-brand-purple/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
        <div className="absolute inset-0 dot-grid opacity-25" aria-hidden="true" />

        <div className="section-container relative z-10 w-full pt-24 pb-4">

          {/* ── HERO GRID: LEFT text / RIGHT card ── */}
          <div className="hero-split-grid">

            {/* ── LEFT COLUMN — Text content ── */}
            <div className="hero-text-col">

              {/* Status badge */}
              {/* <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-blue/25 bg-brand-blue/5 text-brand-blue-light text-xs font-medium w-fit"
                style={{ animation: 'fadeIn 0.6s ease forwards' }}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-slow flex-shrink-0" aria-hidden="true" />
                B.Tech CSE Student — Open to Internships &amp; Collaborations
              </div> */}

              {/* Name */}
              <div style={{ animation: 'fadeUp 0.6s ease 0.1s both' }}>
                <p className="text-brand-blue-light font-mono text-sm sm:text-base font-semibold mb-2 tracking-wide">
                  Hi, I&apos;m
                </p>
                <h1
                  id="hero-heading"
                  className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-none tracking-tight"
                >
                  Ankit{' '}
                  <span className="gradient-text">Singh</span>
                  <span className="sr-only"> — Full Stack Developer</span>
                </h1>
              </div>

              {/* Typed role — reserved height + width prevents layout shift */}
              <div
                className="relative flex items-center text-xl sm:text-2xl font-bold text-slate-300"
                style={{ animation: 'fadeUp 0.6s ease 0.2s both', minHeight: '2.5rem' }}
                aria-live="polite"
                aria-atomic="true"
              >
                {/* Ghost text reserves the max width so layout never shifts */}
                <span className="invisible select-none" aria-hidden="true">
                  &lt;Full Stack Developer /&gt;
                </span>
                {/* Actual typing overlay — absolutely positioned over the ghost */}
                <span className="absolute inset-0 flex items-center">
                  <span className="text-brand-cyan mr-1" aria-hidden="true">&lt;</span>
                  <span className="typing-cursor">{typedText}</span>
                  <span className="text-brand-cyan ml-1" aria-hidden="true">/&gt;</span>
                </span>
              </div>

              {/* Sub-title */}
              <p
                className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed"
                style={{ animation: 'fadeUp 0.6s ease 0.3s both' }}
              >
                {person.tagline}
              </p>

              {/* CTA buttons */}
              <div
                className="flex flex-wrap items-center gap-4"
                style={{ animation: 'fadeUp 0.6s ease 0.4s both' }}
              >
                <Link to="/projects" id="hero-view-projects" className="btn-primary">
                  View My Projects
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href="/images/resume/AnkitSinghResume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-download-resume"
                  className="btn-secondary"
                  aria-label="View Resume (PDF)"
                >
                  <Download size={16} aria-hidden="true" />
                  Resume
                </a>
                <Link to="/contact" id="hero-contact-me" className="btn-ghost border border-white/10 rounded-xl px-5 py-3">
                  <Mail size={16} aria-hidden="true" />
                  Contact Me
                </Link>
              </div>

              {/* Scroll cue — desktop only */}
              <button
                type="button"
                onClick={scrollToHighlights}
                className="hidden lg:flex flex-col items-center gap-1 text-slate-600 hover:text-slate-400 transition-colors focus-visible:outline-brand-blue rounded-lg p-1 w-fit"
                style={{ animation: 'fadeIn 0.6s ease 0.8s both' }}
                aria-label="Scroll down to learn more"
              >
                <span className="text-xs tracking-widest uppercase">Explore</span>
                <ChevronDown size={20} className="animate-bounce" aria-hidden="true" />
              </button>
            </div>

            {/* ── RIGHT COLUMN — Profile card ── */}
            <div className="hero-card-col">
              <ProfileCard />
            </div>
          </div>

          {/* ── TECHNOLOGY MARQUEE — below the split ── */}
          <div
            className="mt-12 md:mt-16"
            style={{ animation: 'fadeUp 0.6s ease 0.6s both' }}
          >
            <TechnologyMarquee />
          </div>

          {/* Scroll cue — mobile only (below marquee) */}
          <div className="flex justify-center mt-6 lg:hidden">
            <button
              type="button"
              onClick={scrollToHighlights}
              className="flex flex-col items-center gap-1 text-slate-600 hover:text-slate-400 transition-colors focus-visible:outline-brand-blue rounded-lg p-1"
              style={{ animation: 'fadeIn 0.6s ease 0.9s both' }}
              aria-label="Scroll down to learn more"
            >
              <span className="text-xs tracking-widest uppercase">Explore</span>
              <ChevronDown size={20} className="animate-bounce" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
           QUICK HIGHLIGHTS
      ═══════════════════════════════ */}
      <section
        id="highlights"
        aria-labelledby="highlights-heading"
        className="py-20 border-t border-white/[0.06]"
      >
        <div className="section-container">
          <h2
            id="highlights-heading"
            className="text-center text-2xl font-bold text-white mb-10 reveal"
          >
            What I <span className="gradient-text">Build</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 stagger">
            {highlights.map(({ icon: Icon, iconColor, title, desc }) => (
              <div
                key={title}
                className="glass-card p-6 flex flex-col gap-3 reveal transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover hover:border-brand-blue/20"
              >
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={22} className={iconColor} aria-hidden="true" />
                </div>
                <h3 className="text-white font-semibold text-base">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/about" className="btn-secondary">
              About Me
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/skills" className="btn-ghost">
              Explore Skills →
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
