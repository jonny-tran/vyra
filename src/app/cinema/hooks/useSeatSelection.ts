"use client";

import { useReducer } from "react";
import { movies, screenings } from "../data/movies";
import { calculateBooking } from "../lib/booking";
import { getScreeningSeats } from "../lib/seats";
import { initialSelection, selectionReducer } from "../lib/selection";

export function useSeatSelection() {
  const [state, dispatch] = useReducer(
    selectionReducer,
    undefined,
    initialSelection,
  );
  const screening = screenings.find(({ id }) => id === state.screeningId);
  const movie = movies.find(({ id }) => id === screening?.movieId);
  if (!screening || !movie) throw new Error("Missing mock screening or movie");

  const seats = getScreeningSeats(screening, state.selectedSeatIds);
  return {
    movie,
    screening,
    seats,
    selectedSeatIds: state.selectedSeatIds,
    previewSeat: seats.find(({ id }) => id === state.previewSeatId) ?? null,
    booking: calculateBooking(seats),
    selectScreening: (screeningId: string) =>
      dispatch({ type: "screening", screeningId }),
    toggleSeat: (seatId: string) => dispatch({ type: "toggle", seatId }),
    previewSeatById: (seatId: string) => dispatch({ type: "preview", seatId }),
  };
}
