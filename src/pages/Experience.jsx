import { Monitor, Globe, Cpu, MapPin, Calendar, Building2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useScrollReveal } from '../hooks/useScrollReveal';

const internships = [
  {
    id: 'geeta-frontend-powerbi',
    Icon: Monitor,
    iconColor: 'text-brand-blue-light',
    iconBg: 'bg-brand-blue/10',
    borderColor: 'border-brand-blue/20',
    title: 'Frontend & Power BI',
    type: 'Internship — Offline',
    organization: 'Geeta University',
    location: 'Panipat, Haryana',
    duration: 'June – August 2024',
    description:
      'Completed an offline internship focused on Front-End Development, Power BI, data analytics, dashboard creation, and practical web development skills.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Power BI', 'Data Analytics', 'Web Development'],
  },
  {
    id: 'internshala-web-dev',
    Icon: Globe,
    iconColor: 'text-brand-cyan',
    iconBg: 'bg-brand-cyan/10',
    borderColor: 'border-brand-cyan/20',
    title: 'Web Development',
    type: 'Internship — Online',
    organization: 'Internshala',
    location: 'Online',
    duration: 'September – November 2025',
    description:
      'Completed an online web development internship focused on modern web development concepts, frontend technologies, JavaScript, responsive interfaces, and practical development workflows.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Web Development', 'Responsive Design'],
  },
  {
    id: 'excellence-tech-python-ai',
    Icon: Cpu,
    iconColor: 'text-brand-purple-light',
    iconBg: 'bg-brand-purple/10',
    borderColor: 'border-brand-purple/20',
    title: 'Python with AI',
    type: 'Internship — Offline',
    organization: 'Excellence Technology',
    location: 'Mohali, Punjab',
    duration: 'June – July 2026',
    description:
      'Completed an offline internship focused on Python programming, Artificial Intelligence, machine-learning fundamentals, data handling, and practical AI development.',
    skills: ['Python', 'Artificial Intelligence', 'Machine Learning', 'Data Analysis', 'Programming'],
  },
];

export default function Experience() {
  useScrollReveal();

  return (
    <main id="main-content" aria-label="Experience page">
      <div className="page-hero section-container">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Experience"
          subtitle="Verified internships in web development, data analytics, and artificial intelligence."
        />
      </div>

      <div className="section-container pb-24">
        <div className="relative flex flex-col gap-8 max-w-3xl">
          {/* Timeline vertical line */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-brand-blue/40 via-white/10 to-transparent"
            aria-hidden="true"
          />

          {/* Internships */}
          {internships.map(
            (
              {
                id,
                Icon,
                iconColor,
                borderColor,
                type,
                title,
                organization,
                location,
                duration,
                description,
                skills,
              },
              i
            ) => (
              <div
                key={id}
                className="flex gap-6 items-start reveal"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Timeline dot */}
                <div
                  className={`relative z-10 w-10 h-10 rounded-full bg-navy-800 border-2 ${borderColor} flex items-center justify-center flex-shrink-0`}
                >
                  <Icon size={16} className={iconColor} aria-hidden="true" />
                </div>

                {/* Card */}
                <div className={`glass-card border ${borderColor} p-6 flex-1 flex flex-col gap-4 mt-0.5`}>
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <span className={`text-xs font-semibold uppercase tracking-widest ${iconColor}`}>
                        {type}
                      </span>
                      <h2 className="text-white font-bold text-lg mt-0.5">{title}</h2>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-slate-400">
                        <span className="font-medium text-brand-cyan inline-flex items-center gap-1">
                          <Building2 size={13} aria-hidden="true" />
                          {organization}
                        </span>
                        {location && (
                          <span className="text-slate-500 inline-flex items-center gap-1">
                            <MapPin size={12} aria-hidden="true" />
                            {location}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-1 font-medium">
                      <Calendar size={12} className="text-brand-blue-light" aria-hidden="true" />
                      {duration}
                    </span>
                  </div>

                  <div className="h-px bg-white/[0.06]" aria-hidden="true" />

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed">{description}</p>

                  {/* Skills applied */}
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold mb-2">
                      Skills Applied
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {skills.map((s) => (
                        <span key={s} className="tech-badge text-xs">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </main>
  );
}
