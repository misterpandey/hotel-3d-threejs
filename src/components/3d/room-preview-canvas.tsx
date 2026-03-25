"use client";

import { Environment, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMemo } from "react";
import { GltfScene } from "@/components/3d/gltf-scene";
import type { RoomCategory } from "@/types";

function RoomModel({ category }: { category: RoomCategory }) {
  const palette = useMemo(() => {
    if (category === "suite") return { primary: "#d6b676", accent: "#2b1f10" };
    if (category === "deluxe") return { primary: "#8ea6ba", accent: "#1f2a36" };
    return { primary: "#b7a892", accent: "#2e2721" };
  }, [category]);

  return (
    <group>
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <boxGeometry args={[3.2, 0.12, 2.1]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
      <mesh position={[0, 0.1, 0]} castShadow>
        <boxGeometry args={[2.8, 0.35, 1.7]} />
        <meshStandardMaterial
          color={palette.primary}
          metalness={0.4}
          roughness={0.45}
        />
      </mesh>
      <mesh position={[-1.1, 0.35, 0]} castShadow>
        <boxGeometry args={[0.5, 0.45, 1.2]} />
        <meshStandardMaterial color={palette.accent} />
      </mesh>
      <mesh position={[1.05, 0.35, -0.35]} castShadow>
        <boxGeometry args={[0.7, 0.45, 0.5]} />
        <meshStandardMaterial color="#f6ecd5" />
      </mesh>
      <mesh position={[1.05, 0.66, -0.35]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial
          emissive="#ffdf9f"
          emissiveIntensity={0.6}
          color="#ffe7b8"
        />
      </mesh>
    </group>
  );
}

export function RoomPreviewCanvas({ category }: { category: RoomCategory }) {
  const roomModelUrl = process.env.NEXT_PUBLIC_ROOM_MODEL_URL;

  return (
    <div className="h-72 w-full overflow-hidden rounded-2xl border border-white/10 bg-black/45">
      <Canvas
        camera={{ position: [2.8, 1.6, 3.3], fov: 40 }}
        shadows
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 5, 3]} intensity={1.2} />
        {roomModelUrl ? (
          <GltfScene
            modelUrl={roomModelUrl}
            scale={1.14}
            position={[0, -0.22, 0]}
            rotation={[0, Math.PI * 0.28, 0]}
          />
        ) : (
          <RoomModel category={category} />
        )}
        <OrbitControls
          enablePan={false}
          minDistance={2.8}
          maxDistance={5.2}
          autoRotate
          autoRotateSpeed={0.8}
          maxPolarAngle={Math.PI / 2.1}
        />
        <Environment preset="warehouse" />
      </Canvas>
    </div>
  );
}
