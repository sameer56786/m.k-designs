import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/studioData';
import { SafeImage } from './SafeImage';

export function ElevationCompare() {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, ratio));
    setPosition(Math.round(clamped * 10) / 10);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-limestone/65">
          Drag the divider or use arrow keys to compare sketch and finished facade
        </p>

        <div
          className="inline-flex items-center gap-1 bg-slate-deep p-1 rounded-xs"
          role="group"
          aria-label="Comparison view presets"
        >
          {[
            { label: 'Concept Sketch', value: 100 },
            { label: 'Split View', value: 50 },
            { label: 'Finished Facade', value: 0 },
          ].map((preset) => {
            const isActive = Math.abs(position - preset.value) < 3;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPosition(preset.value)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 rounded-xs ${
                  isActive
                    ? 'bg-limestone text-slate-ink'
                    : 'text-limestone/75 hover:text-limestone'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full aspect-[3/2] overflow-hidden bg-slate-ink select-none cursor-ew-resize touch-none rounded-xs"
      >
        {/* Base layer: Completed exterior render cropped cleanly to facade band */}
        <SafeImage
          src={STUDIO_IMAGES.exterior}
          alt="Finished exterior render of M.K Designs studio facade"
          loading="eager"
          fallbackTitle="Finished Facade"
          className="absolute inset-0 h-full w-full object-cover object-[50%_62%] pointer-events-none"
        />

        {/* Overlay layer: Concept elevation sketch clipped to slider position */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SafeImage
            src={STUDIO_IMAGES.sketch}
            alt="Hand-drawn concept elevation sketch of M.K Designs studio facade"
            loading="eager"
            fallbackTitle="Concept Sketch"
            className="h-full w-full object-cover object-[50%_54%] scale-[1.02]"
          />
        </div>

        {/* Contrast-safe subtle bottom scrim labels */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 md:px-6 pb-4 pt-12 text-xs text-limestone">
          <span
            className={`transition-opacity duration-150 ${
              position > 12 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Concept Elevation Sketch
          </span>
          <span
            className={`transition-opacity duration-150 ${
              position < 88 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Finished Studio Facade
          </span>
        </div>

        {/* Divider line and accessible handle */}
        <div
          className="absolute inset-y-0 z-10 w-px bg-limestone/90 pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div
            role="slider"
            tabIndex={0}
            aria-label="Compare concept sketch and finished studio facade"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            onKeyDown={handleKeyDown}
            className="pointer-events-auto absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-slate-ink text-limestone border border-brass-light shadow-lg transition-transform duration-150 hover:scale-105 cursor-ew-resize"
          >
            <MoveHorizontal className="w-4 h-4" strokeWidth={1.75} />
          </div>
        </div>
      </div>
    </div>
  );
}
