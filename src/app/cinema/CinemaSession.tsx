"use client";

import { useState } from "react";
import { Brand } from "../landing";
import { useSeatSelection } from "./hooks/useSeatSelection";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Movie } from "./data/catalog";
import { Poster } from "./components/Poster";
import { BookingSummary } from "./components/BookingSummary";
import { SeatMap } from "./components/SeatMap";
import { LiveView } from "./components/LiveView";
import styles from "./CinemaSession.module.css";

export function CinemaSession({ movie }: { movie: Movie }) {
  const [expanded, setExpanded] = useState(false);
  const {
    seats,
    booking,
    toggleSeat,
    previewSeat,
    previewSeatById,
    selectedSeatIds,
  } = useSeatSelection(movie.id);

  return (
    <main className={styles.session}>
      <header
        inert={expanded}
        className="border-b border-white/10 bg-[#0d0e12]"
      >
        <div className={styles.masthead}>
          <Brand href="/" back />
          <section
            aria-label="Screening"
            className="flex min-w-0 flex-1 items-center justify-between gap-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative h-16 w-11 shrink-0 overflow-hidden rounded-md">
                <Poster movie={movie} />
              </div>
              <div>
                <h2
                  lang="vi"
                  className="line-clamp-2 text-sm font-semibold tracking-tight sm:text-lg"
                >
                  {movie.title}
                </h2>
                <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
                  {movie.rating} · {movie.duration_minutes} min ·{" "}
                  <span lang="vi">{movie.genre.split(",")[0]}</span>
                </p>
              </div>
            </div>
            <Link
              href="/cinema"
              className="flex min-h-11 shrink-0 items-center gap-2 text-sm text-zinc-200"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Now showing
            </Link>
          </section>
        </div>
      </header>
      <div className={styles.layout}>
        <div inert={expanded} className={styles.map}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 sm:mb-7">
            <h1 className="text-[clamp(1.4rem,2.45vw,2.3rem)] font-semibold leading-tight tracking-[-.045em]">
              Choose your seats
            </h1>
            <span className="text-xs text-zinc-400 sm:text-sm">
              {seats.filter((seat) => seat.status === "available").length}{" "}
              available
            </span>
          </div>
          <SeatMap
            previewId={previewSeat?.id}
            seats={seats}
            onToggle={toggleSeat}
          />
        </div>
        <div className={styles.sidebar}>
          <LiveView
            movie={movie}
            expanded={expanded}
            onExpand={setExpanded}
            seat={previewSeat}
            ids={selectedSeatIds}
            onPreview={previewSeatById}
            total={booking.total}
          />
          <div className={styles.tickets} inert={expanded}>
            <BookingSummary
              booking={booking}
              onRemove={toggleSeat}
              onPreview={previewSeatById}
              activeId={previewSeat?.id}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
