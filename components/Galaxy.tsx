"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function ShootingStars() {
  const ref = useRef<THREE.Points>(null!);
  const COUNT = 12;

  const { positions, velocities, lives } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 3);
    const lives = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = Math.random() * 30 + 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
      velocities[i * 3] = -(0.3 + Math.random() * 0.3);
      velocities[i * 3 + 1] = -(0.15 + Math.random() * 0.15);
      velocities[i * 3 + 2] = 0;
      lives[i] = Math.random();
    }
    return { positions, velocities, lives };
  }, []);

  useFrame(() => {
    if (!ref.current) return;
    const geo = ref.current.geometry as THREE.BufferGeometry;
    const pos = geo.attributes.position.array as Float32Array;
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] += velocities[i * 3];
      pos[i * 3 + 1] += velocities[i * 3 + 1];
      lives[i] -= 0.005;
      if (lives[i] <= 0 || pos[i * 3 + 1] < -20) {
        pos[i * 3] = (Math.random() - 0.5) * 60;
        pos[i * 3 + 1] = Math.random() * 25 + 10;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
        lives[i] = 1;
      }
    }
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={COUNT}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.5}
        color="#ffffff"
        transparent
        opacity={0.95}
        sizeAttenuation
      />
    </points>
  );
}

function GoldDust({ intense }: { intense: boolean }) {
  const ref = useRef<THREE.Points>(null!);
  const COUNT = 600;

  const positions = useMemo(() => {
    const arr = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const r = 4 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * (intense ? 0.05 : 0.02);
    ref.current.rotation.x += delta * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={COUNT}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#ffd56b"
        transparent
        opacity={intense ? 1 : 0.7}
        sizeAttenuation
      />
    </points>
  );
}

function CameraSpin() {
  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.05;
    state.camera.position.x = Math.cos(t) * 0.4;
    state.camera.position.y = Math.sin(t * 0.7) * 0.3;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Galaxy({ intense }: { intense: boolean }) {
  return (
    <div className="fixed inset-0 z-[1]">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }} gl={{ antialias: true }}>
        <CameraSpin />
        <Stars
          radius={80}
          depth={40}
          count={intense ? 6000 : 4000}
          factor={4}
          saturation={0.8}
          fade
          speed={intense ? 1.5 : 0.8}
        />
        <GoldDust intense={intense} />
        <ShootingStars />
      </Canvas>
    </div>
  );
}
