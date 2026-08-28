import { Trophy, PlusCircle } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * achievements — Add your real achievements here.
 *
 * Each entry:
 * {
 *   id: number,
 *   title: string,        — Name of the achievement / award
 *   event: string,        — Event, competition, or context
 *   date: string,         — Month Year (e.g. 'August 2024')
 *   description: string,  — What it was for
 * }
 *
 * Leave empty until you have real, verified achievements to add.
 */
const achievements = [
  // Add verified achievements here.
  // Example (do NOT publish until confirmed):
  // {
  //   id: 1,
  //   title: '2nd Place',
  //   event: 'College Hackathon',
  //   date: 'October 2024',
  //   description: 'Placed 2nd out of 30 teams for building an AI-assisted task management system.',
  // },
];

export default function Achievements() {
  useScrollReveal();
  const hasAchievements = achievements.length > 0;

  return (
    <main id="main-content" aria-label="Achievements page">
      <div className="page-hero section-container">
        <SectionHeading
          eyebrow="Achievements"
          title="Honours &amp; Recognition"
          subtitle="Academic achievements, competition results, and notable recognition. Only verified details are listed."
        />
      </div>

      <div className="section-container pb-24">

        {hasAchievements ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
            {achievements.map(({ id, title, event, date, description }, i) => (
              <div
                key={id}
                className="glass-card border border-amber-500/15 p-6 flex flex-col gap-3 reveal transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/30"
                style={{ transitionDelay: `${i * 80}ms` }}
                aria-label={`Achievement: ${title}`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                    <Trophy size={20} className="text-amber-400" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base leading-snug">{title}</h3>
                    <p className="text-amber-400 text-xs font-medium mt-0.5">{event}</p>
                    <p className="text-slate-600 text-xs mt-0.5">{date}</p>
                  </div>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-2xl flex flex-col gap-8">
            {/* Clean empty state */}
            <div
              className="glass-card border border-dashed border-white/10 p-12 flex flex-col items-center text-center gap-4 reveal"
              aria-live="polite"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                <Trophy size={30} className="text-slate-600" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-white font-semibold text-base">No achievements listed yet</h2>
                <p className="text-slate-500 text-sm mt-2 max-w-sm leading-relaxed">
                  Verified achievements — hackathon results, academic awards, competition
                  placements — will appear here once confirmed.
                </p>
              </div>
              <div className="flex items-center gap-2 text-slate-600 text-xs mt-2">
                <PlusCircle size={14} aria-hidden="true" />
                <span>Add real achievements in <code className="text-brand-cyan bg-white/5 px-1 rounded">src/pages/Achievements.jsx</code></span>
              </div>
            </div>

            <div
              className="glass-card p-5 flex items-start gap-3 reveal"
              style={{ transitionDelay: '100ms' }}
              role="note"
            >
              <span className="text-brand-cyan text-lg flex-shrink-0" aria-hidden="true">ℹ</span>
              <p className="text-slate-500 text-sm leading-relaxed">
                Only add achievements you have <strong className="text-white">actually earned</strong>.
                Do not include invented awards, fake ranks, or unverified recognition.
                Edit the <code className="text-brand-cyan bg-white/5 px-1 rounded text-xs">achievements</code> array
                in <code className="text-brand-cyan bg-white/5 px-1 rounded text-xs">src/pages/Achievements.jsx</code>.
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
