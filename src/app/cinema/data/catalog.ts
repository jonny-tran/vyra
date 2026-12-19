export type Movie = {
  id: string;
  title: string;
  genre: string;
  director: string;
  rating: string;
  duration_minutes: number;
  release_date: string;
  poster_url: string;
  trailer_url: string;
  source_url: string;
  captured_on: string;
};

export const trailerId = (url: string) =>
  /^https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})$/.exec(url)?.[1];

export function isMovie(value: unknown): value is Movie {
  if (!value || typeof value !== "object") return false;
  const movie = value as Partial<Movie>;
  return (
    [movie.title, movie.genre, movie.director].every(
      (field) => typeof field === "string" && field.trim(),
    ) &&
    typeof movie.id === "string" &&
    /^[a-z0-9-]+$/.test(movie.id) &&
    typeof movie.duration_minutes === "number" &&
    Number.isInteger(movie.duration_minutes) &&
    movie.duration_minutes > 0 &&
    typeof movie.rating === "string" &&
    /^(P|K|T13|T16)$/.test(movie.rating) &&
    [movie.release_date, movie.captured_on].every(
      (date) =>
        typeof date === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        Number.isFinite(Date.parse(date)),
    ) &&
    typeof movie.poster_url === "string" &&
    /^https:\/\/static-cgv\.vncdn\.vn\/media\/catalog\/product\/[^\s"\\]+$/.test(
      movie.poster_url,
    ) &&
    typeof movie.trailer_url === "string" &&
    !!trailerId(movie.trailer_url) &&
    movie.source_url === "https://www.cgv.vn/default/" + movie.id + ".html"
  );
}
