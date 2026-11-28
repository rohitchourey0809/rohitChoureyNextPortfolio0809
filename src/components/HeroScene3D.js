"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function OrbitingScene({ shouldReduceMotion }) {
  const scene = useRef(null);
  const keyLight = useRef(null);
  const particles = useMemo(() => {
    return Array.from({ length: 80 }, (_, index) => {
      const angle = index * 2.39996;
      const radius = 1.8 + ((index * 17) % 100) / 100;
      return [
        Math.cos(angle) * radius,
        Math.sin(angle * 1.7) * 1.5,
        Math.sin(angle) * radius * 0.55,
      ];
    });
  }, []);

  useFrame((state, delta) => {
    if (keyLight.current) {
      keyLight.current.position.x = THREE.MathUtils.damp(
        keyLight.current.position.x,
        state.pointer.x * 3,
        2.5,
        delta,
      );
      keyLight.current.position.y = THREE.MathUtils.damp(
        keyLight.current.position.y,
        state.pointer.y * 2,
        2.5,
        delta,
      );
    }
    if (!scene.current || shouldReduceMotion) return;
    scene.current.rotation.y = THREE.MathUtils.damp(
      scene.current.rotation.y,
      Math.sin(state.clock.elapsedTime * 0.22) * 0.16,
      1.5,
      delta,
    );
    scene.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.18) * 0.035;
  });

  return (
    <>
      <group ref={scene}>
        <mesh rotation={[0.42, 0.25, -0.32]}>
          <torusGeometry args={[1.6, 0.009, 12, 160]} />
          <meshBasicMaterial color="#67e8f9" transparent opacity={0.42} />
        </mesh>
        <mesh rotation={[-0.32, -0.45, 0.54]} scale={1.12}>
          <torusGeometry args={[1.85, 0.006, 10, 160]} />
          <meshBasicMaterial color="#818cf8" transparent opacity={0.3} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.92, 2]} />
          <meshPhysicalMaterial
            color="#112945"
            metalness={0.62}
            roughness={0.2}
            transmission={0.12}
            thickness={0.8}
            clearcoat={1}
            clearcoatRoughness={0.15}
            transparent
            opacity={0.62}
          />
        </mesh>
        <mesh position={[0.28, 0.32, 0.72]}>
          <icosahedronGeometry args={[0.32, 2]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#0891b2"
            emissiveIntensity={0.9}
            metalness={0.35}
            roughness={0.2}
          />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array(particles.flat()), 3]}
              count={particles.length}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#a5f3fc"
            size={0.025}
            sizeAttenuation
            transparent
            opacity={0.75}
          />
        </points>
      </group>
      <pointLight
        ref={keyLight}
        position={[2, 2, 3]}
        intensity={4.2}
        color="#67e8f9"
      />
    </>
  );
}

export default function HeroScene3D({ shouldReduceMotion }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.8], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
      className="!absolute inset-0 [&_canvas]:!h-full [&_canvas]:!w-full"
      fallback={null}
    >
      <ambientLight intensity={1.1} />
      <pointLight position={[-2, -1, 1]} intensity={2.6} color="#818cf8" />
      <OrbitingScene shouldReduceMotion={shouldReduceMotion} />
    </Canvas>
  );
}
