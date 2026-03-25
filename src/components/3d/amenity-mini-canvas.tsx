"use client";

import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function AmenitySymbol({ type }: { type: string }) {
  if (type === "pool") {
    return (
      <mesh>
        <torusGeometry args={[0.46, 0.14, 24, 100]} />
        <meshStandardMaterial
          color="#4cb9d8"
          metalness={0.35}
          roughness={0.3}
        />
      </mesh>
    );
  }

  if (type === "gym") {
    return (
      <group>
        <mesh position={[-0.35, 0, 0]}>
          <sphereGeometry args={[0.18, 18, 18]} />
          <meshStandardMaterial color="#9ea4a8" />
        </mesh>
        <mesh position={[0.35, 0, 0]}>
          <sphereGeometry args={[0.18, 18, 18]} />
          <meshStandardMaterial color="#9ea4a8" />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.08, 0.08, 0.56, 18]} />
          <meshStandardMaterial color="#54585a" />
        </mesh>
      </group>
    );
  }

  if (type === "restaurant") {
    return (
      <mesh rotation={[0.6, 0.3, 0]}>
        <coneGeometry args={[0.38, 0.82, 30]} />
        <meshStandardMaterial
          color="#d8ad6e"
          metalness={0.45}
          roughness={0.2}
        />
      </mesh>
    );
  }

  return (
    <mesh>
      <icosahedronGeometry args={[0.42, 0]} />
      <meshStandardMaterial color="#d8bb76" metalness={0.72} roughness={0.15} />
    </mesh>
  );
}

export function AmenityMiniCanvas({ type }: { type: string }) {
  return (
    <div className="h-36 w-full rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
      <Canvas camera={{ position: [0, 0.4, 2.1], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.55} />
        <pointLight position={[2, 3, 2]} intensity={1.2} color="#ffe2b1" />
        <Float speed={1.5} rotationIntensity={0.9} floatIntensity={0.9}>
          <AmenitySymbol type={type} />
        </Float>
      </Canvas>
    </div>
  );
}
