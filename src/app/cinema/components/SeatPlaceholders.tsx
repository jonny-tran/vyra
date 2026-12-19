import { extend } from "@react-three/fiber";
import { useLayoutEffect, useRef } from "react";
import { InstancedMesh, Object3D } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { seats } from "../cinema.config";

const RoundedBox = extend(RoundedBoxGeometry);

type PartProps = {
  size: [number, number, number];
  offset: [number, number, number];
  color: string;
  tilt?: number;
};

// One draw call per upholstery part for the entire room.
function SeatPart({ size, offset, color, tilt = 0 }: PartProps) {
  const mesh = useRef<InstancedMesh>(null);
  const [dx, dy, dz] = offset;
  useLayoutEffect(() => {
    const instances = mesh.current;
    if (!instances) return;
    const transform = new Object3D();
    transform.rotation.x = tilt;
    seats.forEach(({ x, y, z }, index) => {
      transform.position.set(x + dx, y + dy, z + dz);
      transform.updateMatrix();
      instances.setMatrixAt(index, transform.matrix);
    });
    instances.instanceMatrix.needsUpdate = true;
    instances.computeBoundingSphere();
  }, [dx, dy, dz, tilt]);

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, seats.length]}>
      <RoundedBox args={[...size, 2, 0.1]} />
      <meshStandardMaterial color={color} roughness={0.72} />
    </instancedMesh>
  );
}

export function SeatPlaceholders() {
  return (
    <>
      <SeatPart
        size={[0.79, 1.12, 0.24]}
        offset={[0, 0.64, 0.25]}
        tilt={0.12}
        color="#7d1c28"
      />
      <SeatPart
        size={[0.73, 0.34, 0.26]}
        offset={[0, 1.09, 0.29]}
        tilt={0.12}
        color="#8c2028"
      />
      <SeatPart
        size={[0.76, 0.32, 0.69]}
        offset={[0, 0.34, -0.16]}
        color="#84202e"
      />
      <SeatPart
        size={[0.14, 0.62, 0.77]}
        offset={[-0.395, 0.32, -0.07]}
        color="#271f28"
      />
      <SeatPart
        size={[0.14, 0.62, 0.77]}
        offset={[0.395, 0.32, -0.07]}
        color="#271f28"
      />
    </>
  );
}
