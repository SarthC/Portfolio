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
  Grid,
  ZoomIn,
} from 'lucide-react';
import { hackathons } from '../data/portfolioData';
import type { HackathonEvent } from '../data/portfolioData';
import ImageModal from './ui/ImageModal';

const STACK_TRANSFORMS = [
  'rotate-[-6deg] -translate-x-2 translate-y-1 group-hover:rotate-[-11deg] group-hover:-translate-x-4',
  'rotate-[5deg] translate-x-2 translate-y-0.5 group-hover:rotate-[10deg] group-hover:translate-x-4',
  'rotate-[-2deg] -translate-x-0.5 group-hover:rotate-[-4deg] group-hover:-translate-x-1.5',
  'rotate-0 group-hover:scale-[1.03]',
];

const firstFourHackathons = hackathons.slice(0, 4);
const firstFourHackathonIds = new Set(firstFourHackathons.map((hack) => hack.id));
const aiBoomiHackathon = hackathons.find((hack) => hack.id === 'aiboomi-2026');
const orderedHackathons = [
  ...firstFourHackathons,
  ...(aiBoomiHackathon && !firstFourHackathonIds.has(aiBoomiHackathon.id)
    ? [aiBoomiHackathon]
    : []),
  ...hackathons.filter(
    (hack) =>
      !firstFourHackathonIds.has(hack.id) && hack.id !== aiBoomiHackathon?.id
  ),
];

const Hackathons: React.FC = () => {
  const [showAllHackathons, setShowAllHackathons] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<{
    hackathonName: string;
    caption: string;
  } | null>(null);

  const [galleryEvent, setGalleryEvent] = useState<HackathonEvent | null>(null);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [mobileDetailEvent, setMobileDetailEvent] = useState<HackathonEvent | null>(null);

  const galleryPhotos =
    galleryEvent?.mediaSlots.filter((slot) => Boolean(slot.imageUrl)) || [];
  const visibleHackathons = showAllHackathons
    ? orderedHackathons
    : orderedHackathons.slice(0, 5);
  const remainingHackathonCount = orderedHackathons.length - visibleHackathons.length;

  const openGallery = (event: HackathonEvent, startZoomedIndex: number | null = null) => {
    setGalleryEvent(event);
    setSelectedPhotoIndex(startZoomedIndex);
  };

  const closeGallery = () => {
    setGalleryEvent(null);
    setSelectedPhotoIndex(null);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!galleryEvent) return;
      if (e.key === 'Escape') {
        if (selectedPhotoIndex !== null && galleryPhotos.length > 1) {
          setSelectedPhotoIndex(null);
        } else {
          closeGallery();
        }
      } else if (
        e.key === 'ArrowRight' &&
        selectedPhotoIndex !== null &&
        galleryPhotos.length > 1
      ) {
        setSelectedPhotoIndex((prev) =>
          prev !== null ? (prev + 1) % galleryPhotos.length : 0
        );
      } else if (
        e.key === 'ArrowLeft' &&
        selectedPhotoIndex !== null &&
        galleryPhotos.length > 1
      ) {
        setSelectedPhotoIndex((prev) =>
          prev !== null
            ? (prev - 1 + galleryPhotos.length) % galleryPhotos.length
            : 0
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
  }, [galleryEvent, selectedPhotoIndex, galleryPhotos.length]);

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
          {visibleHackathons.map((hack, idx) => {
            const realPhotos = hack.mediaSlots.filter((slot) => Boolean(slot.imageUrl));
            const stackPreview = realPhotos.slice(0, 4).reverse();
            const previewPhoto = realPhotos[0];

            return (
              <React.Fragment key={hack.id}>
              <article className="md:hidden grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 border border-[#BA2F2F] dark:border-neutral-800 bg-[#FEFDFD] dark:bg-black p-3">
                {previewPhoto ? (
                  <img
                    src={previewPhoto.imageUrl}
                    alt=""
                    className="w-[5.5rem] h-[5.5rem] object-cover border border-[#BA2F2F]/30 dark:border-neutral-800"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-[5.5rem] h-[5.5rem] flex items-center justify-center bg-[#BA2F2F]/5 dark:bg-neutral-950 border border-[#BA2F2F]/30 dark:border-neutral-800">
                    <ImagePlus size={20} className="text-[#BA2F2F] dark:text-neutral-500" />
                  </div>
                )}
                <div className="min-w-0 flex flex-col items-start justify-center">
                  <h3 className="w-full font-heading text-sm font-semibold tracking-tight text-[#040101] dark:text-white truncate">
                    {hack.name}
                  </h3>
                  <p className="w-full text-[10px] text-[#040101]/70 dark:text-neutral-400 truncate mb-2">
                    {hack.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMobileDetailEvent(hack)}
                    className="inline-flex items-center gap-1.5 bg-[#BA2F2F] text-white px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-wider"
                  >
                    <Images size={11} />
                    Details &amp; Photos
                  </button>
                </div>
              </article>

              <div className="hidden md:flex border border-[#BA2F2F] dark:border-neutral-800 bg-[#FEFDFD] dark:bg-black p-6 sm:p-8 flex-col justify-between">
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

                {/* Media Gallery: Compact Stacked Photo Deck */}
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] font-semibold text-[#BA2F2F] dark:text-neutral-500 mb-3 block">
                    DOCUMENTATION &amp; PROOF GALLERY
                  </span>

                  {realPhotos.length > 0 ? (
                    <div
                      onClick={() => openGallery(hack, realPhotos.length === 1 ? 0 : null)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openGallery(hack, realPhotos.length === 1 ? 0 : null);
                        }
                      }}
                      className="group flex flex-col sm:flex-row items-center gap-5 p-4 border border-[#BA2F2F]/30 dark:border-neutral-800 bg-[#BA2F2F]/[0.03] dark:bg-neutral-950/60 hover:border-[#BA2F2F] dark:hover:border-neutral-500 transition-colors cursor-pointer"
                    >
                      {/* Tightly Stacked Photos */}
                      <div className="relative w-36 h-28 flex-shrink-0">
                        {stackPreview.map((photo, sIdx) => {
                          const styleIdx =
                            STACK_TRANSFORMS.length - stackPreview.length + sIdx;
                          return (
                            <div
                              key={photo.imageUrl}
                              className={`absolute inset-0 rounded-md overflow-hidden border-2 border-white/80 dark:border-neutral-700 shadow-md bg-black transition-all duration-300 ease-out ${
                                STACK_TRANSFORMS[Math.max(0, styleIdx)]
                              }`}
                              style={{ zIndex: sIdx + 1 }}
                            >
                              <img
                                src={photo.imageUrl}
                                alt={photo.caption}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          );
                        })}

                        {/* Hover Overlay Button on Stack */}
                        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-md bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#BA2F2F] text-white text-[10px] font-bold uppercase tracking-[0.14em] shadow-lg">
                            <Images size={12} />
                            View Images
                          </span>
                        </div>
                      </div>

                      {/* Compact Photo Info */}
                      <div className="flex-1 min-w-0 text-center sm:text-left">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#040101] dark:text-white">
                          {realPhotos.length} Event {realPhotos.length === 1 ? 'Photo' : 'Photos'}
                        </p>
                        <p className="text-[11px] text-[#040101]/70 dark:text-neutral-400 mt-1 line-clamp-1">
                          {realPhotos[0].caption}
                        </p>
                        <p className="text-[10px] uppercase tracking-[0.12em] text-[#BA2F2F] dark:text-neutral-400 mt-2 font-semibold">
                          Hover &amp; click stack to view all
                        </p>
                      </div>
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
              </React.Fragment>
            );
          })}
          {remainingHackathonCount > 0 && (
            <div className="flex min-h-[220px] items-center justify-center border border-[#BA2F2F]/40 bg-[#BA2F2F]/[0.04] p-4 dark:bg-[#BA2F2F]/[0.08]">
              <button
                type="button"
                onClick={() => setShowAllHackathons(true)}
                className="border border-[#BA2F2F] bg-[#BA2F2F] px-6 py-4 text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-transparent hover:text-[#BA2F2F] dark:hover:border-white dark:hover:bg-white dark:hover:text-black sm:text-base"
                aria-expanded={showAllHackathons}
              >
                Want to see more events? Click here.
              </button>
            </div>
          )}
        </div>
      </div>

      <ImageModal
        isOpen={mobileDetailEvent !== null}
        onClose={() => setMobileDetailEvent(null)}
        title={mobileDetailEvent?.name}
      >
        {mobileDetailEvent && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] uppercase tracking-wider text-[#BA2F2F] dark:text-neutral-400">
              <span>{mobileDetailEvent.date}</span>
              <span>{mobileDetailEvent.location}</span>
              {mobileDetailEvent.achievement && (
                <span className="font-semibold">{mobileDetailEvent.achievement}</span>
              )}
            </div>
            <p className="text-xs leading-relaxed text-[#040101]/80 dark:text-neutral-300">
              {mobileDetailEvent.description}
            </p>
            {(mobileDetailEvent.teamName || mobileDetailEvent.projectShowcased) && (
              <div className="space-y-1 border-t border-[#BA2F2F]/20 dark:border-neutral-800 pt-3 text-[10px] uppercase tracking-wider">
                {mobileDetailEvent.teamName && (
                  <p>
                    <span className="text-[#BA2F2F]">Team:</span> {mobileDetailEvent.teamName}
                  </p>
                )}
                {mobileDetailEvent.projectShowcased && (
                  <p>
                    <span className="text-[#BA2F2F]">Project:</span> {mobileDetailEvent.projectShowcased}
                  </p>
                )}
              </div>
            )}
            {mobileDetailEvent.mediaSlots.some((slot) => Boolean(slot.imageUrl)) ? (
              <button
                type="button"
                onClick={() => {
                  const event = mobileDetailEvent;
                  setMobileDetailEvent(null);
                  openGallery(event);
                }}
                className="w-full border border-[#BA2F2F]/30 dark:border-neutral-800 text-left"
              >
                <img
                  src={mobileDetailEvent.mediaSlots.find((slot) => slot.imageUrl)?.imageUrl}
                  alt=""
                  className="w-full aspect-video object-cover"
                />
                <span className="block p-3 text-[10px] font-semibold uppercase tracking-wider text-[#BA2F2F] dark:text-neutral-300">
                  View all event photos
                </span>
              </button>
            ) : (
              <p className="border border-dashed border-[#BA2F2F]/30 dark:border-neutral-800 p-3 text-[10px] text-[#040101]/60 dark:text-neutral-400">
                No event photos are available yet.
              </p>
            )}
          </div>
        )}
      </ImageModal>

      {/* Event Gallery Modal (Grid View + Click-to-Zoom) */}
      {galleryEvent && galleryPhotos.length > 0 && (
        <div
          className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in"
          onClick={closeGallery}
        >
          <div
            className="bg-[#FEFDFD] dark:bg-black border border-[#BA2F2F] dark:border-neutral-700 max-w-6xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-[#FEFDFD] dark:bg-black flex items-center justify-between gap-4 p-5 border-b border-[#BA2F2F]/25 dark:border-neutral-800">
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#BA2F2F] font-bold block mb-0.5">
                  {selectedPhotoIndex !== null
                    ? `PHOTO ${selectedPhotoIndex + 1} / ${galleryPhotos.length}`
                    : `ALL ${galleryPhotos.length} EVENT PHOTOS — CLICK ANY TO ZOOM`}
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#040101] dark:text-white truncate">
                  {galleryEvent.name}
                </h3>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {selectedPhotoIndex !== null && galleryPhotos.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setSelectedPhotoIndex(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#BA2F2F] dark:border-neutral-700 text-[#BA2F2F] dark:text-white text-[11px] font-bold uppercase tracking-[0.14em] hover:bg-[#BA2F2F] hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
                  >
                    <Grid size={13} />
                    <span>All Photos</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeGallery}
                  className="w-9 h-9 border border-[#BA2F2F] dark:border-neutral-700 flex items-center justify-center text-[#BA2F2F] dark:text-white hover:bg-[#BA2F2F] hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
                  aria-label="Close gallery"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Modal Body: Clean Grid of All Photos OR Zoomed Single Photo */}
            <div className="p-5 sm:p-6">
              {selectedPhotoIndex === null ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {galleryPhotos.map((photo, pIdx) => (
                    <button
                      key={photo.imageUrl}
                      type="button"
                      onClick={() => setSelectedPhotoIndex(pIdx)}
                      className="group relative border border-[#BA2F2F]/30 dark:border-neutral-800 bg-black overflow-hidden text-left cursor-pointer hover:border-[#BA2F2F] dark:hover:border-white transition-all"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-950">
                        <img
                          src={photo.imageUrl}
                          alt={photo.caption}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-3 bg-[#FEFDFD] dark:bg-neutral-950 border-t border-[#BA2F2F]/20 dark:border-neutral-800 flex items-center justify-between gap-2">
                        <span className="text-[11px] uppercase tracking-[0.08em] font-semibold text-[#040101] dark:text-neutral-200 line-clamp-1">
                          {photo.caption}
                        </span>
                        <ZoomIn
                          size={14}
                          className="text-[#BA2F2F] dark:text-neutral-400 flex-shrink-0 group-hover:scale-110 transition-transform"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-full flex items-center justify-center bg-black border border-[#BA2F2F]/25 dark:border-neutral-800">
                    <img
                      src={galleryPhotos[selectedPhotoIndex].imageUrl}
                      alt={galleryPhotos[selectedPhotoIndex].caption}
                      className="max-w-full max-h-[68vh] object-contain"
                    />

                    {galleryPhotos.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedPhotoIndex(
                              (selectedPhotoIndex - 1 + galleryPhotos.length) %
                                galleryPhotos.length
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
                            setSelectedPhotoIndex(
                              (selectedPhotoIndex + 1) % galleryPhotos.length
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

                  <p className="text-xs sm:text-sm uppercase tracking-[0.14em] text-[#040101] dark:text-white font-semibold text-center">
                    {galleryPhotos[selectedPhotoIndex].caption}
                  </p>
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
