import { screenings } from "../data/movies.ts";
import { findSeat } from "./seats.ts";

export type SelectionState = {
  screeningId: string;
  selectedSeatIds: readonly string[];
  previewSeatId: string | null;
};

type SelectionAction =
  | { type: "screening"; screeningId: string }
  | { type: "toggle"; seatId: string }
  | { type: "preview"; seatId: string };

export function initialSelection(
  screeningId = screenings[0].id,
): SelectionState {
  return { screeningId, selectedSeatIds: [], previewSeatId: null };
}

export function selectionReducer(
  state: SelectionState,
  action: SelectionAction,
): SelectionState {
  if (action.type === "screening") {
    if (
      action.screeningId === state.screeningId ||
      !screenings.some(({ id }) => id === action.screeningId)
    )
      return state;
    return initialSelection(action.screeningId);
  }

  const { seatId } = action;
  const { selectedSeatIds, previewSeatId } = state;
  const screening = screenings.find(({ id }) => id === state.screeningId);
  if (
    !screening ||
    !findSeat(seatId) ||
    screening.occupiedSeatIds.includes(seatId)
  ) {
    return state;
  }

  const selected = selectedSeatIds.includes(seatId);
  if (action.type === "preview") {
    return selected ? { ...state, previewSeatId: seatId } : state;
  }

  if (!selected) {
    return {
      ...state,
      selectedSeatIds: [...selectedSeatIds, seatId],
      previewSeatId: seatId,
    };
  }

  const remaining = selectedSeatIds.filter((id) => id !== seatId);
  return {
    ...state,
    selectedSeatIds: remaining,
    previewSeatId:
      previewSeatId === seatId ? (remaining.at(-1) ?? null) : previewSeatId,
  };
}
