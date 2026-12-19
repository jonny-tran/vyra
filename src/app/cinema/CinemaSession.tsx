"use client";

import { useState } from "react";
import { Brand } from "../landing";
import { useSeatSelection } from "./hooks/useSeatSelection";
import { MovieSelector } from "./components/MovieSelector";
import { BookingSummary } from "./components/BookingSummary";
import { SeatMap } from "./components/SeatMap";
import { LiveView } from "./components/LiveView";
import styles from "./CinemaSession.module.css";

export function CinemaSession() {
  const [expanded, setExpanded] = useState(false);
  const {
    movie,
    screening,
    seats,
    booking,
    selectScreening,
    toggleSeat,
    previewSeat,
    previewSeatById,
    selectedSeatIds,
  } = useSeatSelection();

  return (
    <main className={styles.session}>
      <header
        inert={expanded}
        className="border-b border-white/10 bg-[#0d0e12]"
      >
        <div className={styles.masthead}>
          <Brand href="/" back />
          <MovieSelector
            movie={movie}
            screening={screening}
            onSelect={selectScreening}
          />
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
