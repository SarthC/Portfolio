import React, { useEffect, useState } from 'react';
import {
  Trophy,
  Medal,
  Dumbbell,
  Target,
  Footprints,
  ChevronLeft,
  ChevronRight,
  Images,
  X,
  ZoomIn,
} from 'lucide-react';

const medals = [
  { year: '2024-25', place: 'Gold Medalist', rank: '1ST PLACE' },
  { year: '2025-26', place: 'Gold Medalist', rank: '1ST PLACE' },
  { year: '2026-27', place: 'Silver Medalist', rank: '2ND PLACE' },
];

const trainingSports = [
  { name: 'Long-distance Running & Endurance', icon: Footprints },
  { name: 'Football (Tactical & Competitive)', icon: Target },
  { name: 'Boxing & Conditioning', icon: Dumbbell },
];

const crossCountryPhotos = [
  {
    src: '/assets/athletics/cross-country-2026-27-group.jpg',
    caption: 'Cross Country team — 2026-27',
  },
  {
    src: '/assets/athletics/cross-country-2026-27-medalist.jpg',
    caption: 'Silver medalist — 2026-27',
  },
  {
    src: '/assets/athletics/cross-country-2026-27-certificate.jpg',
    caption: 'Championship certificate',
  },
];

const clubs = [
  {
    name: 'GeeksforGeeks MIT ADT Chapter',
    year: '2025 – 2026',
    role: 'Technical Team Member',
    highlights: [
      'Engineered and launched the official student portal serving 500+ active users',
      'Orchestrated large-scale AI Agent Workshop and competitive DSA Bootcamp',
    ],
  },
  {
    name: 'QQuest Technical Club',
    year: '2026 – Present',
    role: 'Active Technical Member',
    highlights: [
      'Contributing to quantum computing algorithms, Qiskit circuits, and technical seminars',
    ],
  },
  {
    name: 'Astech Science Club',
    year: '2024 – 2025',
    role: 'Technical Member & Builder',
    highlights: [
      'Designed and built interactive laser sound wave visualization system',
      'Collaborated on scale prototype of the Large Hadron Collider',
    ],
  },
];

const Extracurriculars: React.FC = () => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedPhotoIndex === null) return;
      if (event.key === 'Escape') setSelectedPhotoIndex(null);
      if (event.key === 'ArrowRight') {
        setSelectedPhotoIndex((selectedPhotoIndex + 1) % crossCountryPhotos.length);
      }
      if (event.key === 'ArrowLeft') {
        setSelectedPhotoIndex(
          (selectedPhotoIndex - 1 + crossCountryPhotos.length) % crossCountryPhotos.length
        );
      }
    };

    if (selectedPhotoIndex !== null) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedPhotoIndex]);

  return (
    <section id="extracurriculars" className="section-padding border-b border-[#BA2F2F] dark:border-neutral-800">
      <div className="section-container">
        {/* Section Header */}
        <div className="mb-14">
          <span className="section-eyebrow">INDEX 06 / LEADERSHIP &amp; PURSUITS</span>
          <h2 className="section-title mb-4">Beyond Code</h2>
          <p className="section-subtitle">
            Inter-collegiate endurance athletics and technical club engineering leadership.
          </p>
        </div>

        {/* Two-column layout: Athletics & Club Leadership */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Athletics & Sports */}
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#BA2F2F]/20 dark:border-neutral-800">
              <h3 className="text-xs uppercase tracking-[0.24em] font-semibold text-[#040101] dark:text-white flex items-center gap-2">
                <Trophy size={14} className="text-[#BA2F2F]" />
                Athletics &amp; Sports
              </h3>
              <span className="text-[10px] text-[#BA2F2F] dark:text-neutral-600 uppercase font-bold">
                3x Medalist
              </span>
            </div>

            {/* Cross Country Medalist Card */}
            <div className="border border-[#BA2F2F] dark:border-neutral-800 bg-[#FEFDFD] dark:bg-black p-6">
              <h4 className="font-heading text-lg font-semibold tracking-[-0.02em] text-[#040101] dark:text-white mb-2">
                Inter-Collegiate Cross Country Medalist
              </h4>
              <p className="text-xs uppercase tracking-[0.14em] text-[#BA2F2F] dark:text-neutral-400 mb-6 font-semibold">
                Annual University Cross-Country Championships
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {medals.map((m) => (
                  <div
                    key={m.year}
                    className="border border-[#BA2F2F] dark:border-neutral-700 p-3 bg-[#BA2F2F]/5 dark:bg-neutral-950 text-center"
                  >
                    <Medal size={16} className="mx-auto mb-1 text-[#BA2F2F] dark:text-white" />
                    <span className="block text-[11px] font-bold text-[#040101] dark:text-white">
                      {m.rank}
                    </span>
                    <span className="block text-[10px] text-[#BA2F2F] dark:text-neutral-400 font-semibold">
                      {m.year}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-[#BA2F2F]/20 dark:border-neutral-800">
                <div className="flex items-center justify-between mb-3">
                  <h5 className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#040101] dark:text-white flex items-center gap-2">
                    <Images size={13} className="text-[#BA2F2F]" />
                    2026-27 Photos
                  </h5>
                  <span className="text-[9px] uppercase tracking-[0.12em] text-[#BA2F2F] dark:text-neutral-500">
                    3 Photos
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {crossCountryPhotos.map((photo, photoIndex) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setSelectedPhotoIndex(photoIndex)}
                      className="group relative aspect-[4/3] overflow-hidden border border-[#BA2F2F]/30 dark:border-neutral-700 bg-black text-left"
                      aria-label={`View ${photo.caption}`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                        <ZoomIn
                          size={18}
                          className="text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow"
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Training */}
            <div className="border border-[#BA2F2F] dark:border-neutral-800 bg-[#FEFDFD] dark:bg-black p-6">
              <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#040101] dark:text-white mb-4">
                Disciplines &amp; Daily Conditioning
              </h4>
              <div className="space-y-3">
                {trainingSports.map((sport) => (
                  <div
                    key={sport.name}
                    className="flex items-center gap-3 p-3 border border-[#BA2F2F]/20 dark:border-neutral-900 text-sm font-medium text-[#040101] dark:text-neutral-200"
                  >
                    <sport.icon size={16} className="text-[#BA2F2F] dark:text-white flex-shrink-0" />
                    <span>{sport.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Club Leadership */}
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#BA2F2F]/20 dark:border-neutral-800">
              <h3 className="text-xs uppercase tracking-[0.24em] font-semibold text-[#040101] dark:text-white flex items-center gap-2">
                Club Leadership &amp; Initiatives
              </h3>
              <span className="text-[10px] text-[#BA2F2F] dark:text-neutral-600 uppercase font-bold">
                3 Organizations
              </span>
            </div>

            <div className="space-y-4">
              {clubs.map((club) => (
                <div
                  key={club.name}
                  className="border border-[#BA2F2F] dark:border-neutral-800 bg-[#FEFDFD] dark:bg-black p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h4 className="font-heading text-base font-semibold tracking-[-0.02em] text-[#040101] dark:text-white">
                      {club.name}
                    </h4>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#BA2F2F] dark:text-neutral-400 font-bold">
                      {club.year}
                    </span>
                  </div>
                  <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#BA2F2F] dark:text-neutral-400 mb-3">
                    {club.role}
                  </p>
                  <ul className="space-y-1.5 border-t border-[#BA2F2F]/20 dark:border-neutral-900 pt-3">
                    {club.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2 text-xs text-[#040101]/80 dark:text-neutral-400 leading-relaxed">
                        <span className="inline-block w-1 h-1 rounded-full bg-[#BA2F2F] dark:bg-white mt-1.5 flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {selectedPhotoIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in"
          onClick={() => setSelectedPhotoIndex(null)}
        >
          <div
            className="w-full max-w-5xl max-h-[92vh] overflow-hidden border border-[#BA2F2F] dark:border-neutral-700 bg-[#FEFDFD] dark:bg-black shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 p-4 border-b border-[#BA2F2F]/25 dark:border-neutral-800">
              <div className="min-w-0">
                <span className="block text-[9px] uppercase tracking-[0.18em] text-[#BA2F2F] dark:text-neutral-500 mb-1">
                  PHOTO {selectedPhotoIndex + 1} / {crossCountryPhotos.length}
                </span>
                <h3 className="truncate text-sm sm:text-base font-heading font-semibold text-[#040101] dark:text-white">
                  {crossCountryPhotos[selectedPhotoIndex].caption}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhotoIndex(null)}
                className="w-8 h-8 flex-shrink-0 border border-[#BA2F2F] dark:border-neutral-700 flex items-center justify-center text-[#BA2F2F] dark:text-white hover:bg-[#BA2F2F] hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                aria-label="Close photo"
              >
                <X size={15} />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center min-h-[300px] max-h-[78vh]">
              <img
                src={crossCountryPhotos[selectedPhotoIndex].src}
                alt={crossCountryPhotos[selectedPhotoIndex].caption}
                className="w-full max-h-[78vh] object-contain"
              />
              {crossCountryPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedPhotoIndex(
                        (selectedPhotoIndex - 1 + crossCountryPhotos.length) %
                          crossCountryPhotos.length
                      )
                    }
                    className="absolute left-3 w-9 h-9 border border-white/50 bg-black/50 text-white flex items-center justify-center hover:bg-[#BA2F2F] transition-colors"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedPhotoIndex(
                        (selectedPhotoIndex + 1) % crossCountryPhotos.length
                      )
                    }
                    className="absolute right-3 w-9 h-9 border border-white/50 bg-black/50 text-white flex items-center justify-center hover:bg-[#BA2F2F] transition-colors"
                    aria-label="Next photo"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Extracurriculars;
