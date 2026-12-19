import type { ReactNode } from "react";
import {
  LoaderCircle,
  Hand,
  Mouse,
  Orbit,
  RotateCcw,
  ZoomIn,
} from "lucide-react";

export function LoadingScene() {
  return (
    <div
      role="status"
      className="pointer-events-none absolute inset-0 grid place-content-center bg-[#08090d]"
    >
      <div className="flex items-center gap-3 text-sm">
        <LoaderCircle
          aria-hidden="true"
          className="text-flame motion-safe:animate-spin"
        />
        Loading cinema…
      </div>
    </div>
  );
}

export function CinemaOverlay({
  onReset,
  playback,
  seated,
}: {
  onReset: () => void;
  playback: ReactNode;
  seated: boolean;
}) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center justify-between gap-4 bg-gradient-to-t from-black/95 to-transparent px-4 pt-16 pb-6 lg:flex-row sm:px-10 sm:pb-8">
      <div className="flex items-center gap-2 text-[11px] sm:gap-4 sm:text-xs text-zinc-200 md:gap-7 md:text-sm">
        <span className="flex items-center gap-2">
          <Orbit className="text-flame" size={17} aria-hidden="true" />
          {seated ? "Drag or use arrow keys to look around" : "Drag to rotate"}
        </span>
        {!seated && (
          <>
            <span className="flex items-center gap-2">
              <ZoomIn className="text-flame" size={17} aria-hidden="true" />
              <span className="pointer-coarse:hidden">Scroll to zoom</span>
              <span className="hidden pointer-coarse:inline">
                Pinch to zoom
              </span>
            </span>
            <span className="flex items-center gap-2">
              <Mouse
                className="text-flame pointer-coarse:hidden"
                size={17}
                aria-hidden="true"
              />
              <Hand
                className="hidden text-flame pointer-coarse:inline"
                size={17}
                aria-hidden="true"
              />
              <span className="pointer-coarse:hidden">
                Right-drag or arrows to pan
              </span>
              <span className="hidden pointer-coarse:inline">
                Two-finger pan
              </span>
            </span>
          </>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {playback}
        <button
          onClick={onReset}
          className="pointer-events-auto flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-black/50 px-5 text-sm hover:border-flame hover:text-flame"
        >
          <RotateCcw size={16} aria-hidden="true" />
          <span className="max-sm:sr-only">Reset view</span>
        </button>
      </div>
    </div>
  );
}
