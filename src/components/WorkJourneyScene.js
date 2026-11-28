"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const destinations = [
  { color: "#32c5e8", land: "#126b87", glow: "#43d9ff" },
  { color: "#6ea9b8", land: "#318f88", glow: "#69f5d0" },
  { color: "#a89aff", land: "#514897", glow: "#a78bfa" },
];

function createPlanetTexture({ color, land }, seed) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, "#071421");
  gradient.addColorStop(0.5, color);
  gradient.addColorStop(1, "#09101e");
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);

  let value = seed;
  const random = () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };

  for (let i = 0; i < 230; i += 1) {
    const x = random() * canvas.width;
    const y = random() * canvas.height;
    const radius = 5 + random() * 34;
    context.beginPath();
    context.ellipse(x, y, radius * (0.8 + random()), radius * 0.34, random() * 3, 0, Math.PI * 2);
    context.fillStyle = i % 3 === 0 ? `${land}55` : `${color}35`;
    context.fill();
  }

  for (let i = 0; i < 1500; i += 1) {
    const x = random() * canvas.width;
    const y = random() * canvas.height;
    const radius = random() * 1.15;
    context.fillStyle = `rgba(224,246,255,${0.04 + random() * 0.16})`;
    context.fillRect(x, y, radius + 0.25, radius + 0.25);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function Stars() {
  const positions = useMemo(() => {
    let seed = 35897;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const points = new Float32Array(1200 * 3);
    for (let i = 0; i < points.length; i += 3) {
      points[i] = (random() - 0.5) * 36;
      points[i + 1] = (random() - 0.5) * 20;
      points[i + 2] = -3 - random() * 18;
    }
    return points;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#c4e7ff"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.85}
      />
    </points>
  );
}

function OrbitPath({ positions, radius }) {
  const path = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(positions[0] - 1.6, -0.08, 0.15),
      new THREE.Vector3(positions[0], 0.02, 0.15),
      new THREE.Vector3(positions[1], 0.02, 0.15),
      new THREE.Vector3(positions[2], 0.02, 0.15),
      new THREE.Vector3(positions[2] + 1.6, -0.08, 0.15),
    ]);
    return new THREE.TubeGeometry(curve, 120, 0.018, 8, false);
  }, [positions]);

  useEffect(() => () => path.dispose(), [path]);

  return (
    <group>
      <mesh geometry={path}>
        <meshBasicMaterial color="#58d7ff" transparent opacity={0.8} />
      </mesh>
      <mesh geometry={path} scale={1.035}>
        <meshBasicMaterial color="#ad8cff" transparent opacity={0.18} />
      </mesh>
      {positions.map((x, index) => (
        <mesh key={index} position={[x, 0, 0.18]}>
          <torusGeometry args={[radius * 1.07, 0.009, 6, 80]} />
          <meshBasicMaterial
            color={destinations[index].glow}
            transparent
            opacity={0.38}
          />
        </mesh>
      ))}
    </group>
  );
}

function Planet({ index, x, radius, active, focused, onSelect, reducedMotion }) {
  const group = useRef(null);
  const texture = useMemo(
    () => createPlanetTexture(destinations[index], 17 + index * 1901),
    [index],
  );

  useEffect(() => () => texture?.dispose(), [texture]);

  useFrame((state, delta) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.y += delta * (active ? 0.12 : 0.055);
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.55 + index) * 0.045;
    const targetScale = active ? 1.1 : focused ? 0.9 : 1;
    group.current.scale.setScalar(
      THREE.MathUtils.damp(group.current.scale.x, targetScale, 3, delta),
    );
  });

  return (
    <group
      ref={group}
      position={[x, 0, 0]}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(index);
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <mesh>
        <sphereGeometry args={[radius * 1.16, 48, 48]} />
        <meshBasicMaterial
          color={destinations[index].glow}
          transparent
          opacity={active ? 0.12 : 0.075}
          side={THREE.BackSide}
        />
      </mesh>
      <mesh scale={active ? 1.055 : 1}>
        <sphereGeometry args={[radius, 64, 64]} />
        {texture ? (
          <meshStandardMaterial
            map={texture}
            roughness={0.85}
            metalness={0.12}
            emissive={destinations[index].color}
            emissiveIntensity={0.12}
          />
        ) : (
          <meshStandardMaterial
            color={destinations[index].color}
            roughness={0.8}
            metalness={0.12}
          />
        )}
      </mesh>
      <mesh rotation={[0.25, 0, -0.22]}>
        <torusGeometry args={[radius * 1.32, 0.012, 8, 96]} />
        <meshBasicMaterial
          color={destinations[index].glow}
          transparent
          opacity={active ? 0.8 : 0.46}
        />
      </mesh>
      <pointLight
        color={destinations[index].glow}
        intensity={active ? 2.2 : 1.1}
        distance={active ? 5 : 3.8}
      />
    </group>
  );
}

function Shuttle({ active, positions, radius, reducedMotion }) {
  const ship = useRef(null);
  const progress = useRef(1);
  const previous = useRef(active);
  const start = useRef(new THREE.Vector3(positions[active], 0, 0));
  const end = useRef(new THREE.Vector3(positions[active], 0, 0));

  useEffect(() => {
    if (previous.current === active) return;
    start.current.set(positions[previous.current], 0, 0);
    end.current.set(positions[active], 0, 0);
    previous.current = active;
    progress.current = reducedMotion ? 1 : 0;
    if (reducedMotion && ship.current) {
      ship.current.position.copy(end.current);
    }
  }, [active, positions, reducedMotion]);

  useFrame((_, delta) => {
    if (!ship.current || progress.current >= 1) return;
    progress.current = Math.min(1, progress.current + delta * 0.8);
    const t = progress.current;
    ship.current.position.set(
      THREE.MathUtils.lerp(start.current.x, end.current.x, t),
      Math.sin(t * Math.PI) * 1.05,
      Math.sin(t * Math.PI) * 0.8 + 0.3,
    );
    ship.current.rotation.z = THREE.MathUtils.lerp(
      0,
      (end.current.x - start.current.x) * -0.06,
      Math.sin(t * Math.PI),
    );
  });

  return (
    <group ref={ship} position={[positions[active], 0, 0.3]} scale={radius * 0.42}>
      <mesh rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.22, 0.72, 8]} />
        <meshStandardMaterial
          color="#f3fbff"
          emissive="#55dfff"
          emissiveIntensity={0.7}
          metalness={0.42}
          roughness={0.24}
        />
      </mesh>
      <mesh position={[-0.13, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <boxGeometry args={[0.18, 0.58, 0.045]} />
        <meshStandardMaterial color="#6fdfff" metalness={0.48} roughness={0.3} />
      </mesh>
      <pointLight color="#65dfff" intensity={1.6} distance={2.2} />
    </group>
  );
}

function Galaxy({ active, focused, onSelect, reducedMotion }) {
  const { size, camera } = useThree();
  const isNarrow = size.width < 640;
  const wideFocus = focused && size.width >= 1280;
  const isMedium = !isNarrow && size.width < 1280;
  const spacing = isNarrow ? 2.25 : 4;
  const positions = useMemo(
    () => [-spacing, 0, spacing],
    [spacing],
  );
  const radius = isNarrow
    ? focused ? 0.36 : 0.64
    : isMedium && focused ? 0.58 : 0.88;
  const initialDistance = isNarrow ? 9.7 : 12.3;
  const cameraTarget = useMemo(() => new THREE.Vector3(), []);
  const lookTarget = useMemo(() => new THREE.Vector3(), []);
  const currentDirection = useMemo(() => new THREE.Vector3(), []);
  const desiredDirection = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    const planetX = focused ? positions[active] : 0;
    const horizontalViewRadius =
      13.8 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) *
      (size.width / Math.max(size.height, 1));
    const x = wideFocus
      ? Math.min(2.8, Math.max(0, horizontalViewRadius - 5.2))
      : planetX + (focused && !isNarrow ? 1.35 : 0);
    const distance = wideFocus
      ? 13.8
      : focused
        ? (isNarrow ? 7.8 : isMedium ? 8.5 : 5.15)
        : initialDistance;
    const focusOffset = isNarrow ? 0.9 : wideFocus ? 2.1 : isMedium ? 1.9 : 1.5;
    cameraTarget.set(
      x + (focused && !wideFocus ? 0.28 : 0),
      focused ? focusOffset + 0.9 : 1.7,
      distance,
    );
    lookTarget.set(x, focused ? focusOffset : 0, 0);

    if (reducedMotion) {
      camera.position.copy(cameraTarget);
      camera.lookAt(lookTarget);
      return;
    }

    camera.position.lerp(cameraTarget, 1 - Math.exp(-delta * (focused ? 1.3 : 0.75)));
    camera.getWorldDirection(currentDirection);
    desiredDirection.copy(lookTarget).sub(camera.position).normalize();
    currentDirection.lerp(desiredDirection, 1 - Math.exp(-delta * 1.4));
    camera.lookAt(
      camera.position.x + currentDirection.x,
      camera.position.y + currentDirection.y,
      camera.position.z + currentDirection.z,
    );
  });

  return (
    <>
      <color attach="background" args={["#030713"]} />
      <fog attach="fog" args={["#050b1b", 18, 34]} />
      <ambientLight intensity={0.35} color="#8cb9ff" />
      <hemisphereLight args={["#d3e8ff", "#110a2c", 0.7]} />
      <directionalLight position={[-5, 7, 7]} intensity={1.5} color="#d6eaff" />
      <pointLight position={[0, 4, -3]} intensity={2.2} color="#574eff" distance={22} />
      <Stars />
      <Sparkles
        count={85}
        scale={[18, 9, 10]}
        size={1.8}
        speed={reducedMotion ? 0 : 0.16}
        opacity={0.58}
        color="#82dfff"
      />
      <OrbitPath positions={positions} radius={radius} />
      {positions.map((x, index) => (
        <Planet
          key={index}
          index={index}
          x={x}
          radius={radius}
          active={active === index}
          focused={focused}
          onSelect={onSelect}
          reducedMotion={reducedMotion}
        />
      ))}
      <Shuttle
        active={active}
        positions={positions}
        radius={radius}
        reducedMotion={reducedMotion}
      />
    </>
  );
}

export default function WorkJourneyScene({
  active,
  focused,
  onSelect,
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
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.7, 12.3], fov: 42, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: false, powerPreference: "low-power" }}
      className="!absolute inset-0 [&_canvas]:!h-full [&_canvas]:!w-full"
      fallback={
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,#142452_0%,#080d22_55%,#030713_100%)]" />
      }
      frameloop={visible ? "always" : "never"}
    >
      <Galaxy
        active={active}
        focused={focused}
        onSelect={onSelect}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
