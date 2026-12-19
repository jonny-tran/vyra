import { pricing } from "../data/pricing.ts";
import type { ScreeningSeat } from "./seats.ts";

export function calculateBooking(seats: readonly ScreeningSeat[]) {
  const tickets = seats
    .filter((seat) => seat.status === "selected")
    .map(({ id, priceCategory }) => ({
      seatId: id,
      priceCategory,
      price: pricing.prices[priceCategory],
    }));

  return {
    currency: pricing.currency,
    tickets,
    count: tickets.length,
    total: tickets.reduce((sum, ticket) => sum + ticket.price, 0),
  };
}
