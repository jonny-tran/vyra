import type { Metadata } from "next";
import { Suspense } from "react";
import { CinemaSession } from "./CinemaSession";
import { MovieSelector } from "./components/MovieSelector";
import { getMovies } from "./data/getMovies";

export const metadata: Metadata = {
  title: "Now showing | VYRA Cinema",
  description:
    "Explore movies showing in Vietnam, choose a seat and watch a trailer from your own 3D viewpoint.",
};

async function Cinema({ searchParams }: PageProps<"/cinema">) {
  const [movies, params] = await Promise.all([getMovies(), searchParams]);
  const selected = movies.find((movie) => movie.id === params.film);
  return selected ? (
    <CinemaSession key={selected.id} movie={selected} />
  ) : (
    <MovieSelector movies={movies} />
  );
}

export default function CinemaPage(props: PageProps<"/cinema">) {
  return (
    <Suspense
      fallback={
        <p
          role="status"
          className="grid min-h-svh place-items-center text-zinc-400"
        >
          Loading cinema…
        </p>
      }
    >
      <Cinema {...props} />
    </Suspense>
  );
}
