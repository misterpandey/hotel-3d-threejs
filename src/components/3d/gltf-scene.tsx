"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import type { Group, Object3D } from "three";
import { DRACOLoader } from "three-stdlib";

type Vec3 = [number, number, number];

interface GltfSceneProps {
  modelUrl: string;
  scale?: number;
  position?: Vec3;
  rotation?: Vec3;
}

export function GltfScene({
  modelUrl,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: GltfSceneProps) {
  const gltf = useGLTF(modelUrl, true, true, (loader) => {
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(
      "https://www.gstatic.com/draco/versioned/decoders/1.5.7/",
    );
    loader.setDRACOLoader(dracoLoader);
  });

  const scene = useMemo(() => gltf.scene.clone(true), [gltf.scene]);

  useEffect(() => {
    scene.traverse((object: Object3D) => {
      object.castShadow = true;
      object.receiveShadow = true;
    });
  }, [scene]);

  return (
    <primitive
      object={scene as Group}
      scale={scale}
      position={position}
      rotation={rotation}
    />
  );
}
