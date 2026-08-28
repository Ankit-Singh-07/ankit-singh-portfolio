/**
 * config.js — Central configuration for Ankit Singh's portfolio.
 *
 * INSTRUCTIONS:
 * Replace placeholder values with your real information before deploying.
 * Search this file for "REPLACE" to find every field that needs updating.
 *
 * DO NOT commit real credentials to a public repository.
 */

// ─────────────────────────────────────────
// PERSONAL INFO
// ─────────────────────────────────────────
export const person = {
  name: 'Ankit Singh',
  firstName: 'Ankit',
  lastName: 'Singh',
  title: 'Full Stack Developer',
  subtitle: 'B.Tech Computer Science & Engineering Student',
  tagline:
    'Building modern, scalable web applications with React.js, Node.js, Express.js, MongoDB, JavaScript, Python, and AI. Passionate about clean code, user-focused design, and solving real-world problems through software.',
  education: 'B.Tech CSE — 2023–2027',
  university: 'Geeta University',
  status: 'B.Tech CSE Student (2023–2027)',
  availability: 'Open to internships and collaborations',
};

// ─────────────────────────────────────────
// CONTACT & SOCIAL LINKS
// ─────────────────────────────────────────
export const social = {
  email: 'ankitsingh751899@gmail.com',
  github: 'https://github.com/Ankit-Singh-07',
  githubHandle: 'Ankit-Singh-07',
  linkedin: 'https://www.linkedin.com/in/ankit-singh-754237297',
  linkedinHandle: 'ankit-singh-754237297',
  twitter: null,
  twitterHandle: null,
};

// ─────────────────────────────────────────
// SITE / SEO
// ─────────────────────────────────────────
export const site = {
  url: import.meta.env.VITE_SITE_URL || 'https://ankit-singh-portfolio-seven.vercel.app',
  title: 'Ankit Singh | Full Stack Developer & AI Developer',
  description:
    'Ankit Singh is a Full Stack Developer and B.Tech CSE student specializing in React.js, Node.js, Express, MongoDB, AI, and scalable modern web development.',
  ogImage: '/og-image.png',
  locale: 'en_IN',
};

// ─────────────────────────────────────────
// RESUME
// ─────────────────────────────────────────
export const resume = {
  url: '/images/resume/AnkitSinghResume.pdf',
  filename: 'AnkitSinghResume.pdf',
};

// ─────────────────────────────────────────
// PROFILE PHOTO
// ─────────────────────────────────────────
export const photo = {
  url: '/images/ankit-singh.jpg',
  alt: 'Ankit Singh - Full Stack Developer',
};

// ─────────────────────────────────────────
// PROFILE CARD — social link config
// ─────────────────────────────────────────
export const profileSocial = {
  linkedin: 'https://www.linkedin.com/in/ankit-singh-754237297',
  github: 'https://github.com/Ankit-Singh-07',
  email: 'ankitsingh751899@gmail.com',
};
