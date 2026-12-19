import { useEffect, useRef, useState } from "react";
import { ExternalLink, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { trailerId, type Movie } from "../data/catalog";
import { loadYouTube, type Player } from "../lib/youtube";

export function TrailerControls({
  screen,
  movie,
}: {
  screen: HTMLDivElement;
  movie: Movie;
}) {
  const player = useRef<Player | null>(null);
  const [status, setStatus] = useState<
    "loading" | "playing" | "paused" | "error"
  >("loading");
  const [muted, setMuted] = useState(true);
  const videoId = trailerId(movie.trailer_url);

  useEffect(() => {
    let disposed = false;
    function fail() {
      if (disposed) return;
      dispose();
      setStatus("error");
    }
    const timeout = window.setTimeout(fail, 20000);
    function dispose() {
      disposed = true;
      window.clearTimeout(timeout);
      player.current?.destroy();
      player.current = null;
      screen.replaceChildren();
    }
    function pauseWhenHidden() {
      if (document.hidden) player.current?.pauseVideo?.();
    }
    document.addEventListener("visibilitychange", pauseWhenHidden);
    loadYouTube()
      .then((api) => {
        if (disposed || !videoId) return;
        // The API replaces this disposable node with its iframe.
        const mount = document.createElement("div");
        screen.append(mount);
        player.current = new api.Player(mount, {
          videoId,
          width: 960,
          height: 540,
          playerVars: {
            playsinline: 1,
            controls: 0,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady({ target }) {
              if (disposed) return;
              window.clearTimeout(timeout);
              target.getIframe().tabIndex = -1;
              target.mute();
              setStatus("paused");
              if (
                !document.hidden &&
                !window.matchMedia("(prefers-reduced-motion: reduce)").matches
              )
                target.playVideo();
            },
            onStateChange({ data }) {
              if (disposed) return;
              if (data === 1) setStatus("playing");
              if (data === 2 || data === 0) setStatus("paused");
            },
            onAutoplayBlocked() {
              if (!disposed) setStatus("paused");
            },
            onError: fail,
          },
        });
      })
      .catch(fail);
    return () => {
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      dispose();
    };
  }, [screen, videoId]);

  const playing = status === "playing";
  const controlClass =
    "grid size-11 cursor-pointer place-items-center rounded-full hover:text-flame";
  return (
    <div className="pointer-events-auto flex items-center rounded-full border border-white/25 bg-black/60 px-1 text-sm backdrop-blur">
      {status === "loading" ? (
        <span role="status" className="px-3">
          Loading trailer…
        </span>
      ) : status === "error" ? (
        <span role="status" className="pl-3">
          Watch on YouTube
        </span>
      ) : (
        <>
          <button
            className={controlClass}
            aria-label={playing ? "Pause trailer" : "Play trailer"}
            onClick={() =>
              playing
                ? player.current?.pauseVideo()
                : player.current?.playVideo()
            }
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            className={controlClass}
            aria-label={muted ? "Unmute trailer" : "Mute trailer"}
            onClick={() => {
              if (muted) player.current?.unMute();
              else player.current?.mute();
              setMuted(!muted);
            }}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </>
      )}
      <a
        className={controlClass}
        aria-label="Watch trailer on YouTube"
        title="Watch trailer on YouTube"
        href={movie.trailer_url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <ExternalLink size={16} />
      </a>
    </div>
  );
}
