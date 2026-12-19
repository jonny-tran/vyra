"use client";

import { useReducer } from "react";
import { mockScreening } from "../data/movies";
import { calculateBooking } from "../lib/booking";
import { getScreeningSeats } from "../lib/seats";
import { initialSelection, selectionReducer } from "../lib/selection";

export function useSeatSelection(movieId: string) {
  const [state, dispatch] = useReducer(selectionReducer, movieId, (id) =>
    initialSelection(mockScreening(id)),
  );
  const { screening } = state;
  const seats = getScreeningSeats(screening, state.selectedSeatIds);
  return {
    seats,
    selectedSeatIds: state.selectedSeatIds,
    previewSeat: seats.find(({ id }) => id === state.previewSeatId) ?? null,
    booking: calculateBooking(seats),
    toggleSeat: (seatId: string) => dispatch({ type: "toggle", seatId }),
    previewSeatById: (seatId: string) => dispatch({ type: "preview", seatId }),
  };
}
