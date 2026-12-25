import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { StudioPhoto } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface LightboxProps {
  photos: StudioPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onChangeIndex]);

  if (!isOpen || !activePhoto || activeIndex === null) {
    return null;
  }

  const handlePrev = () =>
    onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
  const handleNext = () => onChangeIndex((activeIndex + 1) % photos.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-ink/95 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
        className="fixed top-4 right-4 md:top-6 md:right-6 z-10 inline-flex h-11 w-11 items-center justify-center border border-limestone/25 bg-slate-ink/80 text-limestone hover:bg-limestone hover:text-slate-ink transition-colors rounded-xs"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        className="relative grid w-full max-w-[1280px] grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center max-h-[90vh] overflow-y-auto bg-slate-deep p-4 md:p-8 rounded-xs"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lg:col-span-8 relative bg-slate-ink flex items-center justify-center">
          <SafeImage
            src={activePhoto.src}
            alt={activePhoto.alt}
            loading="eager"
            fallbackTitle={activePhoto.title}
            className="max-h-[68vh] w-full object-contain"
          />

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-slate-ink/75 text-limestone border border-limestone/20 hover:bg-brass transition-colors rounded-xs"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-slate-ink/75 text-limestone border border-limestone/20 hover:bg-brass transition-colors rounded-xs"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="lg:col-span-4 text-limestone space-y-6">
          <div>
            <p className="text-xs text-brass-light font-mono-num">
              {activePhoto.index} / 0{photos.length} · {activePhoto.discipline}
            </p>
            <h3 className="font-display text-3xl md:text-4xl font-medium mt-2 leading-tight">
              {activePhoto.title}
            </h3>
            <p className="text-xs text-limestone/65 mt-1">{activePhoto.zone}</p>
          </div>

          <p className="text-sm leading-relaxed text-limestone/85">
            {activePhoto.summary}
          </p>

          <div className="hairline-dark-t pt-5 space-y-3">
            {activePhoto.details.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-4 text-xs"
              >
                <span className="text-limestone/60 shrink-0">{item.label}</span>
                <span className="text-limestone/90 text-right">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="hairline-dark-t pt-5">
            <p className="text-xs text-limestone/60 mb-2">Key Finishes</p>
            <p className="text-xs leading-relaxed text-limestone/90">
              {activePhoto.materials.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
