"use client";

import {
  Environment,
  Float,
  MeshReflectorMaterial,
  Sparkles,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { GltfScene } from "@/components/3d/gltf-scene";
import * as THREE from "three";

function ProceduralHotel() {
  return (
    <>
      <mesh position={[0, 1.7, 0]} castShadow>
        <boxGeometry args={[3.6, 2.4, 1.3]} />
        <meshStandardMaterial
          color="#131313"
          metalness={0.55}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, 3.15, 0]} castShadow>
        <boxGeometry args={[2.4, 0.5, 1.2]} />
        <meshStandardMaterial color="#c6a866" metalness={0.8} roughness={0.2} />
      </mesh>

      <mesh position={[0, 0.62, 1.02]} castShadow>
        <boxGeometry args={[2.8, 0.9, 0.08]} />
        <meshStandardMaterial
          color="#f1e1ba"
          emissive="#f0d28f"
          emissiveIntensity={0.14}
        />
      </mesh>

      {[-1.2, -0.4, 0.4, 1.2].map((x) => (
        <mesh key={x} position={[x, 1.9, 0.71]} castShadow>
          <boxGeometry args={[0.5, 1.2, 0.05]} />
          <meshStandardMaterial
            color="#f6dca6"
            emissive="#f6dca6"
            emissiveIntensity={0.25}
          />
        </mesh>
      ))}

      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
        <mesh position={[-2.8, 1.5, -0.2]}>
          <icosahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial
            color="#a77a2f"
            metalness={0.95}
            roughness={0.08}
          />
        </mesh>
      </Float>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
        <mesh position={[2.7, 2.1, 0.4]}>
          <octahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial
            color="#f6db9b"
            metalness={0.7}
            roughness={0.15}
          />
        </mesh>
      </Float>
    </>
  );
}

function HotelShowcase({ modelUrl }: { modelUrl?: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const scrollProgress = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const max = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      scrollProgress.current = window.scrollY / max;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useFrame((state, delta) => {
    const targetY = 2.9 + scrollProgress.current * 1.3;
    const targetZ = 9 - scrollProgress.current * 3.6;
    const targetX = Math.sin(scrollProgress.current * Math.PI) * 1.3;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetX,
      delta * 1.9,
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      delta * 2.2,
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetZ,
      delta * 2.2,
    );
    state.camera.lookAt(0, 1.4, 0);

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      {modelUrl ? (
        <GltfScene modelUrl={modelUrl} scale={1.24} position={[0, 0, 0]} />
      ) : (
        <ProceduralHotel />
      )}
    </group>
  );
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.28} />
      <directionalLight
        position={[4, 8, 5]}
        intensity={1.8}
        color="#fff0c7"
        castShadow
      />
      <pointLight position={[-4, 3, -2]} intensity={0.6} color="#99d0ff" />
      <spotLight
        position={[0, 8, 0]}
        intensity={0.7}
        angle={0.5}
        penumbra={1}
        color="#f7dda4"
      />
    </>
  );
}

function Ground() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.01, 0]}
      receiveShadow
    >
      <planeGeometry args={[50, 50]} />
      <MeshReflectorMaterial
        blur={[350, 80]}
        resolution={1024}
        mixBlur={1}
        mixStrength={14}
        depthScale={1}
        minDepthThreshold={0.82}
        color="#0d0d0d"
        metalness={0.5}
        roughness={0.22}
      />
    </mesh>
  );
}

export function HeroCanvas() {
  const hotelModelUrl = process.env.NEXT_PUBLIC_HOTEL_MODEL_URL;

  const cameraConfig = useMemo(
    () => ({
      fov: 45,
      near: 0.1,
      far: 120,
      position: [0, 3, 9] as [number, number, number],
    }),
    [],
  );

  return (
    <Canvas shadows dpr={[1, 1.7]} camera={cameraConfig}>
      <color attach="background" args={["#090909"]} />
      <fog attach="fog" args={["#090909", 8, 28]} />
      <SceneLights />
      <Suspense fallback={null}>
        <HotelShowcase modelUrl={hotelModelUrl} />
        <Ground />
        <Environment preset="night" />
        <Sparkles
          count={90}
          scale={[10, 3, 8]}
          size={2.1}
          speed={0.24}
          color="#f3d28a"
        />
      </Suspense>
    </Canvas>
  );
}
