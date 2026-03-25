"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { PointerLockControls, Sky } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Corridor() {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    if (!lightRef.current) return;
    lightRef.current.intensity =
      1.1 + Math.sin(clock.getElapsedTime() * 1.8) * 0.22;
  });

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
      {Array.from({ length: 10 }).map((_, index) => (
        <mesh key={index} position={[0, 1.2, -index * 2.8]} castShadow>
          <boxGeometry args={[5, 2.4, 0.2]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#3a3328" : "#272727"}
          />
        </mesh>
      ))}
      <pointLight
        ref={lightRef}
        position={[0, 2.6, -3]}
        intensity={1.15}
        color="#ffd99e"
      />
    </group>
  );
}

export function VirtualTourCanvas() {
  return (
    <div className="h-[70vh] w-full overflow-hidden rounded-3xl border border-white/15 bg-black/70">
      <Canvas shadows camera={{ position: [0, 1.5, 4], fov: 70 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 8, 1]} intensity={0.7} />
        <Sky
          distance={350}
          sunPosition={[1, 0.2, 0]}
          inclination={0.2}
          azimuth={0.25}
        />
        <Corridor />
        <PointerLockControls />
      </Canvas>
    </div>
  );
}
