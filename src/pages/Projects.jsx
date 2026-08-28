import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';
import { useScrollReveal } from '../hooks/useScrollReveal';

const allCategories = ['All', ...new Set(projects.map((p) => p.category))];

const normalize = (str) => (str || '').trim().toLowerCase();

export default function Projects() {
  const [active, setActive] = useState('All');
  useScrollReveal([active]);

  const filtered =
    active === 'All'
      ? projects
      : projects.filter((p) => normalize(p.category) === normalize(active));

  return (
    <main id="main-content" aria-label="Projects page">
      <div className="page-hero section-container">
        <SectionHeading
          eyebrow="My Work"
          title="Featured Projects"
          subtitle="A selection of projects I've built — spanning full-stack web apps, data analytics, and AI-assisted solutions."
        />

        {/* Category filter */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2 mb-4"
        >
          {allCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-brand-blue ${
                active === cat
                  ? 'bg-brand-blue text-white shadow-glow-blue'
                  : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="section-container pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </main>
  );
}
