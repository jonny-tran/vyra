import { OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import {
  useLayoutEffect,
  type ComponentRef,
  type RefObject,
  type KeyboardEvent,
} from "react";
import { Vector3 } from "three";
import { overview, room, screen } from "../cinema.config";

export type Controls = ComponentRef<typeof OrbitControls>;
const panMin = new Vector3(-4, 2.6, -8);
const panMax = new Vector3(4, 6, -2);
const cameraMin = new Vector3(-room.width / 2 + 0.7, 1.9, screen.z + 1);
const cameraMax = new Vector3(
  room.width / 2 - 0.7,
  room.height - 0.45,
  room.depth / 2 - 0.6,
);

export function handleCameraKey(event: KeyboardEvent, orbit: Controls | null) {
  if (!orbit || event.ctrlKey || event.metaKey || event.altKey) return;
  const key = event.key.toLowerCase();
  switch (key) {
    case "arrowleft":
    case "arrowright":
    case "arrowup":
    case "arrowdown": {
      // Translate both ends of the view along the camera's local axes.
      const camera = orbit.object;
      const horizontal = key === "arrowleft" || key === "arrowright";
      const sign = key === "arrowleft" || key === "arrowdown" ? -1 : 1;
      const shift = new Vector3()
        .setFromMatrixColumn(camera.matrixWorld, horizontal ? 0 : 1)
        .multiplyScalar(sign * 0.4);
      shift.add(orbit.target).clamp(panMin, panMax).sub(orbit.target);
      orbit.target.add(shift);
      camera.position.add(shift);
      orbit.update();
      break;
    }
    case "w":
    case "s":
      orbit.setPolarAngle(orbit.getPolarAngle() + (key === "w" ? 0.08 : -0.08));
      break;
    case "a":
    case "d":
      orbit.setAzimuthalAngle(
        orbit.getAzimuthalAngle() + (key === "a" ? 0.08 : -0.08),
      );
      break;
    case "=":
    case "+":
      orbit.dollyIn();
      break;
    case "-":
      orbit.dollyOut();
      break;
    default:
      return;
  }
  event.preventDefault();
}

export function CameraControls({
  controls,
}: {
  controls: RefObject<Controls | null>;
}) {
  useLayoutEffect(() => {
    const orbit = controls.current;
    if (!orbit) return;
    // The overview reset is independent of which view mounted first.
    orbit.position0.fromArray(overview.position);
    orbit.target0.fromArray(overview.target);
  }, [controls]);

  // Drei updates the orbit at priority -1. Bound both panning and eye height afterwards.
  useFrame(({ camera }) => {
    const orbit = controls.current;
    if (!orbit?.enabled) return;
    orbit.target.clamp(panMin, panMax);
    camera.position.clamp(cameraMin, cameraMax);
    camera.position.setY(
      Math.max(camera.position.y, 3.15 + camera.position.z * 0.16),
    );
    camera.lookAt(orbit.target);
  });

  return (
    <OrbitControls
      ref={controls}
      target={overview.target}
      enableDamping
      dampingFactor={0.12}
      rotateSpeed={0.52}
      panSpeed={0.75}
      minDistance={3}
      maxDistance={18}
      minPolarAngle={0.65}
      maxPolarAngle={1.73}
      minAzimuthAngle={-1.25}
      maxAzimuthAngle={1.25}
    />
  );
}
