"use client";

import dynamic from "next/dynamic";
import type { ScreeningSeat } from "./lib/seats";
import { Component } from "react";
import { LoadingScene } from "./components/CinemaOverlay";
import Link from "next/link";

const CinemaCanvas = dynamic(() => import("./CinemaCanvas"), {
  ssr: false,
  loading: LoadingScene,
});

export class CinemaExperience extends Component<
  { seat: ScreeningSeat | null; compact: boolean },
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
          className="grid h-full place-content-center gap-5 px-6 text-center"
        >
          <h2 className="text-3xl tracking-tight">The cinema couldn’t load</h2>
          <p className="max-w-sm text-zinc-300">
            Check your connection and make sure WebGL 2 and hardware
            acceleration are available in your browser.
          </p>
          <div className="flex items-center justify-center gap-5 text-sm">
            <button
              className="min-h-11 cursor-pointer rounded-full bg-flame px-5 font-semibold text-black hover:bg-orange-300"
              onClick={() => window.location.reload()}
            >
              Try again
            </button>
            <Link href="/#cinema">View 2D preview</Link>
          </div>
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
