"use client";

import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  PresentationControls,
  RoundedBox,
} from "@react-three/drei";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

function DeskKeys() {
  const keys = useMemo(() => {
    const rows = [];
    for (let row = 0; row < 4; row += 1) {
      const count = row === 3 ? 7 : 14;
      for (let key = 0; key < count; key += 1) {
        rows.push({
          x: (key - (count - 1) / 2) * 0.155,
          z: row * 0.135,
          width: row === 3 && key === 3 ? 0.38 : 0.115,
        });
      }
    }
    return rows;
  }, []);

  return (
    <group position={[-0.1, 0.22, 0.15]}>
      <RoundedBox args={[2.45, 0.09, 0.66]} radius={0.12} smoothness={4}>
        <meshStandardMaterial color="#1d2938" metalness={0.48} roughness={0.34} />
      </RoundedBox>
      {keys.map((key, index) => (
        <mesh
          key={index}
          position={[key.x, 0.057, key.z - 0.19]}
          castShadow
        >
          <boxGeometry args={[key.width, 0.025, 0.085]} />
          <meshStandardMaterial
            color={index % 7 === 0 ? "#234252" : "#394655"}
            metalness={0.18}
            roughness={0.42}
          />
        </mesh>
      ))}
      <mesh position={[0, 0.074, 0.07]}>
        <boxGeometry args={[0.48, 0.026, 0.09]} />
        <meshStandardMaterial color="#627485" metalness={0.22} roughness={0.38} />
      </mesh>
    </group>
  );
}

function ProjectToken({ index, activeIndex, onSelect }) {
  const active = index === activeIndex;
  const x = (index - 3) * 0.76;

  return (
    <group
      position={[x, active ? 1.37 : 1.08, 1.05 + (active ? 0.12 : 0)]}
      rotation={[0, active ? 0 : (index - 3) * -0.055, 0]}
      scale={active ? 1.12 : 0.91}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(index);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <RoundedBox args={[0.57, 0.72, 0.075]} radius={0.055} smoothness={3}>
        <meshPhysicalMaterial
          color={active ? "#13384d" : "#182638"}
          metalness={0.36}
          roughness={0.3}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
          transparent
          opacity={active ? 0.98 : 0.78}
        />
      </RoundedBox>
      <mesh position={[0, 0, 0.042]}>
        <planeGeometry args={[0.46, 0.58]} />
        <meshBasicMaterial
          color={active ? "#0b2639" : "#101b2a"}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[-0.12, 0.17, 0.049]}>
        <boxGeometry args={[0.12, 0.12, 0.006]} />
        <meshStandardMaterial
          color={["#22d3ee", "#60a5fa", "#a78bfa", "#34d399"][index % 4]}
          emissive={["#0891b2", "#2563eb", "#7c3aed", "#059669"][index % 4]}
          emissiveIntensity={active ? 0.42 : 0.16}
          roughness={0.36}
        />
      </mesh>
      {[0, 1, 2].map((line) => (
        <mesh key={line} position={[0.06, 0.13 - line * 0.105, 0.05]}>
          <boxGeometry args={[0.19 - (line % 2) * 0.04, 0.018, 0.006]} />
          <meshBasicMaterial
            color={line === 0 ? "#b8eff8" : "#829bad"}
            transparent
            opacity={line === 0 ? 0.8 : 0.42}
          />
        </mesh>
      ))}
      <mesh position={[0, -0.18, 0.05]}>
        <boxGeometry args={[0.3, 0.018, 0.006]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={active ? 0.85 : 0.35} />
      </mesh>
    </group>
  );
}

function DeskSet({ activeIndex, onSelect, projectCount }) {
  return (
    <group>
      <group position={[0, 0, -0.12]}>
        <RoundedBox
          args={[8.8, 0.24, 3.6]}
          radius={0.09}
          smoothness={5}
          position={[0, -0.04, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#503a30"
            roughness={0.47}
            metalness={0.1}
          />
        </RoundedBox>
        {[-3.8, 3.8].map((x) =>
          [-1.35, 1.25].map((z) => (
            <mesh
              key={`${x}-${z}`}
              position={[x, -1.12, z]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[0.22, 2, 0.22]} />
              <meshStandardMaterial color="#253445" metalness={0.32} roughness={0.43} />
            </mesh>
          )),
        )}
        <mesh position={[0, 0.12, -1.34]} castShadow receiveShadow>
          <boxGeometry args={[8.1, 0.16, 0.14]} />
          <meshStandardMaterial color="#202e3c" metalness={0.3} roughness={0.44} />
        </mesh>
      </group>

      <group position={[0, 0, -1.03]}>
        <mesh position={[0, 1.04, 0]}>
          <cylinderGeometry args={[0.11, 0.17, 1.55, 24]} />
          <meshStandardMaterial color="#71808e" metalness={0.75} roughness={0.26} />
        </mesh>
        <RoundedBox
          args={[3.75, 2.25, 0.2]}
          radius={0.14}
          smoothness={6}
          position={[0, 2.16, 0]}
          castShadow
        >
          <meshStandardMaterial color="#172434" metalness={0.6} roughness={0.24} />
        </RoundedBox>
        <mesh position={[0, 2.16, 0.105]}>
          <planeGeometry args={[3.48, 1.98]} />
          <meshBasicMaterial color="#081827" toneMapped={false} />
        </mesh>
        <mesh position={[-1.12, 2.42, 0.111]}>
          <circleGeometry args={[0.12, 28]} />
          <meshBasicMaterial color="#22d3ee" toneMapped={false} />
        </mesh>
        <mesh position={[-0.63, 2.42, 0.11]}>
          <boxGeometry args={[0.5, 0.035, 0.008]} />
          <meshBasicMaterial color="#b7d4e0" />
        </mesh>
        {[-0.92, -0.66, -0.4, -0.14, 0.12].map((x, index) => (
          <mesh key={index} position={[x, 1.83, 0.112]}>
            <boxGeometry args={[0.24, 0.026, 0.008]} />
            <meshBasicMaterial
              color={index % 2 ? "#718fa7" : "#55d5e5"}
              transparent
              opacity={0.78}
            />
          </mesh>
        ))}
        {[-0.75, -0.49, -0.23, 0.03, 0.29].map((x, index) => (
          <mesh key={index} position={[x, 1.58, 0.112]}>
            <boxGeometry args={[0.35, 0.025, 0.008]} />
            <meshBasicMaterial
              color={index === activeIndex % 5 ? "#38bdf8" : "#7990a1"}
              transparent
              opacity={index === activeIndex % 5 ? 0.82 : 0.48}
            />
          </mesh>
        ))}
        <mesh position={[1.18, 1.96, 0.12]}>
          <boxGeometry args={[0.92, 0.98, 0.016]} />
          <meshStandardMaterial
            color="#122c40"
            emissive="#0e7490"
            emissiveIntensity={0.18}
            roughness={0.32}
          />
        </mesh>
        <mesh position={[1.18, 1.96, 0.132]}>
          <boxGeometry args={[0.74, 0.69, 0.008]} />
          <meshBasicMaterial
            color={["#164e63", "#1d4ed8", "#5b21b6", "#047857", "#9a3412"][activeIndex % 5]}
            transparent
            opacity={0.75}
          />
        </mesh>
        <mesh position={[1.18, 1.47, 0.12]}>
          <boxGeometry args={[0.46, 0.035, 0.01]} />
          <meshBasicMaterial color="#38bdf8" toneMapped={false} />
        </mesh>
        <mesh position={[0, 1.02, 0.18]}>
          <boxGeometry args={[0.46, 0.035, 0.09]} />
          <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.55} />
        </mesh>
      </group>

      <DeskKeys />

      <group position={[1.78, 0.2, 0.42]}>
        <mesh position={[0, 0.045, 0]} rotation={[0, 0, 0]}>
          <sphereGeometry args={[0.19, 24, 16]} />
          <meshStandardMaterial color="#26374a" metalness={0.42} roughness={0.32} />
        </mesh>
        <mesh position={[0, 0.1, 0.015]}>
          <boxGeometry args={[0.012, 0.1, 0.008]} />
          <meshBasicMaterial color="#55d5e5" />
        </mesh>
      </group>

      <group position={[-2.65, 0.14, 0.35]} rotation={[0, 0.08, -0.035]}>
        <RoundedBox args={[1.28, 0.055, 1.42]} radius={0.06} smoothness={3}>
          <meshStandardMaterial color="#d5c4a9" roughness={0.82} />
        </RoundedBox>
        {[-0.34, -0.15, 0.04, 0.23].map((y, index) => (
          <mesh key={index} position={[-0.08, 0.035, y]}>
            <boxGeometry args={[0.82 - (index % 2) * 0.1, 0.008, 0.012]} />
            <meshBasicMaterial color="#738292" transparent opacity={0.46} />
          </mesh>
        ))}
        <mesh position={[0.38, 0.06, 0.43]} rotation={[0, 0, -0.32]}>
          <cylinderGeometry args={[0.018, 0.018, 0.72, 8]} />
          <meshStandardMaterial color="#22d3ee" metalness={0.32} roughness={0.36} />
        </mesh>
      </group>

      {Array.from({ length: projectCount }, (_, index) => (
        <ProjectToken
          key={index}
          index={index}
          activeIndex={activeIndex}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

export default function DeveloperDeskScene({
  activeIndex,
  onSelect,
  projectCount,
  reducedMotion,
  visible,
}) {
  useEffect(
    () => () => {
      document.body.style.cursor = "auto";
    },
    [],
  );

  return (
    <Canvas
      frameloop={visible ? "always" : "never"}
      dpr={[1, 1.25]}
      camera={{ position: [0, 5.2, 13], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      className="!absolute inset-0 [&_canvas]:!h-full [&_canvas]:!w-full"
      fallback={
        <div className="absolute inset-0 bg-gradient-to-br from-[#10243a] via-[#0b1425] to-[#050816]" />
      }
    >
      <ambientLight intensity={0.8} />
      <hemisphereLight args={["#b8edff", "#21170f", 1.15]} />
      <directionalLight
        position={[-4, 7, 5]}
        intensity={2.8}
        color="#d9f6ff"
      />
      <pointLight position={[0, 4, 2]} intensity={2.1} color="#22d3ee" />
      <pointLight position={[4, 2, -3]} intensity={1.1} color="#818cf8" />
      <PresentationControls
        global
        snap={reducedMotion ? false : true}
        speed={reducedMotion ? 0 : 1.2}
        rotation={[0, -0.08, 0]}
        polar={[-0.08, 0.12]}
        azimuth={[-0.24, 0.24]}
        config={{ mass: 1.3, tension: 150, friction: 25 }}
      >
        <DeskSet
          activeIndex={activeIndex}
          onSelect={onSelect}
          projectCount={projectCount}
        />
      </PresentationControls>
      <ContactShadows
        position={[0, -1.12, 0]}
        opacity={0.38}
        scale={13}
        blur={2.8}
        far={5}
        color="#020617"
      />
    </Canvas>
  );
}
