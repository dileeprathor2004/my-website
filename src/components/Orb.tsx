import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, Stars } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Sculpture() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += delta * 0.12;
    mesh.current.rotation.y += delta * 0.2;
    mesh.current.rotation.z = THREE.MathUtils.lerp(mesh.current.rotation.z, state.pointer.x * 0.18, 0.025);
  });
  return (
    <Float speed={1.3} rotationIntensity={0.45} floatIntensity={0.8}>
      <mesh ref={mesh} scale={1.55}>
        <icosahedronGeometry args={[1, 18]} />
        <MeshDistortMaterial color="#a78bfa" roughness={0.16} metalness={0.82} distort={0.34} speed={1.8} />
      </mesh>
      <mesh scale={2.05}>
        <torusGeometry args={[1.35, 0.012, 16, 160]} />
        <meshStandardMaterial color="#e9e4f5" metalness={1} roughness={0.22} />
      </mesh>
      <mesh rotation={[1.05, 0.4, 0.3]} scale={2.35}>
        <torusGeometry args={[1.35, 0.008, 12, 160]} />
        <meshStandardMaterial color="#8b5cf6" metalness={0.9} roughness={0.25} />
      </mesh>
    </Float>
  );
}

export default function Orb() {
  return (
    <div className="orb-canvas" aria-label="Animated purple 3D abstract sculpture">
      <Canvas camera={{ position: [0, 0, 6], fov: 42 }} dpr={[1, 1.7]}>
        <ambientLight intensity={0.8} />
        <pointLight position={[4, 4, 4]} intensity={30} color="#c4b5fd" />
        <pointLight position={[-4, -2, 2]} intensity={18} color="#7c3aed" />
        <Sculpture />
        <Stars radius={30} depth={12} count={450} factor={2} fade speed={0.4} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
