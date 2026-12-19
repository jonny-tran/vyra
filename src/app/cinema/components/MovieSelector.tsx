import { CalendarDays, ChevronDown, MapPin } from "lucide-react";
import { movies, screenings, type Movie, type Screening } from "../data/movies";

const showtime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Ho_Chi_Minh",
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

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
      className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-6 gap-y-3"
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <div
          aria-hidden="true"
          className="h-12 w-[4.5rem] rounded-lg bg-cover bg-[85%_center] ring-1 ring-white/10 sm:h-14 sm:w-24"
          style={{ backgroundImage: `url("${movie.artwork}")` }}
        />
        <div>
          <h2 className="relative flex w-fit items-center gap-2 text-lg font-semibold tracking-tight focus-within:outline-2 focus-within:outline-offset-4 sm:text-xl">
            {movie.title}
            {screenings.length > 1 && (
              <>
                <ChevronDown size={16} aria-hidden="true" />
                <select
                  aria-label="Choose movie and screening"
                  className="absolute inset-0 h-full w-full cursor-pointer bg-zinc-900 text-base text-white opacity-0"
                  value={screening.id}
                  onChange={(event) => onSelect(event.target.value)}
                >
                  {screenings.map((show) => (
                    <option key={show.id} value={show.id}>
                      {movies.find((item) => item.id === show.movieId)?.title} ·{" "}
                      {showtime.format(new Date(show.startsAt))} ·{" "}
                      {show.auditorium}
                    </option>
                  ))}
                </select>
              </>
            )}
          </h2>
          <p className="text-xs text-zinc-400 sm:text-sm">
            {movie.genre} · {movie.durationMinutes} min
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-300 sm:text-sm lg:gap-x-7">
        <time dateTime={screening.startsAt} className="flex items-center gap-2">
          <CalendarDays size={16} className="text-flame" aria-hidden="true" />
          {showtime.format(new Date(screening.startsAt))}
        </time>
        <span className="flex items-center gap-2">
          <MapPin size={16} className="text-flame" aria-hidden="true" />
          {screening.auditorium}
        </span>
      </div>
    </section>
  );
}
