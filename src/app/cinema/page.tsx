import type { Metadata } from "next";
import { CinemaSession } from "./CinemaSession";

export const metadata: Metadata = {
  title: "Choose your seats | VYRA Cinema",
  description:
    "Choose seats for a mock screening, compare live 3D views and see simulated ticket prices.",
};

export default function CinemaPage() {
  return <CinemaSession />;
}
