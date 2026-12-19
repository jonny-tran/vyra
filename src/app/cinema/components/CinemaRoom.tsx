import { AdditiveBlending } from "three";
import { room, screen, seating, tiers } from "../cinema.config";
import { CinemaScreen } from "./CinemaScreen";
import { SeatPlaceholders } from "./SeatPlaceholders";

type Triple = [number, number, number];
function Block({
  size,
  at,
  color,
  lit = false,
}: {
  size: Triple;
  at: Triple;
  color: string;
  lit?: boolean;
}) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      {lit ? (
        <meshBasicMaterial color={color} />
      ) : (
        <meshLambertMaterial color={color} />
      )}
    </mesh>
  );
}

const sides = [-1, 1];
const { width, height, depth } = room;
const { aisle, rowDepth } = seating;

// A soft light spill on each panel without adding sixteen real-time lights.
function WallGlow() {
  return (
    <mesh position={[0, 0, 0.34]}>
      <planeGeometry args={[3.1, 8]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        vertexShader={`
          varying vec2 panel;
          void main() {
            panel = position.xy;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
          }
        `}
        fragmentShader={`
          varying vec2 panel;
          void main() {
            float d = length(vec2(panel.x, max(abs(panel.y) - 2.675, 0.)));
            float glow = exp(-d * 3.8) + 1.4 * exp(-d * 17.);
            gl_FragColor = vec4(1., .33, .08, glow * .31);
          }
        `}
      />
    </mesh>
  );
}

function SideWall({ side }: { side: number }) {
  return (
    <group
      position={[(side * width) / 2, 0, 0]}
      rotation={[0, side < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
    >
      <Block
        size={[depth, height, 0.2]}
        at={[0, height / 2, -0.1]}
        color="#18131b"
      />
      {Array.from({ length: 8 }, (_, i) => (
        <group key={i} position={[((i - 3.5) * depth) / 8, height / 2, 0]}>
          <Block
            size={[depth / 8 - 0.1, height - 0.6, 0.15]}
            at={[0, 0, 0.08]}
            color="#35232b"
          />
          <Block size={[0.19, 5.7, 0.18]} at={[0, 0, 0.22]} color="#100f14" />
          <Block
            lit
            size={[0.045, 5.35, 0.02]}
            at={[0, 0, 0.32]}
            color="#ffab6d"
          />
          <WallGlow />
        </group>
      ))}
      <Block
        size={[depth, 0.045, 0.12]}
        at={[0, height - 1.25, 0.2]}
        color="#ff763e"
        lit
      />
    </group>
  );
}

function Terraces() {
  return (
    <>
      {tiers.map(({ row, y, z }) => (
        <group key={row} position={[0, y, z]}>
          <Block
            size={[width, y, rowDepth]}
            at={[0, -y / 2, 0]}
            color="#2d232b"
          />
          <Block
            size={[aisle, 0.012, rowDepth]}
            at={[0, 0.006, 0]}
            color="#411723"
          />
          {sides.map((side) => (
            <Block
              key={side}
              size={[0.32, 0.016, 0.065]}
              at={[side * (aisle / 2 - 0.21), 0.015, -rowDepth / 2 + 0.08]}
              color="#ffad62"
              lit
            />
          ))}
        </group>
      ))}
      <SeatPlaceholders />
    </>
  );
}

export function CinemaRoom() {
  return (
    <>
      <Block size={[width, 0.2, depth]} at={[0, -0.1, 0]} color="#2e2229" />
      <Block
        size={[width, 0.2, depth]}
        at={[0, height + 0.1, 0]}
        color="#17161c"
      />
      {sides.map((side) => (
        <group key={side}>
          <Block
            size={[width, height, 0.2]}
            at={[0, height / 2, side * (depth / 2 + 0.1)]}
            color="#26191e"
          />
          <SideWall side={side} />
        </group>
      ))}
      <Block
        size={[screen.width + 2, 0.52, 2.8]}
        at={[0, 0.26, screen.z + 0.4]}
        color="#251b20"
      />
      <Block
        size={[screen.width + 1.8, 0.03, 0.03]}
        at={[0, 0.48, screen.z + 1.81]}
        color="#ffa56e"
        lit
      />
      <CinemaScreen />
      <Terraces />
    </>
  );
}
