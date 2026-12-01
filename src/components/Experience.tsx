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

        {/* Compact Experience Rows */}
        <div className="divide-y divide-[#BA2F2F]/25 dark:divide-neutral-800 border border-[#BA2F2F] dark:border-neutral-800 bg-[#FEFDFD] dark:bg-black">
          {(experiences as ExperienceItem[]).map((exp, idx) => (
            <div
              key={exp.id}
              className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#BA2F2F]/[0.03] dark:hover:bg-neutral-950 transition-colors"
            >
              {/* Left: Company Name, Intern Position, Internship Duration */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 flex-1 min-w-0">
                <span className="text-xs font-mono font-bold text-[#BA2F2F] dark:text-neutral-500 flex-shrink-0">
                  #{String(idx + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0 flex-1 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-start md:items-center">
                  {/* Company Name */}
                  <div className="md:col-span-4">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#BA2F2F]/80 dark:text-neutral-500 font-semibold mb-0.5 md:hidden">
                      Company
                    </span>
                    <p className="text-sm sm:text-base font-bold uppercase tracking-[0.1em] text-[#BA2F2F] dark:text-white truncate">
                      {exp.organization}
                    </p>
                  </div>

                  {/* Intern Position */}
                  <div className="md:col-span-5">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#BA2F2F]/80 dark:text-neutral-500 font-semibold mb-0.5 md:hidden">
                      Position
                    </span>
                    <h3 className="font-heading text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#040101] dark:text-neutral-100">
                      {exp.role}
                    </h3>
                  </div>

                  {/* Internship Duration */}
                  <div className="md:col-span-3">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#BA2F2F]/80 dark:text-neutral-500 font-semibold mb-0.5 md:hidden">
                      Duration
                    </span>
                    <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#040101]/80 dark:text-neutral-400 font-semibold">
                      <Calendar size={13} className="text-[#BA2F2F] dark:text-neutral-400 flex-shrink-0" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: View Details & Certificate Button */}
              <div className="flex-shrink-0 pt-2 lg:pt-0">
                <button
                  type="button"
                  onClick={() => setSelectedExp(exp)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#BA2F2F] text-[#FEFDFD] dark:bg-white dark:text-black text-[11px] font-bold uppercase tracking-[0.14em] hover:bg-[#040101] dark:hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  <FileText size={14} />
                  <span>View Details &amp; Certificate</span>
                </button>
              </div>
            </div>
          ))}
        </div>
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
