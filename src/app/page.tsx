import Link from "next/link";
import { ArrowDown, ArrowUp, Play } from "lucide-react";
import { Brand, CinemaPreview, Features, Header } from "./landing";

export default function Home() {
  return (
    <div id="home">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-black focus:p-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section className="hero">
          <div className="wrap">
            <p className="label">Immersive virtual cinema</p>
            <h1 className="my-7 text-[clamp(3.25rem,7.7vw,8rem)] leading-[.96] font-semibold tracking-[-.07em]">
              Cinema,
              <br />
              reimagined<span className="text-flame">.</span>
            </h1>
            <p className="max-w-[26rem] text-lg leading-relaxed text-zinc-300">
              Step inside VYRA, a virtual movie theater designed to bring the
              big screen closer.
            </p>
            <Link
              href="/cinema"
              prefetch={false}
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-flame px-7 py-4 font-semibold text-black hover:bg-orange-300"
            >
              <Play size={17} fill="currentColor" aria-hidden="true" />
              Enter Cinema 3D
            </Link>
          </div>
          <div className="wrap absolute inset-x-0 bottom-9 flex items-center justify-between font-mono text-[11px] tracking-[.16em] text-zinc-300 uppercase">
            <a href="#about" className="flex items-center gap-3">
              <ArrowDown size={16} />
              Scroll to explore
            </a>
            <span className="hidden sm:block">
              01 &nbsp; / &nbsp; Solar Eclipse
            </span>
          </div>
        </section>
        <section
          id="about"
          className="wrap grid gap-7 border-y border-white/15 py-20 md:grid-cols-2"
        >
          <div>
            <p className="label">About VYRA</p>
            <h2 className="heading mt-5">Before the film begins.</h2>
          </div>
          <p className="self-end text-xl leading-relaxed text-zinc-300">
            The lights dim. The room falls quiet. A wall of light opens up in
            front of you. VYRA explores how to capture that moment in a virtual
            theater, right in your browser.
          </p>
        </section>
        <Features />
        <CinemaPreview />
      </main>
      <footer className="wrap flex items-center justify-between border-t border-white/15 py-10">
        <Brand />
        <a href="#home" className="flex items-center gap-2 text-sm">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}
