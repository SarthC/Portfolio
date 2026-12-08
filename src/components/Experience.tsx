import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Award,
  FileText,
  X,
  MapPin,
  CheckCircle2,
  Briefcase,
  Layers,
  ZoomIn,
} from 'lucide-react';
import { experiences } from '../data/portfolioData';
import type { ExperienceItem } from '../data/portfolioData';

const Experience: React.FC = () => {
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);
  const [zoomedCert, setZoomedCert] = useState<{
    src: string;
    title: string;
    organization: string;
  } | null>(null);
  const timelineExperiences = [...(experiences as ExperienceItem[])].sort((a, b) => {
    const startA = Date.parse(a.period.split('–')[0].trim());
    const startB = Date.parse(b.period.split('–')[0].trim());
    return startA - startB;
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomedCert) {
          setZoomedCert(null);
        } else {
          setSelectedExp(null);
        }
      }
    };

    if (selectedExp || zoomedCert) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedExp, zoomedCert]);

  return (
    <section id="experience" className="section-padding border-b border-[#BA2F2F] dark:border-neutral-800">
      <div className="section-container">
        {/* Section Header */}
        <div className="mb-14">
          <span className="section-eyebrow">INDEX 02 / ROLES</span>
          <h2 className="section-title mb-4">Professional Experience</h2>
          <p className="section-subtitle">
            Industry apprenticeships, software engineering internships, and systems development.
          </p>
        </div>

        <ol className="relative space-y-4 md:space-y-8 before:absolute before:inset-y-2 before:left-[7px] before:w-px before:bg-[#BA2F2F]/55 md:before:left-1/2 md:before:-translate-x-1/2">
          {timelineExperiences.map((exp, idx) => (
            <li
              key={exp.id}
              className="relative pl-7 md:grid md:grid-cols-[1fr_2.5rem_1fr] md:items-center md:gap-4 md:pl-0"
            >
              <span className="absolute left-0 top-4 z-10 w-4 h-4 rounded-full border-[3px] border-[#BA2F2F] bg-[#FEFDFD] dark:bg-black md:static md:col-start-2 md:row-start-1 md:mx-auto" />
              <article
                className={`border border-[#BA2F2F] dark:border-neutral-800 bg-[#FEFDFD] dark:bg-black p-3 sm:p-4 md:p-5 ${
                  idx % 2 === 0 ? 'md:col-start-1 md:row-start-1 md:text-right' : 'md:col-start-3 md:row-start-1'
                }`}
              >
                <div className={`flex flex-wrap items-center gap-x-2 gap-y-1 mb-1 ${idx % 2 === 0 ? 'md:justify-end' : ''}`}>
                  <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] uppercase tracking-wider text-[#BA2F2F] dark:text-neutral-400 font-semibold">
                    <Calendar size={11} />
                    {exp.period}
                  </span>
                  {exp.badge && (
                    <span className="border border-[#BA2F2F]/40 dark:border-neutral-700 px-1.5 py-0.5 text-[8px] uppercase tracking-wider text-[#BA2F2F] dark:text-neutral-400">
                      {exp.badge}
                    </span>
                  )}
                </div>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.12em] font-semibold text-[#BA2F2F] dark:text-neutral-400 truncate">
                  {exp.organization}
                </p>
                <h3 className="font-heading text-sm sm:text-base font-semibold leading-snug text-[#040101] dark:text-white line-clamp-1">
                  {exp.role}
                </h3>
                <p className="mt-1 text-[10px] text-[#040101]/65 dark:text-neutral-500 line-clamp-1">
                  {exp.detailedOverview}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedExp(exp)}
                  className="mt-2 inline-flex items-center gap-1.5 border border-[#BA2F2F] dark:border-neutral-700 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#BA2F2F] dark:text-white hover:bg-[#BA2F2F] hover:text-white transition-colors"
                >
                  <FileText size={11} />
                  Details &amp; Certificate
                </button>
              </article>
            </li>
          ))}
        </ol>
      </div>

      {/* In-Depth Internship Details & Certificate Modal */}
      {selectedExp && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedExp(null)}
        >
          <div
            className="bg-[#FEFDFD] dark:bg-black border border-[#BA2F2F] dark:border-neutral-700 max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-[#FEFDFD] dark:bg-black flex items-start justify-between gap-4 p-6 border-b border-[#BA2F2F]/25 dark:border-neutral-800">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="bg-[#BA2F2F] text-white text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-0.5">
                    INTERNSHIP DOSSIER
                  </span>
                  {selectedExp.badge && (
                    <span className="border border-[#BA2F2F]/50 dark:border-neutral-700 text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 text-[#BA2F2F] dark:text-neutral-300 font-semibold">
                      {selectedExp.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#040101] dark:text-white">
                  {selectedExp.role}
                </h3>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#BA2F2F] dark:text-neutral-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase size={13} />
                    {selectedExp.organization}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#040101]/75 dark:text-neutral-400">
                    <Calendar size={13} className="text-[#BA2F2F] dark:text-neutral-400" />
                    {selectedExp.period}
                  </span>
                  {selectedExp.location && (
                    <span className="inline-flex items-center gap-1.5 text-[#040101]/75 dark:text-neutral-400">
                      <MapPin size={13} className="text-[#BA2F2F] dark:text-neutral-400" />
                      {selectedExp.location}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedExp(null)}
                className="w-9 h-9 border border-[#BA2F2F] dark:border-neutral-700 flex items-center justify-center text-[#BA2F2F] dark:text-white hover:bg-[#BA2F2F] hover:text-[#FEFDFD] dark:hover:bg-white dark:hover:text-black transition-colors flex-shrink-0"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-8">
              {/* Overview */}
              <div>
                <span className="text-[10px] uppercase tracking-[0.24em] font-semibold text-[#BA2F2F] dark:text-neutral-500 mb-2 block">
                  ROLE OVERVIEW
                </span>
                <p className="text-sm sm:text-base text-[#040101]/85 dark:text-neutral-300 leading-relaxed">
                  {selectedExp.detailedOverview}
                </p>
              </div>

              {/* What Was Done / Key Deliverables */}
              <div>
                <span className="text-[10px] uppercase tracking-[0.24em] font-semibold text-[#BA2F2F] dark:text-neutral-500 mb-3 block">
                  WHAT WAS DONE — KEY DELIVERABLES &amp; RESPONSIBILITIES
                </span>
                <ul className="space-y-3">
                  {selectedExp.deliverables.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#040101]/90 dark:text-neutral-300 leading-relaxed p-3 border border-[#BA2F2F]/15 dark:border-neutral-800/80 bg-[#BA2F2F]/[0.02] dark:bg-neutral-950/60"
                    >
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#BA2F2F] dark:bg-white mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Outcomes */}
              {selectedExp.outcomes && selectedExp.outcomes.length > 0 && (
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] font-semibold text-[#BA2F2F] dark:text-neutral-500 mb-3 block">
                    IMPACT &amp; OUTCOMES
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedExp.outcomes.map((outcome, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3.5 border border-emerald-500/35 bg-emerald-500/5 dark:bg-emerald-950/20"
                      >
                        <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                        <p className="text-xs sm:text-sm text-[#040101]/85 dark:text-neutral-300 leading-relaxed">
                          {outcome}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technologies & Skills */}
              {selectedExp.skills && selectedExp.skills.length > 0 && (
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] font-semibold text-[#BA2F2F] dark:text-neutral-500 mb-3 flex items-center gap-1.5">
                    <Layers size={12} />
                    TECHNOLOGIES &amp; SKILLS APPLIED
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedExp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="border border-[#BA2F2F]/40 dark:border-neutral-700 px-3 py-1 text-xs font-mono uppercase tracking-wider text-[#040101] dark:text-neutral-200 bg-[#FEFDFD] dark:bg-neutral-950"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Certificate & Verification */}
              {selectedExp.certificateProof && (
                <div className="border border-[#BA2F2F]/40 dark:border-neutral-800 bg-[#BA2F2F]/5 dark:bg-neutral-950 p-5">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] font-semibold text-[#BA2F2F] dark:text-neutral-400 mb-3">
                    <Award size={14} />
                    <span>INTERNSHIP CERTIFICATE &amp; VERIFICATION</span>
                  </div>

                  {selectedExp.certificateProof.imageUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setZoomedCert({
                          src: selectedExp.certificateProof!.imageUrl!,
                          title: selectedExp.certificateProof!.title,
                          organization: selectedExp.organization,
                        })
                      }
                      className="group relative w-full mb-4 border border-[#BA2F2F]/25 dark:border-neutral-800 overflow-hidden bg-white dark:bg-black cursor-zoom-in block text-left"
                      aria-label={`Zoom ${selectedExp.certificateProof.title}`}
                    >
                      <img
                        src={selectedExp.certificateProof.imageUrl}
                        alt={`${selectedExp.certificateProof.title} - ${selectedExp.organization}`}
                        className="w-full h-auto max-h-96 object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#040101]/85 text-white text-[10px] font-bold uppercase tracking-[0.14em] border border-white/20 opacity-90 group-hover:opacity-100 group-hover:bg-[#BA2F2F] transition-colors">
                        <ZoomIn size={12} />
                        <span>Click to Zoom</span>
                      </span>
                    </button>
                  )}

                  <div>
                    <h4 className="font-heading text-base sm:text-lg font-semibold text-[#040101] dark:text-white">
                      {selectedExp.certificateProof.title}
                    </h4>
                    <p className="text-xs text-[#040101]/75 dark:text-neutral-400 mt-1">
                      Issued by <span className="font-semibold">{selectedExp.certificateProof.issuer}</span> &bull;{' '}
                      {selectedExp.certificateProof.issueDate}
                      {selectedExp.certificateProof.credentialType
                        ? ` • ${selectedExp.certificateProof.credentialType}`
                        : ''}
                      {selectedExp.certificateProof.credentialId
                        ? ` • ID: ${selectedExp.certificateProof.credentialId}`
                        : ''}
                    </p>
                  </div>
                </div>
              )}

              {/* Modal Footer */}
              <div className="pt-5 border-t border-[#BA2F2F]/20 dark:border-neutral-800 flex items-center justify-between gap-4">
                <span className="text-xs font-mono text-[#040101]/60 dark:text-neutral-500">
                  {selectedExp.organization} &bull; {selectedExp.role}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedExp(null)}
                  className="px-6 py-2 bg-[#BA2F2F] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Certificate Zoom Lightbox */}
      {zoomedCert && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-[60] flex flex-col items-center justify-center p-4 sm:p-8 animate-fade-in cursor-zoom-out"
          onClick={() => setZoomedCert(null)}
        >
          <div className="w-full max-w-6xl flex items-center justify-between gap-4 mb-3">
            <div className="text-white min-w-0">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#BA2F2F] font-bold">
                {zoomedCert.organization}
              </p>
              <h4 className="font-heading text-sm sm:text-base font-semibold truncate">
                {zoomedCert.title}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setZoomedCert(null)}
              className="w-9 h-9 border border-white/30 bg-black/60 flex items-center justify-center text-white hover:bg-[#BA2F2F] hover:border-[#BA2F2F] transition-colors flex-shrink-0 cursor-pointer"
              aria-label="Close zoomed certificate"
            >
              <X size={18} />
            </button>
          </div>

          <div
            className="relative max-w-6xl w-full max-h-[85vh] flex items-center justify-center cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={zoomedCert.src}
              alt={`${zoomedCert.title} - ${zoomedCert.organization}`}
              className="max-w-full max-h-[85vh] object-contain border border-white/15 shadow-2xl bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Experience;
