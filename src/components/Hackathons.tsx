import React, { useEffect, useState } from 'react';
import {
  Calendar,
  MapPin,
  ImagePlus,
  Trophy,
  Images,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { hackathons } from '../data/portfolioData';
import type { HackathonEvent } from '../data/portfolioData';
import ImageModal from './ui/ImageModal';

const Hackathons: React.FC = () => {
  const [selectedSlot, setSelectedSlot] = useState<{
    hackathonName: string;
    caption: string;
  } | null>(null);

  const [galleryEvent, setGalleryEvent] = useState<{
    event: HackathonEvent;
    activeIndex: number;
  } | null>(null);

  const galleryPhotos =
    galleryEvent?.event.mediaSlots.filter((slot) => Boolean(slot.imageUrl)) || [];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!galleryEvent) return;
      if (e.key === 'Escape') {
        setGalleryEvent(null);
      } else if (e.key === 'ArrowRight' && galleryPhotos.length > 1) {
        setGalleryEvent((prev) =>
          prev
            ? { ...prev, activeIndex: (prev.activeIndex + 1) % galleryPhotos.length }
            : null
        );
      } else if (e.key === 'ArrowLeft' && galleryPhotos.length > 1) {
        setGalleryEvent((prev) =>
          prev
            ? {
                ...prev,
                activeIndex:
                  (prev.activeIndex - 1 + galleryPhotos.length) % galleryPhotos.length,
              }
            : null
        );
      }
    };

    if (galleryEvent) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [galleryEvent, galleryPhotos.length]);

  return (
    <section id="hackathons" className="section-padding border-b border-[#BA2F2F] dark:border-neutral-800">
      <div className="section-container">
        {/* Section Header */}
        <div className="mb-14">
          <span className="section-eyebrow">INDEX 04 / ARENA</span>
          <h2 className="section-title mb-4">Hackathons &amp; Events</h2>
          <p className="section-subtitle">
            National finalist appearances, track victories, startup weekends, and developer ecosystem summits.
          </p>
        </div>

        {/* Hackathon Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {hackathons.map((hack, idx) => {
            const realPhotos = hack.mediaSlots.filter((slot) => Boolean(slot.imageUrl));
            const remainingCount = Math.max(0, realPhotos.length - 1);

            return (
              <div
                key={hack.id}
                className="border border-[#BA2F2F] dark:border-neutral-800 bg-[#FEFDFD] dark:bg-black p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  {/* Header row: Index & Achievement Badge */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#BA2F2F]/20 dark:border-neutral-900">
                    <span className="text-[10px] text-[#BA2F2F] dark:text-neutral-600 uppercase tracking-widest font-bold">
                      EVENT #{String(idx + 1).padStart(2, '0')}
                    </span>
                    {hack.achievement && (
                      <span className="inline-flex items-center gap-1.5 border border-[#BA2F2F] dark:border-neutral-700 text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 text-[#BA2F2F] dark:text-white font-semibold">
                        <Trophy size={11} className="mr-0.5 text-[#BA2F2F] dark:text-white" />
                        {hack.achievement}
                      </span>
                    )}
                  </div>

                  {/* Event Name */}
                  <h3 className="font-heading text-2xl font-semibold tracking-[-0.03em] text-[#040101] dark:text-white mb-2">
                    {hack.name}
                  </h3>

                  {/* Date & Location metadata */}
                  <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.12em] text-[#040101]/70 dark:text-neutral-400 mb-4">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} className="text-[#BA2F2F]" />
                      {hack.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={13} className="text-[#BA2F2F]" />
                      {hack.location}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#040101]/85 dark:text-neutral-400 leading-relaxed mb-4">
                    {hack.description}
                  </p>

                  {/* Team & Project Details */}
                  {(hack.teamName || hack.projectShowcased) && (
                    <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.12em] py-3 border-t border-b border-[#BA2F2F]/20 dark:border-neutral-900 mb-6 text-[#040101] dark:text-neutral-300">
                      {hack.teamName && (
                        <div>
                          <span className="text-[#BA2F2F] dark:text-neutral-500 font-semibold">TEAM: </span>
                          <span className="font-bold">{hack.teamName}</span>
                        </div>
                      )}
                      {hack.projectShowcased && (
                        <div>
                          <span className="text-[#BA2F2F] dark:text-neutral-500 font-semibold">PROJECT: </span>
                          <span className="font-bold">{hack.projectShowcased}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Media Gallery / Single Cover Photo + "+N Photos" Button */}
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] font-semibold text-[#BA2F2F] dark:text-neutral-500 mb-3 block">
                    DOCUMENTATION &amp; PROOF GALLERY
                  </span>

                  {realPhotos.length > 0 ? (
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => setGalleryEvent({ event: hack, activeIndex: 0 })}
                        className="relative w-full h-48 sm:h-52 border border-[#BA2F2F]/40 dark:border-neutral-700 overflow-hidden bg-black group cursor-pointer block text-left"
                      >
                        <img
                          src={realPhotos[0].imageUrl}
                          alt={realPhotos[0].caption}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex items-end justify-between gap-3 p-3.5">
                          <span className="text-[11px] uppercase tracking-[0.1em] text-white font-semibold leading-snug line-clamp-1">
                            {realPhotos[0].caption}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#BA2F2F] text-white text-[10px] font-bold uppercase tracking-[0.12em] flex-shrink-0 group-hover:bg-white group-hover:text-black transition-colors">
                            <Images size={12} />
                            {remainingCount > 0 ? `+${remainingCount} More` : 'View Photo'}
                          </span>
                        </div>
                      </button>

                      {remainingCount > 0 && (
                        <button
                          type="button"
                          onClick={() => setGalleryEvent({ event: hack, activeIndex: 0 })}
                          className="w-full py-2 px-3 border border-[#BA2F2F]/40 dark:border-neutral-700 text-[11px] font-bold uppercase tracking-[0.14em] text-[#BA2F2F] dark:text-white hover:bg-[#BA2F2F] hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Images size={13} />
                          <span>View All {realPhotos.length} Photos (+{remainingCount} more)</span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {hack.mediaSlots.map((slot, sIdx) => (
                        <div
                          key={sIdx}
                          onClick={() =>
                            setSelectedSlot({
                              hackathonName: hack.name,
                              caption: slot.caption,
                            })
                          }
                          className="border border-dashed border-[#BA2F2F]/40 dark:border-neutral-700 p-3 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#BA2F2F] dark:hover:border-neutral-400 bg-[#BA2F2F]/5 dark:bg-neutral-950/50 transition-all min-h-[95px] group"
                        >
                          <ImagePlus size={18} className="text-[#BA2F2F] dark:text-zinc-400 group-hover:scale-110 transition-transform mb-1.5" />
                          <span className="text-[10px] uppercase tracking-[0.1em] text-[#040101]/80 dark:text-neutral-400 font-medium">
                            {slot.caption}
                          </span>
                          <span className="text-[9px] uppercase tracking-[0.14em] font-bold text-[#BA2F2F] dark:text-white mt-1 underline underline-offset-2">
                            Upload Proof
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Event Gallery Modal (All Photos + Carousel + Thumbnails) */}
      {galleryEvent && galleryPhotos.length > 0 && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4 sm:p-6 animate-fade-in"
          onClick={() => setGalleryEvent(null)}
        >
          <div
            className="bg-[#FEFDFD] dark:bg-black border border-[#BA2F2F] dark:border-neutral-700 max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 p-5 border-b border-[#BA2F2F]/25 dark:border-neutral-800">
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#BA2F2F] font-bold block mb-0.5">
                  EVENT GALLERY &bull; {galleryEvent.activeIndex + 1} / {galleryPhotos.length}
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#040101] dark:text-white truncate">
                  {galleryEvent.event.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setGalleryEvent(null)}
                className="w-9 h-9 border border-[#BA2F2F] dark:border-neutral-700 flex items-center justify-center text-[#BA2F2F] dark:text-white hover:bg-[#BA2F2F] hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors flex-shrink-0 cursor-pointer"
                aria-label="Close gallery"
              >
                <X size={16} />
              </button>
            </div>

            {/* Main Image Viewer */}
            <div className="p-5 space-y-4">
              <div className="relative bg-black border border-[#BA2F2F]/25 dark:border-neutral-800 flex items-center justify-center min-h-[300px] sm:min-h-[420px]">
                <img
                  src={galleryPhotos[galleryEvent.activeIndex].imageUrl}
                  alt={galleryPhotos[galleryEvent.activeIndex].caption}
                  className="w-full max-h-[60vh] object-contain"
                />

                {galleryPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryEvent((prev) =>
                          prev
                            ? {
                                ...prev,
                                activeIndex:
                                  (prev.activeIndex - 1 + galleryPhotos.length) %
                                  galleryPhotos.length,
                              }
                            : null
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/75 border border-white/25 text-white flex items-center justify-center hover:bg-[#BA2F2F] transition-colors cursor-pointer"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryEvent((prev) =>
                          prev
                            ? {
                                ...prev,
                                activeIndex: (prev.activeIndex + 1) % galleryPhotos.length,
                              }
                            : null
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/75 border border-white/25 text-white flex items-center justify-center hover:bg-[#BA2F2F] transition-colors cursor-pointer"
                      aria-label="Next photo"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Active Caption */}
              <p className="text-xs sm:text-sm uppercase tracking-[0.12em] font-semibold text-[#040101] dark:text-neutral-200 text-center">
                {galleryPhotos[galleryEvent.activeIndex].caption}
              </p>

              {/* Thumbnail Strip (All Photos Visible to Pick) */}
              {galleryPhotos.length > 1 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5 pt-2 border-t border-[#BA2F2F]/20 dark:border-neutral-800">
                  {galleryPhotos.map((photo, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      onClick={() =>
                        setGalleryEvent((prev) =>
                          prev ? { ...prev, activeIndex: pIdx } : null
                        )
                      }
                      className={`relative h-16 sm:h-20 overflow-hidden border-2 transition-all cursor-pointer ${
                        pIdx === galleryEvent.activeIndex
                          ? 'border-[#BA2F2F] dark:border-white scale-[1.02]'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.imageUrl}
                        alt={photo.caption}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Upload Placeholder Modal */}
      <ImageModal
        isOpen={selectedSlot !== null}
        onClose={() => setSelectedSlot(null)}
        title={selectedSlot ? `${selectedSlot.hackathonName} — ${selectedSlot.caption}` : undefined}
      >
        {selectedSlot && (
          <div className="flex flex-col items-center justify-center py-10 gap-4">
            <ImagePlus className="w-12 h-12 text-[#BA2F2F] dark:text-neutral-600" />
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.16em] font-semibold text-[#040101] dark:text-white mb-1">
                Upload Verification Asset
              </p>
              <p className="text-xs text-[#040101]/70 dark:text-neutral-400 max-w-sm">
                Attach proof photo, stage snap, travel ticket, or certificate for{' '}
                <span className="font-semibold text-[#BA2F2F]">{selectedSlot.caption}</span>.
              </p>
            </div>
            <div className="border border-dashed border-[#BA2F2F]/60 dark:border-neutral-700 w-full max-w-md h-40 flex items-center justify-center bg-[#BA2F2F]/5 dark:bg-neutral-950 cursor-pointer hover:border-[#BA2F2F] dark:hover:border-neutral-400 transition-colors">
              <span className="text-xs uppercase tracking-[0.14em] text-[#BA2F2F] dark:text-zinc-500 font-semibold">
                Click to browse or drop file
              </span>
            </div>
            <p className="text-[11px] text-[#040101]/60 dark:text-neutral-600">
              Files are saved to public/assets/events/
            </p>
          </div>
        )}
      </ImageModal>
    </section>
  );
};

export default Hackathons;
