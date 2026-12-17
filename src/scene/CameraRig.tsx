import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { anchor, clamp01, scroll, smooth } from "./state";

// For each chapter: where the camera sits relative to the set piece.
// side < 0 puts the piece on the right of the screen (text on the left).
const shots = [
  { side: -1, h: 0.6, d: 11, yaw: 0 }, // hello: core on the right
  { side: -1, h: 1.5, d: 12, yaw: 0.25 },
  { side: 1, h: 6, d: 18, yaw: -0.3 },
  { side: -1, h: 2.5, d: 13, yaw: 0.35 },
  { side: 1, h: 8, d: 17, yaw: -0.45 },
  { side: -1, h: 1, d: 11, yaw: 0.2 },
  { side: 1, h: 1.5, d: 17.5, yaw: -0.1 },
  { side: -1, h: 2, d: 13, yaw: 0.3 },
  { side: 0, h: 0.5, d: 9, yaw: 0 },
];

const pos = new THREE.Vector3();
const look = new THREE.Vector3();
const a = new THREE.Vector3();
const b = new THREE.Vector3();
const la = new THREE.Vector3();
const lb = new THREE.Vector3();

function shot(i: number, outPos: THREE.Vector3, outLook: THREE.Vector3) {
  const s = shots[i];
  const [x, y, z] = anchor(i);
  const mobile = scroll.mobile;
  const lateral = mobile ? 0 : s.side * 3.6;
  const d = mobile ? s.d * (i === 8 ? 2.3 : 1.55) : s.d;
  outPos.set(
    x + Math.sin(s.yaw) * d + lateral * Math.cos(s.yaw),
    y + s.h,
    z + Math.cos(s.yaw) * d - lateral * Math.sin(s.yaw),
  );
  // On phones the text sits low, so aim below the piece to push it up the screen.
  outLook.set(x + lateral * Math.cos(s.yaw), y + (mobile ? (i === 8 ? -6 : -3.2) : 0), z - lateral * Math.sin(s.yaw));
}

export function CameraRig() {
  const { camera } = useThree();

  useFrame((_, dt) => {
    const k = 1 - Math.exp(-dt * (scroll.reduced ? 10 : 3.2));
    scroll.current += (scroll.target - scroll.current) * k;

    const c = Math.min(Math.max(scroll.current, 0), shots.length - 1);
    const i = Math.floor(c);
    const j = Math.min(i + 1, shots.length - 1);
    // Dwell near each chapter so the piece holds still while you read.
    const f = smooth(clamp01((c - i - 0.22) / 0.56));

    shot(i, a, la);
    shot(j, b, lb);
    pos.lerpVectors(a, b, f);
    look.lerpVectors(la, lb, f);

    // Lift the camera in the middle of a flight, for a sense of travel.
    const arc = Math.sin(f * Math.PI);
    pos.y += arc * 2.2;

    if (!scroll.reduced) {
      pos.x += scroll.mouseX * 0.6;
      pos.y += scroll.mouseY * 0.35;
    }

    camera.position.copy(pos);
    camera.lookAt(look);
    camera.rotation.z += arc * 0.06 * (i % 2 ? 1 : -1);
  });

  return null;
}
