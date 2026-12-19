import { useTexture } from "@react-three/drei";
import { screen } from "../cinema.config";

export function CinemaScreen() {
  const image = useTexture("/eclipse.jpg");
  return (
    <group position={[0, screen.y, screen.z]}>
      <mesh position={[0, 0, -0.16]}>
        <boxGeometry args={[screen.width + 0.36, screen.height + 0.36, 0.3]} />
        <meshStandardMaterial color="#0f0c10" roughness={0.6} />
      </mesh>
      <mesh>
        <planeGeometry args={[screen.width, screen.height]} />
        <meshBasicMaterial map={image} toneMapped={false} />
      </mesh>
    </group>
  );
}
