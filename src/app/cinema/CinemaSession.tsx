"use client";

import { useState } from "react";
import { Box, Expand, Eye, LayoutGrid } from "lucide-react";
import { CinemaExperience } from "./CinemaExperience";
import { formatPrice } from "./lib/format";
import { useSeatSelection } from "./hooks/useSeatSelection";
import { MovieSelector } from "./components/MovieSelector";
import { BookingSummary } from "./components/BookingSummary";
import { SeatMap } from "./components/SeatMap";

type Mode = "map" | "seat" | "overview";

export function CinemaSession() {
  const [mode, setMode] = useState<Mode>("map");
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
  const expanded = mode !== "map";
  const activeSeat = mode === "overview" ? null : previewSeat;

  function openView() {
    setMode(previewSeat ? "seat" : "overview");
  }

  return (
    <div
      className={
        expanded
          ? "relative isolate h-[calc(100dvh-73px)]"
          : "mx-auto max-w-[1360px] px-4 pt-6 pb-10 sm:px-10 sm:pt-9"
      }
    >
      <div
        className={
          expanded
            ? "pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-end bg-gradient-to-b from-black/85 px-4 pt-4 pb-12 sm:px-10"
            : "mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-9"
        }
      >
        <h1
          className={
            expanded
              ? "sr-only"
              : "text-[clamp(1.55rem,3vw,2.6rem)] font-semibold tracking-[-0.045em]"
          }
        >
          {expanded
            ? activeSeat
              ? `View from seat ${activeSeat.id}`
              : "3D overview"
            : "Choose your seats"}
        </h1>
        <button
          type="button"
          onClick={() => (expanded ? setMode("map") : openView())}
          className="pointer-events-auto flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-flame/50 bg-[#211411] px-4 text-sm font-medium text-orange-200 hover:border-flame hover:text-white"
        >
          {expanded ? (
            <LayoutGrid size={17} aria-hidden="true" />
          ) : previewSeat ? (
            <Eye size={18} aria-hidden="true" />
          ) : (
            <Box size={18} aria-hidden="true" />
          )}
          {expanded
            ? "Seat map"
            : previewSeat
              ? `View from ${previewSeat.id}`
              : "3D overview"}
        </button>
      </div>
      <div
        className={
          expanded
            ? "h-full"
            : "grid min-w-0 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,30%)] lg:gap-x-10 xl:gap-x-16"
        }
      >
        <div
          className={
            expanded
              ? "h-full"
              : "contents lg:col-start-2 lg:row-start-1 lg:block"
          }
        >
          <div className={expanded ? "hidden" : "order-1"}>
            <MovieSelector
              movie={movie}
              screening={screening}
              onSelect={selectScreening}
            />
          </div>
          {(expanded || previewSeat) && (
            <section
              aria-label="Live cinema view"
              className={
                expanded
                  ? "relative h-full"
                  : "order-3 overflow-hidden rounded-2xl border border-white/10 bg-[#131419] lg:rounded-none lg:border-b-0"
              }
            >
              {previewSeat && (
                <div
                  className={
                    expanded
                      ? "absolute top-4 left-4 z-20 sm:left-10"
                      : "flex items-center justify-between gap-2 px-4 py-2"
                  }
                >
                  <label className="flex min-h-11 items-center gap-2 rounded-full bg-black/65 px-3 text-sm text-orange-200">
                    <Eye aria-hidden="true" size={16} />
                    <select
                      aria-label="3D viewpoint"
                      className="min-h-10 cursor-pointer bg-transparent text-sm font-medium text-white *:bg-zinc-900"
                      value={activeSeat?.id ?? "overview"}
                      onChange={(event) => {
                        const id = event.target.value;
                        if (id === "overview") setMode("overview");
                        else {
                          previewSeatById(id);
                          if (expanded) setMode("seat");
                        }
                      }}
                    >
                      {selectedSeatIds.map((id) => (
                        <option key={id} value={id}>
                          Seat {id}
                        </option>
                      ))}
                      {expanded && <option value="overview">Overview</option>}
                    </select>
                  </label>
                  {!expanded && (
                    <button
                      type="button"
                      onClick={openView}
                      className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-flame hover:text-orange-200"
                    >
                      <Expand size={16} aria-hidden="true" />
                      Full view
                    </button>
                  )}
                </div>
              )}
              <div
                className={
                  expanded ? "h-full" : "relative aspect-video min-h-44"
                }
              >
                <CinemaExperience seat={activeSeat} compact={!expanded} />
              </div>
            </section>
          )}
          <div className={expanded ? "hidden" : "order-4"}>
            <BookingSummary booking={booking} onRemove={toggleSeat} />
          </div>
        </div>
        <div
          className={
            expanded
              ? "hidden"
              : "order-2 min-w-0 lg:col-start-1 lg:row-start-1"
          }
        >
          <SeatMap seats={seats} onToggle={toggleSeat} />
        </div>
        {!expanded && previewSeat && (
          <button
            type="button"
            onClick={openView}
            className="sticky bottom-3 z-10 order-5 flex min-h-12 cursor-pointer items-center justify-between rounded-full border border-flame/40 bg-[#251814] px-5 text-sm shadow-xl lg:hidden [@media(max-height:450px)]:hidden"
          >
            <span>View from {previewSeat.id}</span>
            <strong className="text-flame">{formatPrice(booking.total)}</strong>
          </button>
        )}
      </div>
    </div>
  );
}
