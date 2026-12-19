"use client";

import dynamic from "next/dynamic";
import type { Movie } from "./data/catalog";
import type { ScreeningSeat } from "./lib/seats";
import { Component } from "react";
import { LoadingScene } from "./components/CinemaOverlay";

const CinemaCanvas = dynamic(() => import("./CinemaCanvas"), {
  ssr: false,
  loading: LoadingScene,
});

export class CinemaExperience extends Component<
  { seat: ScreeningSeat | null; compact: boolean; movie: Movie },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div
          role="alert"
          className="flex h-full flex-col items-center justify-center gap-2 px-3 pt-12 text-center text-sm"
        >
          <h2 className="font-semibold">3D view unavailable</h2>
          <p className="text-xs text-zinc-300">
            Check your connection and WebGL 2 support.
          </p>
          <button
            className="min-h-11 cursor-pointer rounded-full bg-flame px-5 font-semibold text-black hover:bg-orange-300"
            onClick={() => this.setState({ failed: false })}
          >
            Retry 3D
          </button>
          {!this.props.compact && (
            <a
              className="underline"
              target="_blank"
              rel="noopener noreferrer"
              href={this.props.movie.trailer_url}
            >
              Watch trailer on YouTube
            </a>
          )}
        </div>
      );
    }
    return (
      <CinemaCanvas
        {...this.props}
        onContextLost={() => this.setState({ failed: true })}
      />
    );
  }
}
