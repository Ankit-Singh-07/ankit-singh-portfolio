import BlogCard from '../components/BlogCard';
import SectionHeading from '../components/SectionHeading';
import { blogPlaceholders } from '../data/blog';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { PenLine } from 'lucide-react';

export default function Blog() {
  useScrollReveal();

  return (
    <main id="main-content" aria-label="Blog page">
      <div className="page-hero section-container">
        <SectionHeading
          eyebrow="Blog"
          title="Articles &amp; Writing"
          subtitle="Thoughts, tutorials, and insights on full-stack development, React.js, Node.js, and modern web technologies. Articles are coming soon."
        />
      </div>

      <div className="section-container pb-24">
        {/* Coming soon banner */}
        <div className="glass-card p-5 flex items-start gap-3 mb-8 reveal border-brand-cyan/20">
          <PenLine size={18} className="text-brand-cyan flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-slate-400 text-sm leading-relaxed">
            Blog articles are <strong className="text-white">coming soon</strong>. The cards below are placeholder
            previews of planned content — no published articles exist yet.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPlaceholders.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>
      </div>
    </main>
  );
}
