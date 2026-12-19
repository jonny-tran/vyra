import type { Screening } from "../data/movies.ts";
import { findSeat } from "./seats.ts";

export type SelectionState = {
  screening: Screening;
  selectedSeatIds: readonly string[];
  previewSeatId: string | null;
};

type SelectionAction =
  { type: "toggle"; seatId: string } | { type: "preview"; seatId: string };

export function initialSelection(screening: Screening): SelectionState {
  return { screening, selectedSeatIds: [], previewSeatId: null };
}

export function selectionReducer(
  state: SelectionState,
  action: SelectionAction,
): SelectionState {
  const { seatId } = action;
  const { selectedSeatIds, previewSeatId } = state;
  const { screening } = state;
  if (!findSeat(seatId) || screening.occupiedSeatIds.includes(seatId)) {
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
