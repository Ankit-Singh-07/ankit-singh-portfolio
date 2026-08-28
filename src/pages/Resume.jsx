import { FileText, Download, ExternalLink } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { resume, person } from '../data/config';

export default function Resume() {
  useScrollReveal();

  const isAvailable = Boolean(resume.url);

  return (
    <main id="main-content" aria-label="Resume page">
      <div className="page-hero section-container">
        <SectionHeading
          eyebrow="Resume"
          title="My Resume"
          subtitle="Download or view the latest version of my CV."
        />
      </div>

      <div className="section-container pb-24">
        <div className="max-w-2xl flex flex-col gap-8">

          {/* Resume card */}
          <div className="glass-card p-8 flex flex-col items-center gap-6 text-center reveal">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-blue/20 to-brand-cyan/20 border border-brand-blue/20 flex items-center justify-center">
              <FileText size={36} className="text-brand-blue-light" aria-hidden="true" />
            </div>

            <div>
              <h2 className="text-white font-bold text-xl">{person.name} — Resume</h2>
              <p className="text-slate-500 text-sm mt-1">
                {person.title} · {person.education}
              </p>
            </div>

            {isAvailable ? (
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href={resume.url}
                  download={resume.filename}
                  className="btn-primary"
                  aria-label={`Download ${person.name}'s resume as PDF`}
                >
                  <Download size={16} aria-hidden="true" />
                  Download PDF
                </a>
                <a
                  href={resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  aria-label="Open resume in new browser tab"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  Open in Browser
                </a>
              </div>
            ) : (
              <>
                {/* Placeholder buttons — disabled state */}
                <div className="flex flex-wrap gap-3 justify-center">
                  <button
                    type="button"
                    disabled
                    className="btn-primary opacity-40 cursor-not-allowed"
                    aria-label="Resume not yet available"
                  >
                    <Download size={16} aria-hidden="true" />
                    Download PDF
                  </button>
                  <button
                    type="button"
                    disabled
                    className="btn-secondary opacity-40 cursor-not-allowed"
                    aria-label="Resume not yet available"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    Open in Browser
                  </button>
                </div>

                <p className="text-slate-500 text-sm">
                  Resume will be available for download soon.
                </p>
              </>
            )}
          </div>

        </div>
      </div>
    </main>
  );
}
