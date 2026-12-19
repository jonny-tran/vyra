"use client";
import Image from "next/image";
import { useState } from "react";
import type { Movie } from "../data/catalog";
import { trailerId } from "../data/catalog";

export function Poster({ movie }: { movie: Movie }) {
  const [failed, setFailed] = useState(false);
  return (
    <Image
      fill
      unoptimized
      alt=""
      src={
        failed
          ? `https://i.ytimg.com/vi/${trailerId(movie.trailer_url)}/hqdefault.jpg`
          : movie.poster_url
      }
      onError={() => setFailed(true)}
      className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105"
    />
  );
}
