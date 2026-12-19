import { Canvas } from "@react-three/fiber";
import { useRef, useState, Suspense, useEffect } from "react";
import { overview } from "./cinema.config";
import { CameraRig, type ViewControls } from "./components/CameraRig";
import type { ScreeningSeat } from "./lib/seats";
import { CinemaOverlay, LoadingScene } from "./components/CinemaOverlay";
import type { Movie } from "./data/catalog";
import { CinemaScreen } from "./components/CinemaScreen";
import { TrailerControls } from "./components/TrailerControls";
import { CinemaRoom } from "./components/CinemaRoom";
import { CinemaLighting } from "./components/CinemaLighting";

function SceneReady({ setReady }: { setReady: (ready: boolean) => void }) {
  useEffect(() => {
    setReady(true);
  }, [setReady]);
  return null;
}

export default function CinemaCanvas({
  onContextLost,
  seat,
  compact,
  movie,
}: {
  movie: Movie;
  seat: ScreeningSeat | null;
  compact: boolean;
  onContextLost: () => void;
}) {
  const controls = useRef<ViewControls>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const [screen, setScreen] = useState<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);
  return (
    <>
      <Canvas
        role="region"
        tabIndex={0}
        className="isolate focus-visible:-outline-offset-4"
        aria-label={
          seat
            ? `View from seat ${seat.id}. Drag or use arrow keys to look around.`
            : "3D cinema. Arrow keys to pan, W A S D to rotate, plus and minus to zoom."
        }
        onKeyDown={(event) => controls.current?.key(event)}
        onPointerDown={(event) => {
          if (!seat || !event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
          };
        }}
        onPointerMove={(event) => {
          const previous = drag.current;
          if (!seat || previous?.id !== event.pointerId) return;
          const scale = 2.2 / Math.max(320, event.currentTarget.clientHeight);
          controls.current?.look(
            (event.clientX - previous.x) * scale,
            (event.clientY - previous.y) * scale,
          );
          previous.x = event.clientX;
          previous.y = event.clientY;
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
        style={seat ? { cursor: "grab", touchAction: "none" } : undefined}
        flat
        frameloop="demand"
        dpr={[1, 1.5]}
        camera={{ position: overview.position, fov: 43, near: 0.05, far: 60 }}
        ref={(canvas) => {
          if (!canvas) return;
          canvas.addEventListener("webglcontextlost", onContextLost);
          return () =>
            canvas.removeEventListener("webglcontextlost", onContextLost);
        }}
      >
        <Suspense fallback={null}>
          <CinemaLighting />
          <CinemaRoom />
          <CinemaScreen movie={movie} onScreen={setScreen} />
          <CameraRig seat={seat} ref={controls} />
          <SceneReady setReady={setReady} />
        </Suspense>
      </Canvas>
      {!ready ? (
        <LoadingScene />
      ) : (
        !compact && (
          <CinemaOverlay
            playback={
              screen && <TrailerControls screen={screen} movie={movie} />
            }
            seated={!!seat}
            onReset={() => controls.current?.reset()}
          />
        )
      )}
    </>
  );
}
