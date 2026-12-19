import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Expand } from "lucide-react";
import { CinemaExperience } from "../CinemaExperience";
import { formatPrice } from "../lib/format";
import type { ScreeningSeat } from "../lib/seats";
import styles from "../CinemaSession.module.css";

import type { Movie } from "../data/catalog";
type LiveViewProps = {
  movie: Movie;
  expanded: boolean;
  onExpand: (value: boolean) => void;
  seat: ScreeningSeat | null;
  ids: readonly string[];
  onPreview: (id: string) => void;
  total: number;
};

export function LiveView({
  movie,
  expanded,
  onExpand,
  seat,
  ids,
  onPreview,
  total,
}: LiveViewProps) {
  const [overview, setOverview] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const active = expanded && overview ? null : seat;
  const label = active ? `Seat ${active.id}` : "Overview";

  const currentChoice = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    currentChoice.current?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }, [expanded, active?.id]);

  function resize() {
    setOverview(false);
    onExpand(!expanded);
    toggle.current?.focus({ preventScroll: true });
  }

  return (
    <section className={styles.preview} aria-label="Live 3D view">
      <div
        className={expanded ? styles.immersive : styles.viewport}
        onKeyDown={(event) => {
          if (expanded && event.key === "Escape") resize();
        }}
      >
        <div className={styles.toolbar}>
          <button
            type="button"
            ref={toggle}
            onClick={resize}
            className={styles.expand}
            aria-label={
              expanded
                ? "Back to seat map"
                : `Expand 3D view: ${label}, watch trailer`
            }
            title={expanded ? "Back to seat map (Esc)" : "Watch trailer in 3D"}
            aria-expanded={expanded}
          >
            {expanded ? (
              <>
                <ArrowLeft size={17} aria-hidden="true" />
                Seat map
              </>
            ) : (
              <>
                {" "}
                <Expand size={16} aria-hidden="true" />
                Trailer
              </>
            )}
          </button>
          {expanded && ids.length > 0 ? (
            <div role="group" aria-label="Viewpoint" className={styles.choices}>
              <button aria-pressed={!active} onClick={() => setOverview(true)}>
                Overview
              </button>
              {ids.map((id) => (
                <button
                  key={id}
                  ref={id === active?.id ? currentChoice : null}
                  aria-pressed={id === active?.id}
                  onClick={() => {
                    setOverview(false);
                    onPreview(id);
                  }}
                >
                  {id}
                </button>
              ))}
            </div>
          ) : (
            <span className={styles.live} aria-live="polite">
              <span aria-hidden="true" />
              Live · {label}
            </span>
          )}
        </div>
        <CinemaExperience movie={movie} seat={active} compact={!expanded} />
      </div>
      {!expanded && (
        <div className={styles.mobileTotal}>
          <span>
            {ids.length
              ? `${ids.length} ${ids.length === 1 ? "ticket" : "tickets"}`
              : "Select a seat to preview"}
          </span>
          <strong>{formatPrice(total)}</strong>
        </div>
      )}
    </section>
  );
}
