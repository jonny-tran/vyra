export type Screening = {
  movieId: string;
  occupiedSeatIds: readonly string[];
};

// Each film starts a separate simulation with the same sample occupancy.
export function mockScreening(movieId: string): Screening {
  return {
    movieId,
    occupiedSeatIds: [
      "A3",
      "A4",
      "B12",
      "B13",
      "C6",
      "C7",
      "C8",
      "D2",
      "D3",
      "D11",
      "E9",
      "E10",
      "F5",
      "F6",
      "F11",
      "F12",
      "G3",
      "G4",
      "G8",
      "G9",
      "H10",
      "H11",
      "I6",
      "I7",
      "J14",
      "J15",
    ],
  };
}
