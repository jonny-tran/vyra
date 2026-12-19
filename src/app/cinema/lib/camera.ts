import { overview, screen } from "../cinema.config.ts";
import type { ScreeningSeat } from "./seats.ts";

type Anchor = Pick<ScreeningSeat, "x" | "y" | "z">;

// World units are metres. The anchor is on the tier floor, with the
// backrest on the +Z side and the screen on the -Z side.
export function seatView(seat: Anchor) {
  const position: [number, number, number] = [
    seat.x,
    seat.y + 1.18,
    seat.z - 0.09,
  ];
  const [x, y, z] = position;
  const depth = z - screen.z;
  return {
    position,
    yaw: Math.atan2(x, depth),
    pitch: Math.atan2(screen.y - y, Math.hypot(x, depth)),
  };
}

export function viewFov(seated: boolean, aspect: number) {
  // Use the same lens across all seats so the screen's size reflects distance.
  if (seated) return Math.min(92, Math.max(68, 68 / aspect));
  const distance = overview.position[2] - screen.z;
  const fit = 2 * Math.atan((screen.width * 0.56) / (aspect * distance));
  return Math.min(95, Math.max(43, (fit * 180) / Math.PI));
}
