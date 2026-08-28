/**
 * SectionHeading — reusable section title + subtitle component.
 * Props:
 *   eyebrow: string  — small label above the title
 *   title: string    — main heading
 *   subtitle: string — optional subtext
 *   centered: bool   — center-align (default: false)
 */
export default function SectionHeading({ eyebrow, title, subtitle, centered = false }) {
  const align = centered ? 'items-center text-center' : 'items-start text-left';
  return (
    <div className={`flex flex-col gap-3 mb-12 ${align}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-brand-cyan text-xs font-semibold uppercase tracking-widest">
          <span className="w-8 h-px bg-brand-cyan/60 inline-block" />
          {eyebrow}
          <span className="w-8 h-px bg-brand-cyan/60 inline-block" />
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-400 text-base sm:text-lg max-w-2xl text-balance leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
