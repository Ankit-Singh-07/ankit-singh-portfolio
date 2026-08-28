/**
 * ProjectCard — title, image, problem, solution, contribution, features, tech, CTAs.
 */
import { useState } from 'react';
import { ExternalLink, Tag, ChevronDown, ChevronUp, User } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

const categoryColors = {
  'Full Stack': 'text-brand-blue-light bg-brand-blue/10 border-brand-blue/20',
  'Full Stack / AI': 'text-brand-purple-light bg-brand-purple/10 border-brand-purple/20',
  'AI / Machine Learning / Full Stack': 'text-brand-purple-light bg-brand-purple/10 border-brand-purple/20',
  'Full Stack / DBMS': 'text-brand-blue-light bg-brand-blue/10 border-brand-blue/20',
  'AI / Machine Learning / Education': 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20',
  'Generative AI / Education': 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20',
  'Full Stack / Real-Time Communication': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  'Data Analytics': 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20',
  Frontend: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
};

export default function ProjectCard({ project, index = 0 }) {
  const {
    title,
    shortDescription,
    problem,
    solution,
    myContribution,
    technologies,
    keyFeatures,
    category,
    githubUrl,
    liveUrl,
    featured,
    image,
  } = project;

  const [expanded, setExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const colorClass = categoryColors[category] || 'text-slate-400 bg-white/5 border-white/10';
  const delay = `${index * 80}ms`;
  const hasLinks = Boolean(githubUrl || liveUrl);

  return (
    <article
      className="project-card glass-card flex flex-col reveal"
      style={{ transitionDelay: delay }}
      aria-label={`Project: ${title}`}
    >
      <div className="project-card-media">
        {image && !imgError ? (
          <img
            src={image}
            alt={`${title} - Project by Ankit Singh`}
            className="project-card-image"
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="project-card-image-fallback" aria-hidden="true">
            <span>{title}</span>
          </div>
        )}
        <span className={`category-pill border text-xs project-card-badge ${colorClass}`}>
          {category}
        </span>
      </div>

      <div className="flex flex-col gap-5 p-6 flex-1">
        <div className="flex flex-col gap-1.5">
          {featured && (
            <span className="text-xs font-semibold text-brand-cyan uppercase tracking-widest">
              ★ Featured
            </span>
          )}
          <h3 className="text-white font-bold text-base leading-snug">{title}</h3>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed">{shortDescription}</p>

        <ul className="flex flex-col gap-1.5" aria-label="Key features">
          {keyFeatures.slice(0, 3).map((feat) => (
            <li key={feat} className="flex items-start gap-2 text-slate-500 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan flex-shrink-0 mt-1.5" aria-hidden="true" />
              {feat}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-1.5 text-xs text-brand-blue-light hover:text-white transition-colors focus-visible:outline-brand-blue w-fit"
          aria-expanded={expanded}
          aria-controls={`project-details-${project.id}`}
        >
          {expanded ? <ChevronUp size={13} aria-hidden="true" /> : <ChevronDown size={13} aria-hidden="true" />}
          {expanded ? 'Show less' : 'Problem, solution & contribution'}
        </button>

        {expanded && (
          <div
            id={`project-details-${project.id}`}
            className="flex flex-col gap-4 pt-1 border-t border-white/[0.06]"
          >
            <div>
              <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1.5">
                Problem
              </h4>
              <p className="text-slate-500 text-xs leading-relaxed">{problem}</p>
            </div>

            <div>
              <h4 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-1.5">
                Solution
              </h4>
              <p className="text-slate-500 text-xs leading-relaxed">{solution}</p>
            </div>

            <div className="flex items-start gap-2 bg-brand-blue/5 border border-brand-blue/15 rounded-xl p-3">
              <User size={13} className="text-brand-blue-light flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-brand-blue-light text-xs font-semibold mb-0.5">My Contribution</p>
                <p className="text-slate-400 text-xs leading-relaxed">{myContribution}</p>
              </div>
            </div>

            {keyFeatures.length > 3 && (
              <ul className="flex flex-col gap-1.5" aria-label="All features">
                {keyFeatures.slice(3).map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-slate-500 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan flex-shrink-0 mt-1.5" aria-hidden="true" />
                    {feat}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5 mt-auto" aria-label="Technologies used">
          {technologies.map((tech) => (
            <span key={tech} className="tech-badge text-xs">
              <Tag size={9} aria-hidden="true" />
              {tech}
            </span>
          ))}
        </div>

        {hasLinks && (
          <div className="flex items-center gap-3 pt-3 border-t border-white/[0.06]">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-xs py-1.5"
                aria-label={`View ${title} source code on GitHub`}
              >
                <GithubIcon size={14} aria-hidden="true" />
                GitHub
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-xs py-1.5"
                aria-label={`View live demo of ${title}`}
              >
                <ExternalLink size={14} aria-hidden="true" />
                Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
