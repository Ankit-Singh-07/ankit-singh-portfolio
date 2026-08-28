# Ankit Singh — Personal Portfolio Website

A production-quality personal portfolio website for **Ankit Singh**, Full Stack Developer and B.Tech Computer Science & Engineering student (2023–2027).

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite |
| Styling | Tailwind CSS v3 |
| Routing | React Router v7 |
| Icons | Lucide React |
| Language | JavaScript (ES2022) |

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Development server runs at: **http://localhost:5173**

---

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ScrollToTop.jsx
│   ├── SectionHeading.jsx
│   ├── SkillCard.jsx
│   ├── ProjectCard.jsx
│   └── BlogCard.jsx
├── data/              # Static data files
│   ├── skills.js
│   ├── projects.js
│   └── blog.js
├── hooks/             # Custom React hooks
│   └── useScrollReveal.js
├── pages/             # Route-level components
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx
│   ├── Education.jsx
│   ├── Certifications.jsx
│   ├── Achievements.jsx
│   ├── Blog.jsx
│   ├── Contact.jsx
│   └── Resume.jsx
├── App.jsx            # Router
├── main.jsx           # Entry point
└── index.css          # Global styles + design system
public/
├── favicon.svg
├── robots.txt
├── sitemap.xml
└── resume.pdf         # ← Add your resume PDF here
```

---

## Pages

| Route | Page |
|-------|------|
| `/` | Home (Hero + highlights) |
| `/about` | About (Bio + quick facts) |
| `/skills` | Skills (categorised grid) |
| `/projects` | Projects (filterable cards) |
| `/experience` | Experience (placeholder) |
| `/education` | Education (B.Tech CSE) |
| `/certifications` | Certifications (placeholder) |
| `/achievements` | Achievements (placeholder) |
| `/blog` | Blog (placeholder articles) |
| `/contact` | Contact (form + channels) |
| `/resume` | Resume (download/view) |

---

## Placeholders to Complete

> Replace these before publishing:

| Item | Location | Action |
|------|----------|--------|
| Email address | `Contact.jsx` + `Footer.jsx` | Add your real email |
| GitHub URL | `Contact.jsx` + `Footer.jsx` | Add your GitHub profile URL |
| LinkedIn URL | `Contact.jsx` + `Footer.jsx` | Add your LinkedIn profile URL |
| University name | `About.jsx` + `Education.jsx` | Add your institution name |
| Production domain | `index.html`, `robots.txt`, `sitemap.xml` | Replace `ankitsingh.dev` |
| Resume PDF | `public/resume.pdf` | Upload your actual PDF |
| OG image | `public/og-image.png` | Add a 1200×630 Open Graph image |
| Project GitHub links | `src/data/projects.js` — `githubUrl` field | Add repository URLs |
| Project demo links | `src/data/projects.js` — `liveUrl` field | Add live URLs |
| Certifications | `Certifications.jsx` | Replace placeholder cards |
| Achievements | `Achievements.jsx` | Replace placeholder cards |
| Blog articles | `src/data/blog.js` | Replace with real posts |
| Contact form handler | `Contact.jsx` — `handleSubmit` | Integrate Formspree / EmailJS |
| Twitter/X handle | `index.html` | Uncomment and fill meta tags |
| JSON-LD `sameAs` | `index.html` | Add verified social URLs |

---

## SEO

- ✅ Unique `<title>` and `<meta description>` in `index.html`
- ✅ Canonical URL
- ✅ Open Graph metadata
- ✅ Twitter Card metadata
- ✅ JSON-LD structured data: `Person`, `WebSite`, `ProfilePage`
- ✅ `robots.txt` — allows all crawlers
- ✅ `sitemap.xml` — all 11 routes
- ✅ Semantic HTML throughout
- ✅ Proper heading hierarchy
- ✅ Accessible skip-to-content link

---

## Accessibility

- ✅ Keyboard navigable — all interactive elements are focusable
- ✅ Visible focus states
- ✅ `aria-label`, `aria-live`, `role` attributes throughout
- ✅ Skip to main content link
- ✅ High-contrast text
- ✅ Mobile-first responsive design

---

## License

Personal use. All rights reserved — Ankit Singh.
