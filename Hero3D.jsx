import * as THREE from "three";
import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

function Crate({ p, s = 1, c = "#3de0ff" }) {
  const r = useRef();
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), []);
  useFrame((_, d) => { r.current.rotation.y += d * 0.4; });
  return (
    <Float speed={2} floatIntensity={1.5} position={p}>
      <group ref={r} scale={s}>
        <mesh><boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#0b1a33" emissive={c} emissiveIntensity={0.25} metalness={0.8} roughness={0.2} /></mesh>
        <lineSegments geometry={edges}><lineBasicMaterial color={c} /></lineSegments>
      </group>
    </Float>
  );
}
export default function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 1, 7], fov: 50 }} aria-hidden="true">
      <ambientLight intensity={0.6} /><pointLight position={[4, 4, 4]} intensity={60} color="#3de0ff" />
      <Crate p={[0, 0, 0]} s={1.6} /><Crate p={[-2.6, 1.1, -1]} s={0.9} c="#ffb347" /><Crate p={[2.5, -0.8, -0.5]} s={1.1} />
      <Crate p={[1.4, 1.8, -2]} s={0.6} c="#7c8cff" /><Crate p={[-1.8, -1.4, 0.5]} s={0.7} c="#7c8cff" />
      <gridHelper args={[20, 40, "#3de0ff", "#12304f"]} position={[0, -2.4, 0]} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
    </Canvas>
  );
}
