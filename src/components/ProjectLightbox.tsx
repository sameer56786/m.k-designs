import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/studioData';
import { SafeImage } from './SafeImage';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  initialFrame?: number;
  onClose: () => void;
}

export function ProjectLightbox({
  project,
  initialFrame = 0,
  onClose,
}: ProjectLightboxProps) {
  const [frameIndex, setFrameIndex] = useState(initialFrame);

  useEffect(() => {
    setFrameIndex(initialFrame);
  }, [project, initialFrame]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && project.frames.length > 1) {
        setFrameIndex((i) => (i + 1) % project.frames.length);
      } else if (e.key === 'ArrowLeft' && project.frames.length > 1) {
        setFrameIndex((i) => (i - 1 + project.frames.length) % project.frames.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeFrame = project.frames[frameIndex] ?? project.frames[0];
  const hasMultiple = project.frames.length > 1;

  const handlePrev = () =>
    setFrameIndex((i) => (i - 1 + project.frames.length) % project.frames.length);
  const handleNext = () =>
    setFrameIndex((i) => (i + 1) % project.frames.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-ink/95 p-3 sm:p-6 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close project gallery"
        className="fixed top-4 right-4 md:top-6 md:right-6 z-20 inline-flex h-11 w-11 items-center justify-center border border-limestone/25 bg-slate-ink/85 text-limestone hover:bg-limestone hover:text-slate-ink transition-colors rounded-xs"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        className="relative grid w-full max-w-[1320px] grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-start max-h-[92vh] overflow-y-auto bg-slate-deep p-4 sm:p-6 md:p-8 rounded-xs"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Main Image & Thumbnails */}
        <div className="lg:col-span-8 space-y-4">
          <div className="relative bg-slate-ink flex items-center justify-center aspect-[3/2] max-h-[64vh] w-full overflow-hidden rounded-xs">
            <SafeImage
              src={activeFrame.src}
              alt={activeFrame.alt}
              loading="eager"
              fallbackTitle={activeFrame.title}
              className="max-h-full max-w-full object-contain"
            />

            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-slate-ink/80 text-limestone border border-limestone/20 hover:bg-brass transition-colors rounded-xs"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-slate-ink/80 text-limestone border border-limestone/20 hover:bg-brass transition-colors rounded-xs"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {hasMultiple && (
            <div
              className="flex gap-2.5 overflow-x-auto pb-1"
              role="tablist"
              aria-label="Project photographs"
            >
              {project.frames.map((frame, idx) => {
                const active = idx === frameIndex;
                return (
                  <button
                    key={frame.src}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFrameIndex(idx)}
                    className={`relative h-16 w-24 shrink-0 overflow-hidden bg-slate-ink transition-opacity rounded-xs ${
                      active
                        ? 'ring-2 ring-brass-light opacity-100'
                        : 'opacity-55 hover:opacity-90'
                    }`}
                  >
                    <SafeImage
                      src={frame.src}
                      alt={frame.title}
                      fallbackTitle={frame.title}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Project Details Sidebar */}
        <div className="lg:col-span-4 text-limestone space-y-6">
          <div>
            <p className="text-xs text-brass-light font-mono-num">
              Project {project.index} ·{' '}
              {String(frameIndex + 1).padStart(2, '0')} /{' '}
              {String(project.frames.length).padStart(2, '0')}
            </p>
            <h3 className="font-display text-3xl md:text-4xl font-medium mt-2 leading-tight">
              {project.title}
            </h3>
            <p className="text-xs text-limestone/65 mt-1.5">
              {project.categoryLabel}
            </p>
          </div>

          <div className="hairline-dark-t pt-4 space-y-1.5">
            <p className="font-display text-xl text-brass-light">
              {activeFrame.title}
            </p>
            <p className="text-sm leading-relaxed text-limestone/85">
              {activeFrame.caption}
            </p>
          </div>

          <div className="hairline-dark-t pt-4 space-y-3">
            {project.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-baseline justify-between gap-4 text-xs"
              >
                <span className="text-limestone/55 shrink-0">{spec.label}</span>
                <span className="text-limestone/90 text-right">{spec.value}</span>
              </div>
            ))}
          </div>

          <p className="hairline-dark-t pt-4 text-xs text-limestone/60">
            {project.credit}
          </p>
        </div>
      </div>
    </div>
  );
}
