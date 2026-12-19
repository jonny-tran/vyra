import { useRef, useState, type KeyboardEvent } from "react";
import { Check, X } from "lucide-react";
import { seating, tiers } from "../cinema.config";
import { pricing } from "../data/pricing";
import { formatPrice } from "../lib/format";
import { nextSeatIndex } from "../lib/navigation";
import type { ScreeningSeat } from "../lib/seats";
import { SeatLegend } from "./SeatLegend";
import styles from "./SeatMap.module.css";

type SeatMapProps = {
  seats: readonly ScreeningSeat[];
  previewId?: string;
  onToggle: (seatId: string) => void;
};

export function SeatMap({ seats, onToggle, previewId }: SeatMapProps) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const { columns } = seating;

  function navigate(event: KeyboardEvent, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const next = nextSeatIndex(index, event.key, columns, seats.length);
    if (next === null) return;
    event.preventDefault();
    buttons.current[next]?.focus();
  }

  return (
    <section aria-label="Seat map" className="min-w-0">
      <div className={styles.screen}>
        <svg viewBox="0 0 640 40" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M2 35 Q320 -22 638 35"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        Screen
      </div>
      <p id="map-help" className="sr-only">
        Use the arrow keys to move. Home and End go to the first and last seats
        in a row. Press Enter or Space to select or deselect.
      </p>
      <div
        className={styles.scroll}
        role="group"
        aria-label="Seats, front to back"
        aria-describedby="map-help"
      >
        {tiers.map(({ row }) => {
          const start = row * columns;
          const rowSeats = seats.slice(start, start + columns);
          const label = rowSeats[0].row;
          return (
            <div key={label} className={styles.row}>
              <span className={styles.rowLabel} aria-hidden="true">
                {label}
              </span>
              {rowSeats.map((seat, column) => {
                const index = start + column;
                const occupied = seat.status === "occupied";
                const selected = seat.status === "selected";
                const price = formatPrice(pricing.prices[seat.priceCategory]);
                const description = `Seat ${seat.id}, ${seat.status}, ${seat.priceCategory}, ${price}`;
                return (
                  <button
                    key={seat.id}
                    ref={(node) => {
                      buttons.current[index] = node;
                    }}
                    type="button"
                    aria-label={description}
                    aria-pressed={selected}
                    aria-current={seat.id === previewId || undefined}
                    aria-disabled={occupied}
                    tabIndex={active === index ? 0 : -1}
                    onFocus={() => setActive(index)}
                    onKeyDown={(event) => navigate(event, index)}
                    onClick={() => {
                      if (!occupied) onToggle(seat.id);
                    }}
                    className={styles.seat}
                    data-aisle={column === columns / 2 || undefined}
                  >
                    <span
                      className={styles.chair}
                      data-kind={
                        occupied || selected ? seat.status : seat.priceCategory
                      }
                    >
                      {occupied ? (
                        <X size={14} aria-hidden="true" />
                      ) : (
                        <>
                          {seat.number}
                          {selected && (
                            <Check
                              className={styles.tick}
                              size={13}
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                          )}
                        </>
                      )}
                    </span>
                  </button>
                );
              })}
              <span className={styles.rowLabel} aria-hidden="true">
                {label}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-center text-xs text-zinc-400 sm:hidden">
        Swipe sideways for more seats
      </p>
      <SeatLegend />
    </section>
  );
}
