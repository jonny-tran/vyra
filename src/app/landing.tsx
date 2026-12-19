import Link from "next/link";
import {
  ArrowUpRight,
  Armchair,
  ChevronLeft,
  Monitor,
  Sun,
} from "lucide-react";

export function Brand({
  href = "#home",
  back = false,
}: {
  href?: string;
  back?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-label={back ? "Back to VYRA home" : "VYRA home"}
      className="flex items-center gap-2 text-2xl font-bold tracking-[.16em]"
    >
      {back && <ChevronLeft size={18} aria-hidden="true" />}
      <svg
        aria-hidden="true"
        width="34"
        height="30"
        viewBox="0 0 34 30"
        fill="currentColor"
        className="text-flame"
      >
        <path d="M0 1h8l9 16 9-16h8L17 30zM12 1h10l-5 9z" />
      </svg>
      VYRA
    </Link>
  );
}

export function Header() {
  return (
    <header className="wrap absolute inset-x-0 top-0 z-10 flex h-20 items-center justify-between sm:h-24">
      <Brand />
      <nav
        aria-label="Main"
        className="flex gap-4 text-sm font-medium sm:gap-9"
      >
        <a href="#about">About</a>
        <a href="#features">Features</a>
        <a href="#cinema">
          <span className="hidden sm:inline">Cinema </span>3D
          <span className="sm:hidden"> Preview</span>
        </a>
      </nav>
      <Link
        prefetch={false}
        className="hidden items-center gap-3 rounded-full border border-white/35 px-5 py-3 text-sm md:flex"
        href="/cinema"
      >
        Enter Cinema 3D <ArrowUpRight size={16} />
      </Link>
    </header>
  );
}

const features = [
  [
    Monitor,
    "Panoramic screen",
    "A wide frame fills your field of view, from the first shot to the closing credits.",
  ],
  [
    Sun,
    "Ambient lighting",
    "Choose a warm glow, a cool wash of blue or a soft violet for the room.",
  ],
  [
    Armchair,
    "Your choice of seat",
    "The design lets you imagine the view from the front row or further back.",
  ],
] as const;

export function Features() {
  return (
    <section id="features" className="wrap py-20">
      <h2 className="label">Features</h2>
      <div className="mt-10 grid gap-10 md:grid-cols-3">
        {features.map(([Icon, title, copy]) => (
          <article key={title}>
            <Icon
              className="text-flame"
              size={32}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <h3 className="mt-6 mb-3 text-2xl">{title}</h3>
            <p className="max-w-sm leading-7 text-zinc-400">{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CinemaPreview() {
  return (
    <section id="cinema" className="wrap border-t border-white/15 py-20">
      <p className="label">Concept preview</p>
      <h2 className="heading mt-5">Cinema 3D Experience</h2>
      <div className="mt-9">
        <div
          className="theater"
          role="img"
          aria-label="Rows of cinema seats facing a glowing eclipse above a mountain range"
        >
          <div className="screen" />
          {[12, 10, 8].map((count) => (
            <div key={count} aria-hidden="true" className="row">
              {Array.from({ length: count }, (_, i) => (
                <span key={i} />
              ))}
            </div>
          ))}
        </div>
        <fieldset className="mt-6 flex flex-wrap justify-center gap-5 text-sm">
          <legend className="mx-auto mb-3 text-zinc-400">
            Preview lighting
          </legend>
          {["Ember", "Ice", "Violet"].map((name, i) => (
            <label
              key={name}
              className="flex min-h-11 cursor-pointer items-center gap-2"
            >
              <input
                type="radio"
                name="lighting"
                value={name}
                defaultChecked={i === 0}
                className="size-4 accent-flame"
              />
              {name}
            </label>
          ))}
        </fieldset>
        <Link
          href="/cinema"
          prefetch={false}
          className="mx-auto mt-5 flex w-fit items-center gap-3 rounded-full bg-flame px-6 py-3 font-semibold text-black hover:bg-orange-300"
        >
          Enter Cinema 3D <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
