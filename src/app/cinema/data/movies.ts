export type Movie = {
  id: string;
  title: string;
  durationMinutes: number;
  genre: string;
  artwork: string;
};

export type Screening = {
  id: string;
  movieId: string;
  auditorium: string;
  startsAt: string;
  occupiedSeatIds: readonly string[];
};

export const movies: readonly Movie[] = [
  {
    id: "solar-eclipse",
    title: "Solar Eclipse",
    durationMinutes: 128,
    genre: "Science fiction",
    artwork: "/eclipse.jpg",
  },
];

export const screenings: readonly Screening[] = [
  {
    id: "solar-eclipse-01",
    movieId: "solar-eclipse",
    auditorium: "VYRA Cinema 01",
    startsAt: "2027-01-16T19:30:00+07:00",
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
  },
];
