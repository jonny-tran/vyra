import { Html } from "@react-three/drei";
import { screen } from "../cinema.config";
import type { Movie } from "../data/catalog";
import { trailerId } from "../data/catalog";

const width = 960;
const height = 540;

export function CinemaScreen({
  movie,
  onScreen,
}: {
  movie: Movie;
  onScreen: (node: HTMLDivElement | null) => void;
}) {
  const still =
    "https://i.ytimg.com/vi/" + trailerId(movie.trailer_url) + "/hqdefault.jpg";
  return (
    <group position={[0, screen.y, screen.z]}>
      <mesh position={[0, 0, -0.16]}>
        <boxGeometry args={[screen.width + 0.36, screen.height + 0.36, 0.3]} />
        <meshStandardMaterial color="#0f0c10" roughness={0.6} />
      </mesh>
      {/* Drei maps 400 CSS pixels to one world unit at distanceFactor 1.
          Project the provider's player without reading cross-origin video pixels. */}
      <Html
        transform
        distanceFactor={(400 * screen.height) / height}
        pointerEvents="none"
        zIndexRange={[0, 0]}
      >
        <div
          style={{
            width,
            height,
            background: `#101014 url("${still}") center/cover no-repeat`,
          }}
        >
          <div ref={onScreen} />
        </div>
      </Html>
    </group>
  );
}
