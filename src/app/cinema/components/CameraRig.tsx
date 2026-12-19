import { useFrame, useThree } from "@react-three/fiber";
import {
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type Ref,
  type KeyboardEvent,
} from "react";
import {
  Euler,
  MathUtils,
  PerspectiveCamera,
  Quaternion,
  Vector3,
} from "three";
import { overview } from "../cinema.config";
import { seatView, viewFov } from "../lib/camera";
import type { ScreeningSeat } from "../lib/seats";
import {
  CameraControls,
  handleCameraKey,
  type Controls,
} from "./CameraControls";

export type ViewControls = {
  look: (dx: number, dy: number) => void;
  key: (event: KeyboardEvent) => void;
  reset: () => void;
};

type Flight = {
  start: Vector3;
  end: Vector3;
  from: Quaternion;
  to: Quaternion;
  initialFov: number;
  lift: number;
  elapsed: number;
};

export function CameraRig({
  seat,
  ref,
}: {
  seat: ScreeningSeat | null;
  ref: Ref<ViewControls>;
}) {
  const orbit = useRef<Controls>(null);
  const flight = useRef<Flight | null>(null);
  const initialized = useRef(false);
  const get = useThree((state) => state.get);
  const { width, height } = useThree((state) => state.size);
  const view = seat ? seatView(seat) : null;
  const fov = viewFov(!!seat, width / height);
  const x = view?.position[0] ?? overview.position[0];
  const y = view?.position[1] ?? overview.position[1];
  const z = view?.position[2] ?? overview.position[2];
  const yaw = view?.yaw ?? 0;
  const pitch =
    view?.pitch ?? Math.atan2(overview.target[1] - y, z - overview.target[2]);
  const seated = !!seat;

  useLayoutEffect(() => {
    const { camera, invalidate } = get();
    const controls = orbit.current;
    if (!controls || !(camera instanceof PerspectiveCamera)) return;
    const end = new Vector3(x, y, z);
    const to = new Quaternion().setFromEuler(new Euler(pitch, yaw, 0, "YXZ"));
    const start = camera.position.clone();
    const from = camera.quaternion.clone();

    // Flush residual orbit damping before handing the camera to the transition.
    if (controls.enabled) {
      controls.enableDamping = false;
      controls.update();
      controls.enableDamping = true;
      camera.position.copy(start);
      camera.quaternion.copy(from);
    }
    controls.enabled = false;
    controls.target.fromArray(overview.target);

    if (
      !initialized.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      flight.current = null;
      camera.position.copy(end);
      camera.quaternion.copy(to);
      controls.enabled = !seated;
      initialized.current = true;
    } else {
      flight.current = {
        start,
        end,
        from,
        to,
        initialFov: camera.fov,
        lift: Math.min(1.6, start.distanceTo(end) * 0.24),
        elapsed: 0,
      };
    }
    invalidate();
  }, [get, x, y, z, yaw, pitch, seated]);

  useLayoutEffect(() => {
    const { camera, invalidate } = get();
    if (camera instanceof PerspectiveCamera && !flight.current) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
      invalidate();
    }
  }, [get, fov, x, y, z]);

  useFrame(({ camera, invalidate }, delta) => {
    const move = flight.current;
    if (!move || !(camera instanceof PerspectiveCamera)) return;
    move.elapsed += Math.min(delta, 0.05);
    const t = MathUtils.smoothstep(move.elapsed, 0, 0.75);
    camera.position.lerpVectors(move.start, move.end, t);
    // Rise above the seat backs, then descend to the exact floor-relative anchor.
    camera.position.y += move.lift * Math.sqrt(4 * t * (1 - t));
    camera.quaternion.slerpQuaternions(move.from, move.to, t);
    camera.fov = MathUtils.lerp(move.initialFov, fov, t);
    camera.updateProjectionMatrix();
    if (t === 1) {
      flight.current = null;
      if (orbit.current) orbit.current.enabled = !seated;
    } else invalidate();
  });

  useImperativeHandle(ref, () => {
    function look(dx: number, dy: number) {
      if (!seated || flight.current) return;
      const { camera, invalidate } = get();
      const angles = new Euler().setFromQuaternion(camera.quaternion, "YXZ");
      camera.rotation.set(
        MathUtils.clamp(angles.x + dy, -1.05, 1.15),
        MathUtils.clamp(angles.y + dx, -1.8, 1.8),
        0,
        "YXZ",
      );
      invalidate();
    }
    return {
      look,
      key(event) {
        if (flight.current || event.altKey || event.metaKey || event.ctrlKey)
          return;
        if (!seated) return handleCameraKey(event, orbit.current);
        switch (event.key.toLowerCase()) {
          case "arrowleft":
          case "a":
            look(0.08, 0);
            break;
          case "arrowright":
          case "d":
            look(-0.08, 0);
            break;
          case "arrowup":
          case "w":
            look(0, 0.08);
            break;
          case "arrowdown":
          case "s":
            look(0, -0.08);
            break;
          default:
            return;
        }
        event.preventDefault();
      },
      reset() {
        if (flight.current) return;
        if (!seated) return orbit.current?.reset();
        const { camera, invalidate } = get();
        camera.rotation.set(pitch, yaw, 0, "YXZ");
        invalidate();
      },
    };
  }, [get, seated, pitch, yaw]);

  return <CameraControls controls={orbit} />;
}
