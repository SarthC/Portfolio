import React, { useState, useMemo } from 'react';
import { Eye, FileText, ExternalLink, Download } from 'lucide-react';
import { certifications, type CertificateItem } from '../data/portfolioData';
import ImageModal from './ui/ImageModal';

const Certifications: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  // Build filter tabs from data
  const filterTabs = useMemo(() => {
    const issuerMap = new Map<string, number>();
    certifications.forEach((cert) => {
      const key = cert.issuer.startsWith('IBM') ? 'IBM' : cert.issuer;
      issuerMap.set(key, (issuerMap.get(key) || 0) + 1);
    });

    const tabs: { label: string; count: number }[] = [
      { label: 'All', count: certifications.length },
    ];
    issuerMap.forEach((count, issuer) => {
      tabs.push({ label: issuer, count });
    });
    return tabs;
  }, []);

  const filteredCerts = useMemo(() => {
    if (activeFilter === 'All') return certifications;
    return certifications.filter((cert) => {
      const normalizedIssuer = cert.issuer.startsWith('IBM') ? 'IBM' : cert.issuer;
      return normalizedIssuer === activeFilter;
    });
  }, [activeFilter]);

  return (
    <section id="certifications" className="section-padding border-b border-[#BA2F2F] dark:border-neutral-800">
      <div className="section-container">
        {/* Section Header */}
        <div className="mb-14">
          <span className="section-eyebrow">INDEX 05 / CREDENTIALS</span>
          <h2 className="section-title">Certifications Vault</h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-[#BA2F2F]/20 dark:border-neutral-800 pb-6">
          {filterTabs.map((tab) => (
            <button
              key={tab.label}
              onClick={() => setActiveFilter(tab.label)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] rounded-full transition-all ${activeFilter === tab.label
                ? 'bg-[#BA2F2F] text-[#FEFDFD] dark:bg-white dark:text-black border border-[#BA2F2F] dark:border-white'
                : 'bg-transparent text-[#040101]/80 dark:text-neutral-400 border border-[#BA2F2F]/35 dark:border-neutral-800 hover:border-[#BA2F2F] hover:text-[#BA2F2F] dark:hover:border-neutral-400'
                }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Compact Horizontal Certifications List */}
        <div className="divide-y divide-[#BA2F2F]/25 dark:divide-neutral-800 border border-[#BA2F2F] dark:border-neutral-800 bg-[#FEFDFD] dark:bg-black">
          {filteredCerts.map((cert, idx) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCert(cert)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedCert(cert);
                }
              }}
              className="group p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-[#BA2F2F]/[0.03] dark:hover:bg-neutral-950 transition-colors cursor-pointer"
            >
              {/* Left: Index, Certificate Name & Issuer */}
              <div className="flex items-center gap-4 min-w-0 flex-1">
                <span className="text-xs font-mono font-bold text-[#BA2F2F] dark:text-neutral-500 flex-shrink-0">
                  #{String(idx + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#040101] dark:text-white leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#BA2F2F] dark:text-neutral-400 mt-0.5">
                    {cert.issuer}
                    {cert.issueDate ? ` • ${cert.issueDate}` : ''}
                  </p>
                </div>
              </div>

              {/* Right: Certificate Thumbnail with Hover Preview OR Preview Button */}
              {cert.imageUrl ? (
                <div className="relative w-24 h-16 sm:w-32 sm:h-20 flex-shrink-0 border border-[#BA2F2F]/40 dark:border-neutral-700 overflow-hidden bg-white">
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#BA2F2F] text-white text-[10px] font-bold uppercase tracking-[0.12em]">
                      <Eye size={11} />
                      Preview
                    </span>
                  </div>
                </div>
              ) : (
                <span className="inline-flex items-center gap-1.5 flex-shrink-0 px-3.5 py-2 border border-[#BA2F2F] dark:border-neutral-700 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BA2F2F] dark:text-white group-hover:bg-[#BA2F2F] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-colors">
                  <Eye size={13} />
                  <span className="hidden sm:inline">Preview</span>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Preview Lightbox Modal */}
      <ImageModal
        isOpen={selectedCert !== null}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title}
      >
        {selectedCert && (
          <div className="flex flex-col items-center justify-center py-4 gap-4">
            {selectedCert.imageUrl ? (
              <div className="w-full border border-[#BA2F2F]/25 dark:border-neutral-800 bg-white overflow-hidden">
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  className="w-full h-auto max-h-[65vh] object-contain"
                />
              </div>
            ) : (
              <>
                <div className="w-14 h-14 border border-[#BA2F2F] dark:border-neutral-700 flex items-center justify-center text-[#BA2F2F] dark:text-white">
                  <FileText className="w-7 h-7" />
                </div>
                <div className="border border-dashed border-[#BA2F2F]/50 dark:border-neutral-700 w-full max-w-md h-48 flex items-center justify-center bg-[#BA2F2F]/5 dark:bg-neutral-950">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#BA2F2F] dark:text-zinc-500 font-semibold">
                    Official PDF/Image Preview
                  </span>
                </div>
              </>
            )}

            <div className="text-center">
              <h4 className="text-lg font-heading font-semibold tracking-tight text-[#040101] dark:text-white">
                {selectedCert.title}
              </h4>
              <p className="text-xs uppercase tracking-[0.2em] text-[#BA2F2F] dark:text-neutral-400 mt-1 font-semibold">
                Issued by {selectedCert.issuer}
                {selectedCert.issueDate ? ` • ${selectedCert.issueDate}` : ''}
              </p>
              {selectedCert.credentialId && (
                <p className="text-xs text-[#040101]/70 dark:text-neutral-500 mt-2">
                  Credential ID: {selectedCert.credentialId}
                </p>
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {selectedCert.verifyUrl && (
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#BA2F2F] text-white text-xs font-bold uppercase tracking-[0.14em] hover:bg-black transition-colors"
                >
                  <span>Verify Credential</span>
                  <ExternalLink size={12} />
                </a>
              )}
              {selectedCert.pdfUrl && (
                <a
                  href={selectedCert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#BA2F2F] text-[#BA2F2F] dark:border-neutral-600 dark:text-white text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#BA2F2F] hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                >
                  <span>Open PDF</span>
                  <Download size={12} />
                </a>
              )}
            </div>
          </div>
        )}
      </ImageModal>
    </section>
  );
};

export default Certifications;
