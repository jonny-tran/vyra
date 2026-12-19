import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Brand } from "../landing";
import { CinemaSession } from "./CinemaSession";

export const metadata: Metadata = {
  title: "Choose your seats | VYRA Cinema",
  description:
    "Explore the 3D auditorium, choose seats for a mock screening and compare simulated ticket prices.",
};

export default function CinemaPage() {
  return (
    <main className="min-h-dvh bg-[#08090d]">
      <header className="border-b border-white/10">
        <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between px-5 sm:px-10">
          <div className="flex items-center gap-5">
            <Brand href="/" />
            <span className="hidden border-l border-white/25 pl-5 text-sm text-zinc-300 sm:inline">
              Cinema
            </span>
          </div>
          <Link
            href="/"
            className="flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-sm"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Exit cinema
          </Link>
        </div>
      </header>
      <CinemaSession />
    </main>
  );
}
