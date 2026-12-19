import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Brand } from "../../landing";
import type { Movie } from "../data/catalog";
import { Poster } from "./Poster";

export function MovieSelector({ movies }: { movies: Movie[] }) {
  const date = movies[0].captured_on;
  return (
    <main className="min-h-svh bg-[radial-gradient(ellipse_70%_34rem_at_18%_0%,#321911,transparent)] pb-16">
      <div className="mx-auto w-[92%] max-w-[1312px]">
        <header className="flex h-20 items-center justify-between border-b border-white/10">
          <Brand href="/" back />
          <span className="flex items-center gap-2 text-sm text-zinc-300">
            <MapPin size={16} className="text-flame" aria-hidden="true" />
            Vietnam
          </span>
        </header>
        <div className="flex flex-wrap items-end justify-between gap-4 pt-9 pb-8 md:pt-12">
          <div>
            <p className="label mb-3">Cinema 3D</p>
            <h1 className="heading font-semibold">
              Now showing<span className="text-flame">.</span>
            </h1>
          </div>
          <p className="max-w-sm text-sm leading-6 text-zinc-300 md:text-right">
            Pick a film, choose your seat and watch the trailer in 3D.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 xl:grid-cols-5">
          {movies.map((movie) => (
            <li key={movie.id}>
              <Link
                href={{ pathname: "/cinema", query: { film: movie.id } }}
                prefetch={false}
                className="group block rounded-xl"
                title={movie.title}
              >
                <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-zinc-900 ring-1 ring-white/15 group-hover:ring-flame">
                  <Poster movie={movie} />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/90 to-transparent p-3 pt-10">
                    <span className="rounded-md border border-white/30 bg-black/65 px-2 py-1 text-xs font-semibold">
                      {movie.rating}
                    </span>
                    <span className="grid size-9 place-items-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur transition-colors group-hover:bg-flame group-hover:text-black group-focus-visible:bg-flame group-focus-visible:text-black">
                      <ArrowUpRight size={19} aria-hidden="true" />
                    </span>
                  </div>
                </div>
                <h2
                  lang="vi"
                  className="mt-4 text-sm font-semibold tracking-tight text-balance group-hover:text-flame sm:text-base"
                >
                  {movie.title}
                </h2>
                <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
                  <span lang="vi">{movie.genre.split(",")[0]}</span> ·{" "}
                  {movie.duration_minutes} min
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <footer className="mt-12 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-400">
          <span>
            Films from{" "}
            <a
              href="https://www.cgv.vn/default/movies/now-showing.html"
              className="underline"
            >
              CGV Vietnam
            </a>{" "}
            · <time dateTime={date}>{date}</time>
          </span>
          <span>Simulated seating · Trailers via YouTube</span>
        </footer>
      </div>
    </main>
  );
}
