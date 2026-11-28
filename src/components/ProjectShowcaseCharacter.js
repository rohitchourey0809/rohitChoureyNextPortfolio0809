"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float } from "@react-three/drei";
import { Component, Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

const skinMaterial = new THREE.MeshStandardMaterial({
  color: "#c98f72",
  roughness: 0.62,
  metalness: 0,
});

const shirtMaterial = new THREE.MeshStandardMaterial({
  color: "#182d4a",
  roughness: 0.46,
  metalness: 0.12,
});

const jacketMaterial = new THREE.MeshStandardMaterial({
  color: "#101a2b",
  roughness: 0.42,
  metalness: 0.18,
});

const hairMaterial = new THREE.MeshStandardMaterial({
  color: "#171923",
  roughness: 0.78,
});

function Finger({ index, raisedCount, reducedMotion }) {
  const root = useRef(null);
  const middle = useRef(null);
  const tip = useRef(null);
  const isThumb = index === 0;
  const isRaised = index < raisedCount;
  const x = isThumb ? -0.235 : -0.15 + (index - 1) * 0.095;
  const y = isThumb ? -0.045 : 0.13;

  useFrame((_, delta) => {
    if (!root.current || !middle.current || !tip.current) return;

    const curl = isRaised ? 0 : isThumb ? 0.9 : 1.08;
    const blend = reducedMotion
      ? 1
      : THREE.MathUtils.damp(0, 1, 10, delta);

    root.current.rotation.z = THREE.MathUtils.damp(
      root.current.rotation.z,
      isThumb ? (isRaised ? 0.16 : 1.05) : curl,
      11,
      delta,
    );
    middle.current.rotation.z = THREE.MathUtils.damp(
      middle.current.rotation.z,
      isRaised ? 0.05 : isThumb ? 0.38 : 0.52,
      11,
      delta,
    );
    tip.current.rotation.z = THREE.MathUtils.damp(
      tip.current.rotation.z,
      isRaised ? 0.02 : 0.28,
      11,
      delta,
    );
    if (reducedMotion) {
      root.current.rotation.z = isThumb
        ? isRaised
          ? 0.16
          : 1.05
        : curl;
      middle.current.rotation.z = isRaised ? 0.05 : isThumb ? 0.38 : 0.52;
      tip.current.rotation.z = isRaised ? 0.02 : 0.28;
    }
  });

  return (
    <group ref={root} position={[x, y, 0.07]}>
      <mesh position={[0, 0.085, 0]}>
        <capsuleGeometry
          args={[isThumb ? 0.041 : 0.034, isThumb ? 0.1 : 0.12, 5, 10]}
        />
        <primitive object={skinMaterial} attach="material" />
      </mesh>
      {!isThumb && (
        <group ref={middle} position={[0, 0.16, 0]}>
          <mesh position={[0, 0.067, 0]}>
            <capsuleGeometry args={[0.031, 0.09, 5, 10]} />
            <primitive object={skinMaterial} attach="material" />
          </mesh>
          <group ref={tip} position={[0, 0.135, 0]}>
            <mesh position={[0, 0.047, 0]}>
              <capsuleGeometry args={[0.029, 0.06, 5, 10]} />
              <primitive object={skinMaterial} attach="material" />
            </mesh>
            <mesh position={[0, 0.081, 0.006]}>
              <sphereGeometry args={[0.024, 12, 10]} />
              <meshStandardMaterial
                color="#e6b9a5"
                roughness={0.52}
                metalness={0}
              />
            </mesh>
          </group>
        </group>
      )}
      {isThumb && (
        <mesh position={[0.013, 0.15, 0.005]}>
          <sphereGeometry args={[0.034, 12, 10]} />
          <primitive object={skinMaterial} attach="material" />
        </mesh>
      )}
    </group>
  );
}

function DeveloperAvatar({ raisedCount, reducedMotion }) {
  const body = useRef(null);
  const head = useRef(null);
  const raisedArm = useRef(null);
  const fingerIndices = useMemo(() => [0, 1, 2, 3, 4], []);

  useFrame((state, delta) => {
    if (body.current && !reducedMotion) {
      body.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.025;
      body.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 1.1) * 0.007;
    }

    if (head.current && !reducedMotion) {
      head.current.rotation.y = THREE.MathUtils.damp(
        head.current.rotation.y,
        state.pointer.x * 0.12 + Math.sin(state.clock.elapsedTime * 0.42) * 0.035,
        2,
        delta,
      );
      head.current.rotation.x = THREE.MathUtils.damp(
        head.current.rotation.x,
        -state.pointer.y * 0.07,
        2,
        delta,
      );
    }

    if (raisedArm.current && !reducedMotion) {
      raisedArm.current.rotation.z = THREE.MathUtils.damp(
        raisedArm.current.rotation.z,
        -0.34 + Math.sin(state.clock.elapsedTime * 1.25) * 0.025,
        3,
        delta,
      );
    }
  });

  return (
    <group ref={body} position={[0, -0.12, 0]}>
      <group ref={head} position={[-0.05, 0.86, 0]}>
        <mesh position={[0, 0.08, 0]}>
          <sphereGeometry args={[0.285, 40, 32]} />
          <meshStandardMaterial
            color="#c98f72"
            roughness={0.62}
            metalness={0}
          />
        </mesh>
        <mesh position={[0, -0.12, 0.025]}>
          <sphereGeometry args={[0.205, 32, 20]} />
          <meshStandardMaterial color="#ca9176" roughness={0.65} />
        </mesh>

        <mesh position={[0, 0.22, -0.005]} scale={[1.03, 0.56, 1]}>
          <sphereGeometry args={[0.28, 32, 24]} />
          <primitive object={hairMaterial} attach="material" />
        </mesh>
        <mesh position={[0.095, 0.275, 0.09]} rotation={[0.04, 0.12, -0.22]}>
          <sphereGeometry args={[0.16, 24, 18]} />
          <primitive object={hairMaterial} attach="material" />
        </mesh>
        <mesh position={[-0.105, 0.27, 0.12]} rotation={[0.08, -0.12, 0.18]}>
          <sphereGeometry args={[0.145, 24, 18]} />
          <primitive object={hairMaterial} attach="material" />
        </mesh>

        {[[-0.278, -0.005, 0], [0.278, -0.005, 0]].map(
          ([x, y, z], index) => (
            <mesh key={index} position={[x, y, z]}>
              <sphereGeometry args={[0.055, 18, 16]} />
              <meshStandardMaterial color="#bb8065" roughness={0.68} />
            </mesh>
          ),
        )}

        {[-0.105, 0.105].map((x) => (
          <group key={x} position={[x, 0.105, 0.245]}>
            <mesh>
              <sphereGeometry args={[0.057, 20, 16]} />
              <meshStandardMaterial color="#f1eee9" roughness={0.34} />
            </mesh>
            <mesh position={[0, -0.004, 0.04]}>
              <sphereGeometry args={[0.027, 16, 14]} />
              <meshStandardMaterial color="#49352f" roughness={0.4} />
            </mesh>
            <mesh position={[0, -0.003, 0.061]}>
              <sphereGeometry args={[0.012, 12, 10]} />
              <meshBasicMaterial color="#111522" />
            </mesh>
            <mesh position={[0, 0.081, 0]}>
              <capsuleGeometry args={[0.016, 0.075, 3, 8]} />
              <primitive object={hairMaterial} attach="material" />
            </mesh>
          </group>
        ))}

        <mesh position={[0, 0.008, 0.27]}>
          <sphereGeometry args={[0.039, 16, 12]} />
          <meshStandardMaterial color="#bd8063" roughness={0.62} />
        </mesh>
        <mesh position={[0, -0.068, 0.248]} rotation={[0.24, 0, 0]}>
          <torusGeometry args={[0.052, 0.007, 8, 18, Math.PI]} />
          <meshStandardMaterial color="#834d43" roughness={0.6} />
        </mesh>

        <group position={[0, 0.105, 0.255]}>
          <mesh position={[-0.105, 0, 0]}>
            <torusGeometry args={[0.078, 0.009, 8, 32]} />
            <meshStandardMaterial color="#93c5d3" metalness={0.72} roughness={0.28} />
          </mesh>
          <mesh position={[0.105, 0, 0]}>
            <torusGeometry args={[0.078, 0.009, 8, 32]} />
            <meshStandardMaterial color="#93c5d3" metalness={0.72} roughness={0.28} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.065, 0.012, 0.012]} />
            <meshStandardMaterial color="#93c5d3" metalness={0.72} roughness={0.28} />
          </mesh>
        </group>
      </group>

      <mesh position={[-0.06, 0.13, 0]}>
        <capsuleGeometry args={[0.34, 0.67, 8, 24]} />
        <primitive object={jacketMaterial} attach="material" />
      </mesh>
      <mesh position={[-0.06, 0.43, 0.016]}>
        <capsuleGeometry args={[0.285, 0.2, 6, 20]} />
        <primitive object={shirtMaterial} attach="material" />
      </mesh>

      <mesh position={[-0.13, 0.28, 0.302]} rotation={[0, 0, -0.14]}>
        <coneGeometry args={[0.088, 0.28, 3]} />
        <meshStandardMaterial color="#dce8ed" roughness={0.55} />
      </mesh>
      <mesh position={[0.015, 0.28, 0.302]} rotation={[0, 0, 0.14]}>
        <coneGeometry args={[0.088, 0.28, 3]} />
        <meshStandardMaterial color="#dce8ed" roughness={0.55} />
      </mesh>
      <mesh position={[-0.06, 0.26, 0.345]}>
        <coneGeometry args={[0.045, 0.23, 4]} />
        <meshStandardMaterial color="#24bfd0" metalness={0.18} roughness={0.34} />
      </mesh>

      <group position={[-0.34, 0.34, 0.02]} rotation={[0, 0, 0.14]}>
        <mesh position={[0, -0.22, 0]}>
          <capsuleGeometry args={[0.092, 0.34, 6, 14]} />
          <primitive object={jacketMaterial} attach="material" />
        </mesh>
        <mesh position={[0, -0.52, 0.02]}>
          <capsuleGeometry args={[0.066, 0.35, 5, 12]} />
          <primitive object={skinMaterial} attach="material" />
        </mesh>
        <mesh position={[0, -0.72, 0.03]}>
          <capsuleGeometry args={[0.076, 0.16, 5, 12]} />
          <primitive object={skinMaterial} attach="material" />
        </mesh>
        <mesh position={[0, -0.72, 0.068]}>
          <boxGeometry args={[0.21, 0.19, 0.065]} />
          <meshStandardMaterial color="#c98f72" roughness={0.62} />
        </mesh>
      </group>

      <group
        ref={raisedArm}
        position={[0.22, 0.3, 0.02]}
        rotation={[0, 0, -0.34]}
      >
        <mesh position={[0.035, 0.16, 0]}>
          <capsuleGeometry args={[0.105, 0.31, 6, 14]} />
          <primitive object={jacketMaterial} attach="material" />
        </mesh>
        <mesh position={[0.13, 0.43, 0.01]} rotation={[0, 0, 0.2]}>
          <capsuleGeometry args={[0.076, 0.27, 6, 14]} />
          <primitive object={skinMaterial} attach="material" />
        </mesh>
        <mesh position={[0.17, 0.61, 0.04]}>
          <capsuleGeometry args={[0.073, 0.13, 6, 14]} />
          <meshStandardMaterial color="#c98f72" roughness={0.62} />
        </mesh>
        <mesh position={[0.17, 0.68, 0.075]}>
          <boxGeometry args={[0.31, 0.24, 0.08]} />
          <meshStandardMaterial color="#c98f72" roughness={0.62} />
        </mesh>
        {fingerIndices.map((index) => (
          <Finger
            key={index}
            index={index}
            raisedCount={raisedCount}
            reducedMotion={reducedMotion}
          />
        ))}
      </group>

      <group position={[-0.23, -0.42, 0]}>
        <mesh position={[0, -0.27, 0]}>
          <capsuleGeometry args={[0.14, 0.53, 6, 14]} />
          <meshStandardMaterial color="#182238" roughness={0.58} metalness={0.08} />
        </mesh>
        <mesh position={[0, -0.59, 0.08]}>
          <capsuleGeometry args={[0.145, 0.22, 6, 12]} />
          <meshStandardMaterial color="#101725" roughness={0.5} metalness={0.14} />
        </mesh>
      </group>
      <group position={[0.12, -0.42, 0]}>
        <mesh position={[0, -0.27, 0]}>
          <capsuleGeometry args={[0.14, 0.53, 6, 14]} />
          <meshStandardMaterial color="#182238" roughness={0.58} metalness={0.08} />
        </mesh>
        <mesh position={[0, -0.59, 0.08]}>
          <capsuleGeometry args={[0.145, 0.22, 6, 12]} />
          <meshStandardMaterial color="#101725" roughness={0.5} metalness={0.14} />
        </mesh>
      </group>
    </group>
  );
}

function CharacterFallback() {
  return (
    <svg
      viewBox="0 0 260 360"
      className="absolute inset-0 m-auto h-full max-h-[330px] w-full max-w-[250px]"
      role="img"
      aria-label="Illustration of a developer raising a hand"
    >
      <defs>
        <linearGradient id="avatar-jacket" x1="90" y1="160" x2="170" y2="340">
          <stop stopColor="#244366" />
          <stop offset="1" stopColor="#101a2b" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="337" rx="82" ry="12" fill="#22d3ee" opacity=".13" />
      <path d="M69 202 Q130 156 190 202 L218 330 H43Z" fill="url(#avatar-jacket)" />
      <path d="M94 90 Q91 35 136 33 Q181 37 171 105 L162 151 Q137 183 106 151Z" fill="#c98f72" />
      <path d="M92 97 Q78 32 133 20 Q184 27 174 91 Q152 61 116 77Z" fill="#171923" />
      <circle cx="116" cy="104" r="5" fill="#172033" />
      <circle cx="150" cy="104" r="5" fill="#172033" />
      <path d="M127 117 Q134 123 141 117" stroke="#834d43" strokeWidth="3" fill="none" />
      <path d="M101 99h28m5 0h27m-32 0h6" stroke="#93c5d3" strokeWidth="4" fill="none" />
      <path d="M105 178 131 218 153 178" fill="#dce8ed" />
      <path d="m131 196-8 25 9 26 9-26Z" fill="#24bfd0" />
      <path d="M73 222 Q52 188 45 148 L55 91" fill="none" stroke="#c98f72" strokeWidth="18" strokeLinecap="round" />
      <path d="M182 217 Q199 182 191 149 L202 107" fill="none" stroke="#c98f72" strokeWidth="18" strokeLinecap="round" />
      <path d="M191 111 188 73m9 36 1-47m9 51 5-48m8 53 9-41m-37 83 33-2" stroke="#c98f72" strokeWidth="10" strokeLinecap="round" />
      <path d="M88 326h37m20 0h37" stroke="#22d3ee" strokeWidth="16" strokeLinecap="round" />
    </svg>
  );
}

class AvatarErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? <CharacterFallback /> : this.props.children;
  }
}

export default function ProjectShowcaseCharacter({
  raisedCount,
  reducedMotion,
}) {
  return (
    <AvatarErrorBoundary>
      <Canvas
        dpr={[1, 1.35]}
        camera={{ position: [0, 0, 5], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        className="!absolute inset-0"
        fallback={<CharacterFallback />}
      >
        <ambientLight intensity={0.8} />
        <directionalLight
          position={[3, 5, 4]}
          intensity={2.1}
          color="#f2e9de"
        />
        <pointLight
          position={[-2, 1, 2]}
          intensity={1.8}
          color="#22d3ee"
        />
        <pointLight
          position={[2, -1, 2]}
          intensity={1.1}
          color="#818cf8"
        />
        <Suspense fallback={null}>
          <Environment preset="city" />
          <Float
            speed={reducedMotion ? 0 : 1.2}
            rotationIntensity={reducedMotion ? 0 : 0.035}
            floatIntensity={reducedMotion ? 0 : 0.13}
          >
            <DeveloperAvatar
              raisedCount={raisedCount}
              reducedMotion={reducedMotion}
            />
          </Float>
          <ContactShadows
            position={[0, -1.5, 0]}
            opacity={0.3}
            scale={4}
            blur={2.8}
            far={3}
            color="#020617"
          />
        </Suspense>
      </Canvas>
    </AvatarErrorBoundary>
  );
}
