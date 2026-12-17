import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { anchor, scroll } from "./state";
import { products } from "../data";

const LIME = new THREE.Color("#c8f560");
const glow = (hex: string, k = 2.2) => new THREE.Color(hex).multiplyScalar(k);

/** Places a set piece at its chapter and hides it when the camera is far away. */
export function Station({ index, children }: { index: number; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame(() => {
    ref.current.visible = Math.abs(scroll.current - index) < 1.6;
  });
  return (
    <group ref={ref} position={anchor(index)}>
      {children}
    </group>
  );
}

/** How close the camera is to chapter i: 1 at the chapter, 0 a chapter away. */
const near = (i: number) => Math.max(0, 1 - Math.abs(scroll.current - i));

/* ---------- 0 · Hello: the core ---------- */
export function Core() {
  const shell = useRef<THREE.Group>(null!);
  const rings = useRef<THREE.Group>(null!);
  const ico = useMemo(() => new THREE.IcosahedronGeometry(2.1, 1), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(ico), [ico]);

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    shell.current.rotation.y += dt * 0.18;
    shell.current.rotation.x = Math.sin(t * 0.3) * 0.2;
    rings.current.children.forEach((r, i) => {
      r.rotation.z += dt * (0.25 + i * 0.12) * (i % 2 ? -1 : 1);
    });
  });

  return (
    <group>
      <group ref={shell}>
        <mesh geometry={ico}>
          <meshStandardMaterial color="#0d1117" roughness={0.35} metalness={0.8} flatShading />
        </mesh>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color={glow("#c8f560", 1.6)} toneMapped={false} />
        </lineSegments>
        <mesh scale={0.55}>
          <icosahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color={glow("#c8f560", 3)} toneMapped={false} wireframe />
        </mesh>
      </group>
      <group ref={rings}>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[Math.PI / 2 + (i - 1) * 0.55, (i - 1) * 0.4, 0]}>
            <mesh>
              <torusGeometry args={[3.3 + i * 0.75, 0.012, 8, 160]} />
              <meshBasicMaterial color={i === 1 ? "#38bdf8" : "#c8f560"} transparent opacity={0.45} />
            </mesh>
            {[0, 1, 2].map((k) => {
              const ang = (k / 3) * Math.PI * 2 + i;
              const r = 3.3 + i * 0.75;
              return (
                <mesh key={k} position={[Math.cos(ang) * r, Math.sin(ang) * r, 0]}>
                  <sphereGeometry args={[0.09 + (k === 0 ? 0.06 : 0), 16, 16]} />
                  <meshBasicMaterial
                    color={glow(["#c8f560", "#38bdf8", "#f5a524"][(i + k) % 3], 2.5)}
                    toneMapped={false}
                  />
                </mesh>
              );
            })}
          </group>
        ))}
      </group>
    </group>
  );
}

/* ---------- shared: pulses travelling along edges ---------- */
type Edge = [THREE.Vector3, THREE.Vector3];

function Pulses({ edges, count, color, speed = 0.6, size = 0.07 }: { edges: Edge[]; count: number; color: string; speed?: number; size?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null!);
  const state = useMemo(
    () => Array.from({ length: count }, () => ({ e: Math.floor(Math.random() * edges.length), t: Math.random(), v: 0.6 + Math.random() * 0.8 })),
    [count, edges.length],
  );
  const m = useMemo(() => new THREE.Matrix4(), []);
  const p = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    state.forEach((s, i) => {
      s.t += dt * speed * s.v;
      if (s.t > 1) {
        s.t = 0;
        s.e = Math.floor(Math.random() * edges.length);
      }
      const [a, b] = edges[s.e];
      p.lerpVectors(a, b, s.t);
      m.makeTranslation(p.x, p.y, p.z);
      ref.current.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[size, 10, 10]} />
      <meshBasicMaterial color={glow(color, 3)} toneMapped={false} />
    </instancedMesh>
  );
}

function Lines({ edges, color, opacity = 0.25 }: { edges: Edge[]; color: string; opacity?: number }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setFromPoints(edges.flat());
    return g;
  }, [edges]);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </lineSegments>
  );
}

/* ---------- 1 · Curiosity: a neural network ---------- */
export function NeuralNet() {
  const group = useRef<THREE.Group>(null!);
  const { nodes, edges } = useMemo(() => {
    const layers = [4, 7, 7, 5, 2];
    const nodes: THREE.Vector3[][] = layers.map((n, li) =>
      Array.from({ length: n }, (_, k) => new THREE.Vector3((li - 2) * 2.4, (k - (n - 1) / 2) * 1.05, Math.sin(k * 1.7 + li) * 0.8)),
    );
    const edges: Edge[] = [];
    for (let l = 0; l < nodes.length - 1; l++) for (const a of nodes[l]) for (const b of nodes[l + 1]) edges.push([a, b]);
    return { nodes: nodes.flat(), edges };
  }, []);
  useFrame((s) => {
    group.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.25) * 0.35 - 0.2;
  });
  return (
    <group ref={group}>
      <Lines edges={edges} color="#7dd3fc" opacity={0.14} />
      {nodes.map((n, i) => (
        <mesh key={i} position={n}>
          <sphereGeometry args={[0.16, 18, 18]} />
          <meshStandardMaterial color="#0b1220" emissive={i < 4 ? "#c8f560" : i >= nodes.length - 2 ? "#f5a524" : "#38bdf8"} emissiveIntensity={1.6} />
        </mesh>
      ))}
      <Pulses edges={edges} count={28} color="#c8f560" speed={0.6} size={0.05} />
    </group>
  );
}

/* ---------- 2 · Foundations: a field of data ---------- */
export function DataField() {
  const ref = useRef<THREE.InstancedMesh>(null!);
  const N = 18;
  const m = useMemo(() => new THREE.Matrix4(), []);
  const colors = useMemo(() => {
    const c = new THREE.Color();
    const arr = new Float32Array(N * N * 3);
    for (let i = 0; i < N * N; i++) {
      const x = i % N, z = Math.floor(i / N);
      c.setHSL(0.22 + (x / N) * 0.35 - (z / N) * 0.1, 0.8, 0.5);
      c.toArray(arr, i * 3);
    }
    return arr;
  }, []);
  useLayoutEffect(() => {
    ref.current.instanceColor = new THREE.InstancedBufferAttribute(colors, 3);
  }, [colors]);
  useFrame((s) => {
    const t = s.clock.elapsedTime * (scroll.reduced ? 0.3 : 1);
    for (let i = 0; i < N * N; i++) {
      const x = (i % N) - N / 2, z = Math.floor(i / N) - N / 2;
      const r = Math.hypot(x, z);
      const h = 0.25 + (Math.sin(r * 0.55 - t * 1.4) * 0.5 + 0.5) * 2.4 * Math.exp(-r * 0.07) + (Math.sin(x * 0.6 + t) * 0.5 + 0.5) * 0.6;
      m.makeScale(1, h, 1);
      m.setPosition(x * 0.62, h / 2 - 1.8, z * 0.62);
      ref.current.setMatrixAt(i, m);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group rotation={[0, 0.6, 0]}>
      <instancedMesh ref={ref} args={[undefined, undefined, N * N]}>
        <boxGeometry args={[0.46, 1, 0.46]} />
        <meshStandardMaterial roughness={0.4} metalness={0.3} emissive="#1a2e05" />
      </instancedMesh>
    </group>
  );
}

/* ---------- 3 · Agents: an orchestrated graph ---------- */
export function AgentGraph() {
  const group = useRef<THREE.Group>(null!);
  const { hub, ring, edges } = useMemo(() => {
    const hub = new THREE.Vector3(0, 0, 0);
    const ring = Array.from({ length: 7 }, (_, i) => {
      const a = (i / 7) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * 4.2, Math.sin(a * 2) * 0.9, Math.sin(a) * 4.2);
    });
    const edges: Edge[] = [];
    ring.forEach((p, i) => {
      edges.push([hub, p], [p, hub], [p, ring[(i + 1) % ring.length]]);
    });
    return { hub, ring, edges };
  }, []);
  const colors = ["#fb7185", "#fbbf24", "#60a5fa", "#2dd4bf", "#34d399", "#c084fc", "#38bdf8"];
  useFrame((s, dt) => {
    group.current.rotation.y += dt * 0.12;
    group.current.rotation.x = 0.35 + Math.sin(s.clock.elapsedTime * 0.3) * 0.08;
  });
  return (
    <group ref={group}>
      <Lines edges={edges} color="#e2e8f0" opacity={0.18} />
      <mesh position={hub}>
        <octahedronGeometry args={[0.85, 0]} />
        <meshBasicMaterial color={glow("#c8f560", 2.4)} toneMapped={false} wireframe />
      </mesh>
      <mesh position={hub} scale={0.4}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color={glow("#c8f560", 3)} toneMapped={false} />
      </mesh>
      {ring.map((p, i) => (
        <group key={i} position={p}>
          <mesh>
            <dodecahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial color="#0b1220" emissive={colors[i]} emissiveIntensity={1.4} flatShading />
          </mesh>
          <mesh>
            <torusGeometry args={[0.7, 0.01, 6, 48]} />
            <meshBasicMaterial color={colors[i]} transparent opacity={0.6} />
          </mesh>
        </group>
      ))}
      <Pulses edges={edges} count={36} color="#fde68a" speed={0.55} size={0.09} />
    </group>
  );
}

/* ---------- 4 · PlanetU: a campus that builds itself ---------- */
export function Campus() {
  const ref = useRef<THREE.InstancedMesh>(null!);
  const tower = useRef<THREE.Mesh>(null!);
  const blocks = useMemo(() => {
    const out: { x: number; z: number; h: number; w: number; d: number; delay: number }[] = [];
    const rnd = mulberry(7);
    for (let gx = -5; gx <= 5; gx++)
      for (let gz = -5; gz <= 5; gz++) {
        if (Math.abs(gx) % 4 === 0 || Math.abs(gz) % 4 === 0) continue; // streets
        if (Math.abs(gx) <= 1 && Math.abs(gz) <= 1) continue; // central plaza
        const dist = Math.hypot(gx, gz);
        out.push({ x: gx * 1.1, z: gz * 1.1, w: 0.7 + rnd() * 0.25, d: 0.7 + rnd() * 0.25, h: 0.4 + rnd() * 2.6 * Math.exp(-dist * 0.12), delay: dist * 0.06 + rnd() * 0.15 });
      }
    return out;
  }, []);
  const colors = useMemo(() => {
    const arr = new Float32Array(blocks.length * 3);
    const c = new THREE.Color();
    blocks.forEach((_, i) => {
      c.set(i % 9 === 0 ? "#38bdf8" : i % 7 === 0 ? "#c8f560" : "#1e293b");
      c.toArray(arr, i * 3);
    });
    return arr;
  }, [blocks]);
  useLayoutEffect(() => {
    ref.current.instanceColor = new THREE.InstancedBufferAttribute(colors, 3);
  }, [colors]);
  const m = useMemo(() => new THREE.Matrix4(), []);
  const grow = useRef(0);
  useFrame((s, dt) => {
    // Buildings rise as you arrive and sink as you leave.
    const goal = near(4) > 0.15 ? 1 : 0;
    grow.current += (goal - grow.current) * (1 - Math.exp(-dt * 1.6));
    const g = grow.current;
    blocks.forEach((b, i) => {
      const k = Math.min(1, Math.max(0, (g - b.delay) / (1 - b.delay * 0.8)));
      const h = Math.max(0.02, b.h * k);
      m.makeScale(b.w, h, b.d);
      m.setPosition(b.x, h / 2 - 2, b.z);
      ref.current.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
    const th = 0.05 + 3.6 * g;
    tower.current.scale.set(1, th, 1);
    tower.current.position.y = th / 2 - 2;
    tower.current.rotation.y = s.clock.elapsedTime * 0.3;
  });
  return (
    <group rotation={[0, 0.5, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.01, 0]}>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial color="#05070b" />
      </mesh>
      <gridHelper args={[13.2, 12, "#c8f560", "#1f2937"]} position={[0, -1.99, 0]} />
      <instancedMesh ref={ref} args={[undefined, undefined, blocks.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.5} metalness={0.4} emissive="#0b1324" />
      </instancedMesh>
      <mesh ref={tower}>
        <cylinderGeometry args={[0.55, 0.85, 1, 6]} />
        <meshStandardMaterial color="#0b1220" emissive="#c8f560" emissiveIntensity={0.45} flatShading />
      </mesh>
    </group>
  );
}

function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- 5 · Research: a double helix of ideas ---------- */
export function Helix() {
  const group = useRef<THREE.Group>(null!);
  const { a, b, rungs } = useMemo(() => {
    const a: THREE.Vector3[] = [], b: THREE.Vector3[] = [], rungs: Edge[] = [];
    for (let i = 0; i < 44; i++) {
      const t = i * 0.32, y = (i - 22) * 0.24;
      const p = new THREE.Vector3(Math.cos(t) * 1.6, y, Math.sin(t) * 1.6);
      const q = new THREE.Vector3(-p.x, y, -p.z);
      a.push(p);
      b.push(q);
      if (i % 2 === 0) rungs.push([p, q]);
    }
    return { a, b, rungs };
  }, []);
  useFrame((s, dt) => {
    group.current.rotation.y += dt * 0.35;
    group.current.rotation.z = 0.35 + Math.sin(s.clock.elapsedTime * 0.2) * 0.05;
  });
  return (
    <group ref={group}>
      <Lines edges={rungs} color="#c084fc" opacity={0.35} />
      {a.map((p, i) => (
        <mesh key={`a${i}`} position={p}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshBasicMaterial color={glow("#c084fc", 2.2)} toneMapped={false} />
        </mesh>
      ))}
      {b.map((p, i) => (
        <mesh key={`b${i}`} position={p}>
          <sphereGeometry args={[0.1, 12, 12]} />
          <meshBasicMaterial color={glow("#38bdf8", 2.2)} toneMapped={false} />
        </mesh>
      ))}
      <Pulses edges={rungs} count={12} color="#f5d0fe" speed={0.8} size={0.06} />
    </group>
  );
}

/* ---------- 6 · Shipped: four live products ---------- */
function screenTexture(p: (typeof products)[number], i: number) {
  const W = 512, H = 720;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const grd = g.createLinearGradient(0, 0, W, H);
  grd.addColorStop(0, "#0b0f17");
  grd.addColorStop(1, "#111827");
  g.fillStyle = grd;
  g.fillRect(0, 0, W, H);
  g.fillStyle = p.color;
  g.globalAlpha = 0.16;
  g.beginPath();
  g.arc(W * 0.85, H * 0.12, 220, 0, Math.PI * 2);
  g.fill();
  g.globalAlpha = 1;
  // window chrome
  ["#ff5f57", "#febc2e", "#28c840"].forEach((col, k) => {
    g.fillStyle = col;
    g.beginPath();
    g.arc(36 + k * 26, 36, 8, 0, Math.PI * 2);
    g.fill();
  });
  g.fillStyle = "rgba(255,255,255,0.45)";
  g.font = "500 20px 'JetBrains Mono', monospace";
  g.fillText(`0${i + 1} · LIVE`, 36, 104);
  g.fillStyle = "#fff";
  g.font = "700 64px 'Bricolage Grotesque Variable', system-ui, sans-serif";
  g.fillText(p.name, 36, 184);
  g.fillStyle = "rgba(255,255,255,0.72)";
  g.font = "400 26px 'Bricolage Grotesque Variable', system-ui, sans-serif";
  wrap(g, p.tagline, 36, 236, W - 72, 34);
  // fake UI
  g.fillStyle = p.color;
  roundRect(g, 36, 330, 200, 56, 14);
  g.fill();
  g.fillStyle = "#0b0f17";
  g.font = "700 22px 'Bricolage Grotesque Variable', system-ui, sans-serif";
  g.fillText(p.stat?.value ?? "Open", 56, 367);
  for (let r = 0; r < 5; r++) {
    g.fillStyle = r === 1 ? p.color + "55" : "rgba(255,255,255,0.07)";
    roundRect(g, 36, 420 + r * 54, W - 72, 40, 10);
    g.fill();
    g.fillStyle = "rgba(255,255,255,0.25)";
    roundRect(g, 54, 434 + r * 54, 120 + ((r * 67) % 160), 12, 6);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function wrap(g: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
  let line = "";
  for (const w of text.split(" ")) {
    const test = line ? `${line} ${w}` : w;
    if (g.measureText(test).width > max && line) {
      g.fillText(line, x, y);
      line = w;
      y += lh;
    } else line = test;
  }
  g.fillText(line, x, y);
}

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

export function Monoliths({ fontsReady }: { fontsReady: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const textures = useMemo(() => products.map((p, i) => screenTexture(p, i)), [fontsReady]); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    group.current.children.forEach((c, i) => {
      c.position.y = Math.sin(t * 0.8 + i * 1.3) * 0.18;
      c.rotation.y = c.userData.baseYaw + Math.sin(t * 0.4 + i) * 0.06 + scroll.mouseX * 0.08;
    });
  });
  return (
    <group ref={group}>
      {products.map((p, i) => {
        const a = (i - 1.5) * 0.42;
        const x = Math.sin(a) * 8, z = -Math.cos(a) * 8 + 8;
        return (
          <group key={p.id} position={[x, 0, z]} userData={{ baseYaw: -a }}>
            <RoundedBox args={[2.5, 3.5, 0.16]} radius={0.12} smoothness={4}>
              <meshStandardMaterial color="#0a0d14" metalness={0.7} roughness={0.3} />
            </RoundedBox>
            <mesh position={[0, 0, 0.085]}>
              <planeGeometry args={[2.3, 3.24]} />
              <meshBasicMaterial map={textures[i]} toneMapped={false} />
            </mesh>
            <mesh position={[0, -2.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.9, 1.0, 48]} />
              <meshBasicMaterial color={glow(p.color, 2)} toneMapped={false} transparent opacity={0.8} />
            </mesh>
            <pointLight color={p.color} intensity={6} distance={5} position={[0, 0, 1.2]} />
          </group>
        );
      })}
    </group>
  );
}

/* ---------- 7 · Stack: a planet of skills ---------- */
export function SkillPlanet() {
  const group = useRef<THREE.Group>(null!);
  const points = useMemo(() => {
    const n = 900, arr = new Float32Array(n * 3);
    const g = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), th = g * i;
      arr.set([Math.cos(th) * r * 2.4, y * 2.4, Math.sin(th) * r * 2.4], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return geo;
  }, []);
  const ringColors = ["#c8f560", "#38bdf8", "#f5a524", "#c084fc", "#34d399", "#fb7185"];
  useFrame((_, dt) => {
    group.current.rotation.y += dt * 0.15;
    group.current.children.forEach((c, i) => {
      if (c.userData.moon) c.rotation.z += dt * (0.2 + i * 0.05);
    });
  });
  return (
    <group ref={group} rotation={[0.3, 0, 0]}>
      <points geometry={points}>
        <pointsMaterial color={glow("#c8f560", 1.4)} size={0.05} sizeAttenuation toneMapped={false} />
      </points>
      <mesh scale={2.3}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#05070b" roughness={0.8} />
      </mesh>
      {ringColors.map((col, i) => (
        <group key={i} rotation={[Math.PI / 2 + (i - 2.5) * 0.32, (i - 2.5) * 0.5, 0]} userData={{ moon: true }}>
          <mesh>
            <torusGeometry args={[3.2 + i * 0.32, 0.008, 6, 128]} />
            <meshBasicMaterial color={col} transparent opacity={0.35} />
          </mesh>
          <mesh position={[3.2 + i * 0.32, 0, 0]}>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshBasicMaterial color={glow(col, 2.6)} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ---------- 8 · Next: a portal ---------- */
export function Portal() {
  const ring = useRef<THREE.Group>(null!);
  const stream = useRef<THREE.InstancedMesh>(null!);
  const COUNT = 220;
  const parts = useMemo(
    () => Array.from({ length: COUNT }, () => ({ a: Math.random() * Math.PI * 2, r: 0.6 + Math.random() * 2.2, z: Math.random() * 14, v: 2 + Math.random() * 3 })),
    [],
  );
  const m = useMemo(() => new THREE.Matrix4(), []);
  useFrame((s, dt) => {
    ring.current.rotation.z += dt * 0.25;
    parts.forEach((p, i) => {
      p.z -= dt * p.v;
      if (p.z < 0) p.z = 14;
      const r = p.r * (0.3 + (p.z / 14) * 0.9);
      m.makeTranslation(Math.cos(p.a + s.clock.elapsedTime * 0.2) * r, Math.sin(p.a + s.clock.elapsedTime * 0.2) * r, p.z - 15);
      stream.current.setMatrixAt(i, m);
    });
    stream.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group>
      <group ref={ring}>
        <mesh>
          <torusGeometry args={[3, 0.06, 16, 128]} />
          <meshBasicMaterial color={glow("#c8f560", 2)} toneMapped={false} />
        </mesh>
        <mesh>
          <torusGeometry args={[3.45, 0.015, 8, 128]} />
          <meshBasicMaterial color={glow("#38bdf8", 2)} toneMapped={false} />
        </mesh>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 3.45, Math.sin(a) * 3.45, 0]}>
              <boxGeometry args={[0.12, 0.12, 0.12]} />
              <meshBasicMaterial color={glow("#f5a524", 2.5)} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
      <mesh position={[0, 0, -0.2]}>
        <circleGeometry args={[2.95, 64]} />
        <meshBasicMaterial color="#05080a" transparent opacity={0.9} />
      </mesh>
      <instancedMesh ref={stream} args={[undefined, undefined, COUNT]}>
        <sphereGeometry args={[0.025, 6, 6]} />
        <meshBasicMaterial color={glow("#e9ffb0", 1.6)} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

export { LIME };
