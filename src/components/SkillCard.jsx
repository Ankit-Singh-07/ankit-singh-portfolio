/**
 * SkillCard — displays a skill category with individual skills and progress bars.
 * Props:
 *   category: object — from skills.js data
 *   index: number    — stagger animation index
 */
import {
  Monitor,
  Server,
  Database,
  Code2,
  Wrench,
  BarChart2,
} from 'lucide-react';

const icons = { Monitor, Server, Database, Code2, Wrench, BarChart2 };

const colorMap = {
  blue: {
    border: 'border-brand-blue/25',
    icon: 'bg-brand-blue/10 text-brand-blue-light',
    bar: 'from-brand-blue to-brand-blue-light',
    label: 'text-brand-blue-light',
  },
  green: {
    border: 'border-emerald-500/25',
    icon: 'bg-emerald-500/10 text-emerald-400',
    bar: 'from-emerald-500 to-teal-400',
    label: 'text-emerald-400',
  },
  purple: {
    border: 'border-brand-purple/25',
    icon: 'bg-brand-purple/10 text-brand-purple-light',
    bar: 'from-brand-purple to-brand-purple-light',
    label: 'text-brand-purple-light',
  },
  orange: {
    border: 'border-orange-500/25',
    icon: 'bg-orange-500/10 text-orange-400',
    bar: 'from-orange-500 to-amber-400',
    label: 'text-orange-400',
  },
  cyan: {
    border: 'border-brand-cyan/25',
    icon: 'bg-brand-cyan/10 text-brand-cyan',
    bar: 'from-brand-cyan to-brand-cyan-light',
    label: 'text-brand-cyan',
  },
  pink: {
    border: 'border-pink-500/25',
    icon: 'bg-pink-500/10 text-pink-400',
    bar: 'from-pink-500 to-rose-400',
    label: 'text-pink-400',
  },
};

export default function SkillCard({ category, index = 0 }) {
  const { label, icon, color, skills } = category;
  const Icon = icons[icon] || Code2;
  const c = colorMap[color] || colorMap.blue;
  const delay = `${index * 80}ms`;

  return (
    <div
      className={`glass-card border ${c.border} p-6 flex flex-col gap-5 reveal transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1`}
      style={{ transitionDelay: delay }}
      aria-label={`${label} skills`}
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${c.icon}`}>
          <Icon size={20} aria-hidden="true" />
        </div>
        <h3 className={`font-bold text-base ${c.label}`}>{label}</h3>
      </div>

      {/* Skills */}
      <ul className="flex flex-col gap-4" aria-label={`${label} skill list`}>
        {skills.map(({ name, level }) => (
          <li key={name}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-slate-300 text-sm font-medium">{name}</span>
              <span className="text-slate-500 text-xs tabular-nums">{level}%</span>
            </div>
            <div className="skill-bar-track" role="progressbar" aria-valuenow={level} aria-valuemin={0} aria-valuemax={100} aria-label={`${name} proficiency: ${level}%`}>
              <div
                className={`h-full rounded-full bg-gradient-to-r ${c.bar}`}
                style={{ width: `${level}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
