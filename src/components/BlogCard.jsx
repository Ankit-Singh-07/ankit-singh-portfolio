/**
 * BlogCard — displays a blog article placeholder.
 * Props:
 *   post: object — from blog.js data
 *   index: number
 */
import { Clock, Tag, ArrowRight } from 'lucide-react';

const categoryColors = {
  'React.js': 'text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20',
  'Node.js': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  MongoDB: 'text-green-400 bg-green-500/10 border-green-500/20',
  'Full Stack': 'text-brand-blue-light bg-brand-blue/10 border-brand-blue/20',
  JavaScript: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  'Web Development': 'text-brand-purple-light bg-brand-purple/10 border-brand-purple/20',
};

export default function BlogCard({ post, index = 0 }) {
  const { title, excerpt, category, readTime, date, tags, isPlaceholder } = post;
  const colorClass = categoryColors[category] || 'text-slate-400 bg-white/5 border-white/10';
  const delay = `${index * 80}ms`;

  return (
    <article
      className="glass-card-hover flex flex-col gap-4 p-6 reveal"
      style={{ transitionDelay: delay }}
      aria-label={`Blog post: ${title}`}
    >
      {/* Category + read time */}
      <div className="flex items-center justify-between gap-2">
        <span className={`category-pill border text-xs ${colorClass}`}>
          {category}
        </span>
        <span className="flex items-center gap-1 text-slate-600 text-xs">
          <Clock size={11} aria-hidden="true" />
          {readTime}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-white font-bold text-base leading-snug line-clamp-2">
        {title}
      </h3>

      {/* Excerpt */}
      <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 flex-1">
        {excerpt}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5" aria-label="Tags">
        {tags.map((tag) => (
          <span key={tag} className="tech-badge text-xs">
            <Tag size={9} aria-hidden="true" />
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
        <span className={`text-xs font-medium italic ${isPlaceholder ? 'text-slate-600' : 'text-slate-500'}`}>
          {isPlaceholder ? '— Coming soon —' : date}
        </span>
        {isPlaceholder ? (
          <span className="text-xs text-slate-700 italic">Article in progress</span>
        ) : (
          <span className="flex items-center gap-1 text-brand-blue-light text-xs font-medium">
            Read more <ArrowRight size={12} aria-hidden="true" />
          </span>
        )}
      </div>
    </article>
  );
}
