import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { CameraRig } from "./CameraRig";
import { scroll } from "./state";
import { AgentGraph, Campus, Core, DataField, Helix, Monoliths, NeuralNet, Portal, SkillPlanet, Station } from "./Pieces";

export default function World({ fontsReady }: { fontsReady: boolean }) {
  const lite = scroll.mobile || scroll.reduced;
  return (
    <Canvas
      dpr={[1, lite ? 1.5 : 1.75]}
      camera={{ fov: 45, near: 0.1, far: 140, position: [0, 0.6, 11] }}
      gl={{ antialias: !lite, powerPreference: "high-performance" }}
      style={{ position: "fixed", inset: 0, zIndex: 0 }}
      aria-hidden
    >
      <color attach="background" args={["#07080d"]} />
      <fog attach="fog" args={["#07080d", 14, 46]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 10, 8]} intensity={1.4} color="#e2e8f0" />
      <pointLight position={[-8, -4, -60]} intensity={40} distance={60} color="#38bdf8" />
      <pointLight position={[8, 6, -140]} intensity={40} distance={60} color="#c8f560" />
      <Stars radius={90} depth={180} count={lite ? 2500 : 5000} factor={3.2} saturation={0} fade speed={0.6} />

      <CameraRig />

      <Station index={0}><Core /></Station>
      <Station index={1}><NeuralNet /></Station>
      <Station index={2}><DataField /></Station>
      <Station index={3}><AgentGraph /></Station>
      <Station index={4}><Campus /></Station>
      <Station index={5}><Helix /></Station>
      <Station index={6}><Monoliths fontsReady={fontsReady} /></Station>
      <Station index={7}><SkillPlanet /></Station>
      <Station index={8}><Portal /></Station>

      {!lite && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.85} luminanceThreshold={0.62} luminanceSmoothing={0.2} mipmapBlur />
          <Vignette offset={0.25} darkness={0.75} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
