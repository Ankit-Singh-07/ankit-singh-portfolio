import { Award, Download, ExternalLink, ShieldCheck, FileText } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { certificates } from '../data/certificates';

export default function Certifications() {
  useScrollReveal();

  return (
    <main id="main-content" aria-label="Certifications page">
      <div className="page-hero section-container">
        <SectionHeading
          eyebrow="Certificates"
          title="Certificates &amp; Credentials"
          subtitle="Verified certifications, training completion letters, and credentials."
        />
      </div>

      <div className="section-container pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map(
            (
              {
                id,
                name,
                issuer,
                collaboration,
                date,
                score,
                rollNo,
                certId,
                pdfUrl,
                thumbnail,
                thumbnailJpg,
                filename,
                verifyUrl,
                skills,
              },
              i
            ) => (
              <div
                key={id}
                className="glass-card border border-brand-blue/15 p-5 flex flex-col gap-4 reveal transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/30 overflow-hidden group"
                style={{ transitionDelay: `${i * 80}ms` }}
                aria-label={`Certificate: ${name}`}
              >
                {/* Certificate Thumbnail Preview */}
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-preview relative w-full h-48 rounded-xl overflow-hidden bg-slate-950/80 border border-white/[0.08] block focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  aria-label={`Open full certificate PDF for ${name} in a new tab`}
                  title={`Click to preview ${name} PDF`}
                >
                  {thumbnail || thumbnailJpg ? (
                    <picture>
                      {thumbnail && <source srcSet={thumbnail} type="image/webp" />}
                      <img
                        src={thumbnailJpg || thumbnail}
                        alt={`${name} - Certification for Ankit Singh`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const fallback = e.currentTarget.closest('.cert-preview')?.querySelector('.cert-fallback');
                          if (fallback) fallback.style.display = 'flex';
                        }}
                      />
                    </picture>
                  ) : null}

                  {/* Fallback container if image fails or no thumbnail */}
                  <div
                    className={`${thumbnail || thumbnailJpg ? 'hidden' : 'flex'} cert-fallback absolute inset-0 bg-slate-900 flex-col items-center justify-center p-4 text-center`}
                    aria-hidden="true"
                  >
                    <FileText size={36} className="text-brand-blue-light mb-2" />
                    <p className="text-white text-xs font-semibold line-clamp-2">{name}</p>
                    <p className="text-slate-400 text-[11px] mt-1">{issuer}</p>
                  </div>

                  {/* PDF Badge */}
                  <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-950/85 backdrop-blur-md border border-white/15 text-[10px] font-bold text-slate-200 tracking-wider shadow-sm">
                    <FileText size={12} className="text-brand-cyan" aria-hidden="true" />
                    <span>PDF</span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-blue/90 text-white text-xs font-medium backdrop-blur-sm shadow-lg">
                      <ExternalLink size={13} aria-hidden="true" />
                      Preview PDF
                    </span>
                  </div>
                </a>

                {/* Header & Icon */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center flex-shrink-0">
                    <Award size={20} className="text-brand-blue-light" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-bold text-sm leading-snug">
                      {name}
                    </h3>
                    <p className="text-brand-cyan text-xs font-medium mt-0.5">{issuer}</p>
                    {collaboration && (
                      <p className="text-slate-500 text-xs mt-0.5 leading-tight">
                        {collaboration}
                      </p>
                    )}
                  </div>
                </div>

                {/* Metadata badges */}
                <div className="flex flex-wrap gap-2 text-[11px] text-slate-400">
                  {date && (
                    <span className="inline-flex items-center gap-1 bg-white/[0.04] border border-white/[0.06] rounded-md px-2 py-0.5">
                      {date}
                    </span>
                  )}
                  {score && (
                    <span className="inline-flex items-center gap-1 bg-brand-blue/10 border border-brand-blue/20 text-brand-blue-light rounded-md px-2 py-0.5 font-medium">
                      Score: {score}
                    </span>
                  )}
                  {rollNo && (
                    <span className="inline-flex items-center gap-1 bg-white/[0.04] border border-white/[0.06] rounded-md px-2 py-0.5">
                      Roll: {rollNo}
                    </span>
                  )}
                  {certId && (
                    <span className="inline-flex items-center gap-1 bg-white/[0.04] border border-white/[0.06] rounded-md px-2 py-0.5">
                      ID: {certId}
                    </span>
                  )}
                </div>

                {/* Skills tags */}
                {skills && skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((s) => (
                      <span key={s} className="tech-badge text-xs">
                        {s}
                      </span>
                    ))}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col gap-2 pt-2 border-t border-white/[0.06] mt-auto">
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-xs py-2 px-3 flex-1 justify-center inline-flex items-center gap-1.5"
                      aria-label={`View ${name} certificate PDF in new tab`}
                    >
                      <ExternalLink size={13} aria-hidden="true" />
                      View Certificate
                    </a>
                    <a
                      href={pdfUrl}
                      download={filename}
                      className="btn-secondary text-xs py-2 px-3 inline-flex items-center justify-center gap-1.5"
                      aria-label={`Download ${name} certificate PDF`}
                      title="Download PDF"
                    >
                      <Download size={13} aria-hidden="true" />
                    </a>
                  </div>

                  {verifyUrl && (
                    <a
                      href={verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-slate-400 hover:text-brand-cyan inline-flex items-center justify-center gap-1 transition-colors py-0.5"
                      aria-label={`Verify credential online for ${name}`}
                    >
                      <ShieldCheck size={12} className="text-emerald-400" aria-hidden="true" />
                      Verify Online
                    </a>
                  )}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </main>
  );
}
