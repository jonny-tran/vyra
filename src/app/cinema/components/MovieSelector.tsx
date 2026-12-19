import { CalendarDays, ChevronDown, Clock3, MapPin } from "lucide-react";
import { movies, screenings, type Movie, type Screening } from "../data/movies";

function showtime(screening: Screening) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Ho_Chi_Minh",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(screening.startsAt));
}

type MovieSelectorProps = {
  movie: Movie;
  screening: Screening;
  onSelect: (id: string) => void;
};

export function MovieSelector({
  movie,
  screening,
  onSelect,
}: MovieSelectorProps) {
  return (
    <section
      aria-label="Screening"
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#131419] lg:col-start-2 lg:rounded-b-none lg:border-b-0"
    >
      <div
        className="relative flex min-h-32 flex-col justify-end gap-2 bg-cover bg-[center_42%] p-5 lg:min-h-48 lg:p-6"
        style={{
          backgroundImage: `linear-gradient(0deg,#131419 0%,rgba(10,10,14,.55) 38%,transparent 90%),url("${movie.artwork}")`,
        }}
      >
        <label className="relative flex w-fit max-w-full items-center gap-3 rounded-md text-3xl font-semibold tracking-tight focus-within:outline-2 focus-within:outline-offset-4">
          <span aria-hidden="true">{movie.title}</span>
          <ChevronDown size={20} aria-hidden="true" />
          <select
            className="absolute inset-0 h-full w-full cursor-pointer bg-zinc-900 text-base text-white opacity-0"
            aria-label="Choose movie and screening"
            value={screening.id}
            onChange={(event) => onSelect(event.target.value)}
          >
            {screenings.map((show) => (
              <option key={show.id} value={show.id}>
                {movies.find((item) => item.id === show.movieId)?.title} ·{" "}
                {showtime(show)} · {show.auditorium}
              </option>
            ))}
          </select>
        </label>
        <p className="flex items-center gap-2 text-sm text-zinc-300">
          {movie.genre}
          <span aria-hidden="true">·</span>
          <Clock3 size={14} aria-hidden="true" />
          {movie.durationMinutes} min
        </p>
      </div>
      <div className="flex flex-wrap gap-x-6 gap-y-3 px-5 pb-5 text-sm text-zinc-200 lg:px-6 lg:pb-6">
        <p className="flex items-center gap-3">
          <CalendarDays className="text-flame" size={16} aria-hidden="true" />
          <time dateTime={screening.startsAt}>{showtime(screening)}</time>
        </p>
        <p className="flex items-center gap-3">
          <MapPin className="text-flame" size={16} aria-hidden="true" />
          {screening.auditorium}
        </p>
      </div>
    </section>
  );
}
