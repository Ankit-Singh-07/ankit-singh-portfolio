import { GraduationCap, BookOpen, Calendar } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { person } from '../data/config';

export default function Education() {
  useScrollReveal();

  return (
    <main id="main-content" aria-label="Education page">
      <div className="page-hero section-container">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          subtitle="My formal education in Computer Science and Engineering."
        />
      </div>

      <div className="section-container pb-24">
        <div className="max-w-2xl flex flex-col gap-8">

          {/* B.Tech entry */}
          <div className="glass-card p-7 flex flex-col gap-5 reveal">
            {/* Header */}
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-blue/20 to-brand-cyan/20 border border-brand-blue/20 flex items-center justify-center flex-shrink-0">
                <GraduationCap size={26} className="text-brand-blue-light" aria-hidden="true" />
              </div>
              <div className="flex-1">
                <h2 className="text-white font-bold text-lg leading-snug">
                  Bachelor of Technology (B.Tech)
                </h2>
                <p className="text-brand-cyan font-semibold text-sm mt-0.5">
                  Computer Science &amp; Engineering
                </p>
                <div className="flex items-center gap-4 mt-1.5">
                  <span className="flex items-center gap-1.5 text-slate-500 text-xs">
                    <Calendar size={12} aria-hidden="true" />
                    2023 – 2027 (Expected)
                  </span>
                </div>
              </div>
            </div>

            <div className="h-px bg-white/[0.06]" />

            {/* University — driven from config.js */}
            <div className="flex items-center gap-2">
              <BookOpen size={14} className="text-slate-600" aria-hidden="true" />
              {person.university ? (
                <p className="text-slate-400 text-sm">{person.university}</p>
              ) : (
                <p className="text-slate-600 text-sm italic">
                  University name coming soon
                </p>
              )}
            </div>

            {/* Coursework */}
            <div>
              <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-3">
                Key Subjects
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'Data Structures & Algorithms',
                  'Operating Systems',
                  'Database Management',
                  'Computer Networks',
                  'Object-Oriented Programming',
                  'Software Engineering',
                  'Web Technologies',
                  'Mathematics',
                  'Full Stack Development',

                ].map((subject) => (
                  <span key={subject} className="tech-badge text-xs">
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            {/* Note on CGPA */}
            {/* <div className="text-slate-700 text-xs italic border-t border-white/[0.04] pt-3">
              Note: CGPA / percentage and academic rank are not displayed here.
              Update this section with verified academic records.
            </div> */}
          </div>

        </div>
      </div>
    </main>
  );
}
