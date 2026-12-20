import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getGlowTexture } from '../utils/proceduralTextures';

/**
 * Floating fireflies & golden sunlit dust particles using lightweight Points.
 */
export function Fireflies({ count = 120, area = 28, height = 8, intensity = 1, color = '#ffe394' }) {
  const pointsRef = useRef();
  const glowTex = useMemo(() => getGlowTexture(), []);

  const { positions, phases, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ph = new Float32Array(count);
    const sp = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * area;
      pos[i * 3 + 1] = 0.6 + Math.random() * height;
      pos[i * 3 + 2] = (Math.random() - 0.5) * area;
      ph[i] = Math.random() * Math.PI * 2;
      sp[i] = 0.35 + Math.random() * 0.65;
    }
    return { positions: pos, phases: ph, speeds: sp };
  }, [count, area, height]);

  const basePositions = useMemo(() => new Float32Array(positions), [positions]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    const arr = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const p = phases[i];
      const s = speeds[i];
      arr[i3] = basePositions[i3] + Math.sin(t * s * 0.6 + p) * 0.55;
      arr[i3 + 1] = basePositions[i3 + 1] + Math.sin(t * s + p * 1.3) * 0.4;
      arr[i3 + 2] = basePositions[i3 + 2] + Math.cos(t * s * 0.5 + p * 0.7) * 0.55;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.material.opacity = THREE.MathUtils.clamp(
      (0.55 + Math.sin(t * 1.4) * 0.2) * intensity,
      0,
      0.95
    );
  });

  if (intensity <= 0.01) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        map={glowTex}
        color={color}
        size={0.38}
        sizeAttenuation
        transparent
        opacity={0.75 * intensity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Instanced celebratory confetti burst used during birthday & final celebration.
 */
export function ConfettiBurst({ active = false, origin = [0, 3.2, 0], count = 90 }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colors = useMemo(
    () => [
      new THREE.Color('#f5d89a'),
      new THREE.Color('#f97316'),
      new THREE.Color('#f4a28c'),
      new THREE.Color('#c8a8e9'),
      new THREE.Color('#f5c0d2'),
      new THREE.Color('#7ed6a7'),
    ],
    []
  );

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      vx: (Math.random() - 0.5) * 3.8,
      vy: 1.8 + Math.random() * 3.2,
      vz: (Math.random() - 0.5) * 3.8,
      rx: Math.random() * Math.PI,
      ry: Math.random() * Math.PI,
      rz: Math.random() * Math.PI,
      rsx: (Math.random() - 0.5) * 5,
      rsy: (Math.random() - 0.5) * 5,
      phase: Math.random() * 4,
      color: colors[i % colors.length],
    }));
  }, [count, colors]);

  const timeRef = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current || !active) return;
    timeRef.current = (timeRef.current + delta) % 5.5;
    particles.forEach((p, i) => {
      const t = Math.max(0, timeRef.current - p.phase * 0.15);
      const x = origin[0] + p.vx * t * 0.65 + Math.sin(t * 2 + p.phase) * 0.25;
      const y = origin[1] + p.vy * t - 0.5 * 1.9 * t * t;
      const z = origin[2] + p.vz * t * 0.65 + Math.cos(t * 2 + p.phase) * 0.25;
      dummy.position.set(x, Math.max(-10, y), z);
      dummy.rotation.set(p.rx + t * p.rsx, p.ry + t * p.rsy, p.rz);
      const s = y < -0.2 ? 0.001 : 0.085;
      dummy.scale.set(s * 1.5, s, s * 0.2);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      meshRef.current.setColorAt(i, p.color);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  });

  if (!active) return null;

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial roughness={0.45} metalness={0.2} />
    </instancedMesh>
  );
}

/**
 * Floating drifting petals for romantic & sunlit garden scenes.
 */
export function FloatingPetals({ count = 42, color = '#f6c8a8', spread = 16, visible = true }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const data = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * spread,
        y: Math.random() * 6 + 0.5,
        z: (Math.random() - 0.5) * spread,
        speed: 0.22 + Math.random() * 0.28,
        drift: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI,
      })),
    [count, spread]
  );

  useFrame(({ clock }) => {
    if (!meshRef.current || !visible) return;
    const t = clock.getElapsedTime();
    data.forEach((p, i) => {
      const y = ((p.y - t * p.speed) % 6.5 + 6.5) % 6.5 + 0.15;
      const x = p.x + Math.sin(t * 0.6 + p.drift) * 0.9;
      const z = p.z + Math.cos(t * 0.5 + p.drift) * 0.7;
      dummy.position.set(x, y, z);
      dummy.rotation.set(t * 0.8 + p.rot, t * 0.5 + p.drift, Math.sin(t + p.rot) * 0.6);
      dummy.scale.set(0.09, 0.015, 0.06);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (!visible) return null;

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshStandardMaterial color={color} roughness={0.65} transparent opacity={0.85} />
    </instancedMesh>
  );
}
