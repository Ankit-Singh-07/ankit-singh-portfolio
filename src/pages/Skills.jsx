import SectionHeading from '../components/SectionHeading';
import SkillCard from '../components/SkillCard';
import { skillCategories } from '../data/skills';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Skills() {
  useScrollReveal();

  return (
    <main id="main-content" aria-label="Skills page">
      <div className="page-hero section-container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools &amp; Technologies"
          subtitle="A snapshot of the languages, frameworks, tools, and platforms I work with across the full stack."
        />
      </div>

      <div className="section-container pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <SkillCard key={category.id} category={category} index={i} />
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mt-10 text-center text-slate-600 text-xs italic reveal">
          Skill levels are self-assessed and reflect hands-on project experience as of 2024–25.
        </p>
      </div>
    </main>
  );
}
