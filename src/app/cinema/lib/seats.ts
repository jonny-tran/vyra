import { seats } from "../cinema.config.ts";
import { pricing, type PriceCategory } from "../data/pricing.ts";
import type { Screening } from "../data/movies.ts";

type Seat = (typeof seats)[number] & { priceCategory: PriceCategory };
export type SeatStatus = "available" | "occupied" | "selected";
export type ScreeningSeat = Seat & { status: SeatStatus };

const { rows, firstSeat, lastSeat } = pricing.premium;
const layout: readonly Seat[] = seats.map((seat) => ({
  ...seat,
  priceCategory:
    rows.includes(seat.row) &&
    seat.number >= firstSeat &&
    seat.number <= lastSeat
      ? "premium"
      : "standard",
}));

const seatsById = new Map(layout.map((seat) => [seat.id, seat]));

export function findSeat(id: string) {
  return seatsById.get(id);
}

export function getScreeningSeats(
  screening: Screening,
  selectedSeatIds: readonly string[],
): ScreeningSeat[] {
  const selected = new Set(selectedSeatIds);
  const occupied = new Set(screening.occupiedSeatIds);
  return layout.map((seat) => ({
    ...seat,
    status: occupied.has(seat.id)
      ? "occupied"
      : selected.has(seat.id)
        ? "selected"
        : "available",
  }));
}
