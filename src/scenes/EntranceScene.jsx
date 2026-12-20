import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { FloatingPetals } from '../components/ParticleEffects';

/**
 * Chapter 0 — Entrance: An enchanted forest stone & timber archway
 * illuminated by warm golden lanterns inviting her into the world.
 */
export function EntranceScene() {
  const lanternLeft = useRef();
  const lanternRight = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (lanternLeft.current) lanternLeft.current.rotation.z = Math.sin(t * 1.4) * 0.08;
    if (lanternRight.current) lanternRight.current.rotation.z = Math.cos(t * 1.2) * 0.08;
  });

  return (
    <group>
      {/* Stone & wood enchanted arch */}
      <group position={[0, 0, 1.4]}>
        {/* Left pillar */}
        <mesh position={[-2.2, 2.0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.26, 0.36, 4.0, 12]} />
          <meshStandardMaterial color="#58493a" roughness={0.85} />
        </mesh>
        {/* Right pillar */}
        <mesh position={[2.2, 2.0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.26, 0.36, 4.0, 12]} />
          <meshStandardMaterial color="#58493a" roughness={0.85} />
        </mesh>
        {/* Top curved arch */}
        <mesh position={[0, 3.85, 0]} castShadow>
          <torusGeometry args={[2.2, 0.24, 12, 32, Math.PI]} />
          <meshStandardMaterial color="#4e3d2f" roughness={0.85} />
        </mesh>

        {/* Foliage garlands draped over the arch */}
        {[-1.8, -1.1, -0.3, 0.5, 1.2, 1.85].map((x, idx) => (
          <mesh
            key={idx}
            position={[x, 4.05 + Math.cos(x * 0.72) * 1.95 - 0.1, 0.12]}
            castShadow
          >
            <dodecahedronGeometry args={[0.38, 0]} />
            <meshStandardMaterial color={idx % 2 === 0 ? '#276447' : '#337a56'} roughness={0.78} />
          </mesh>
        ))}

        {/* Delicate glowing arch blossoms */}
        {[-1.5, -0.6, 0.2, 1.0, 1.6].map((x, idx) => (
          <mesh
            key={`b-${idx}`}
            position={[x, 4.0 + Math.cos(x * 0.74) * 1.9, 0.34]}
          >
            <sphereGeometry args={[0.1, 10, 10]} />
            <meshStandardMaterial
              color="#ffe5a3"
              emissive="#ffcf70"
              emissiveIntensity={1.2}
              roughness={0.3}
            />
          </mesh>
        ))}

        {/* Hanging glowing lanterns */}
        <group ref={lanternLeft} position={[-1.78, 3.15, 0.1]}>
          <mesh position={[0, -0.22, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.44, 6]} />
            <meshStandardMaterial color="#2a2118" />
          </mesh>
          <mesh position={[0, -0.52, 0]}>
            <boxGeometry args={[0.24, 0.32, 0.24]} />
            <meshStandardMaterial
              color="#ffd98a"
              emissive="#ffb84d"
              emissiveIntensity={1.6}
              roughness={0.2}
            />
          </mesh>
          <pointLight position={[0, -0.52, 0]} color="#ffc96e" intensity={2.2} distance={6} />
        </group>

        <group ref={lanternRight} position={[1.78, 3.15, 0.1]}>
          <mesh position={[0, -0.22, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.44, 6]} />
            <meshStandardMaterial color="#2a2118" />
          </mesh>
          <mesh position={[0, -0.52, 0]}>
            <boxGeometry args={[0.24, 0.32, 0.24]} />
            <meshStandardMaterial
              color="#ffd98a"
              emissive="#ffb84d"
              emissiveIntensity={1.6}
              roughness={0.2}
            />
          </mesh>
          <pointLight position={[0, -0.52, 0]} color="#ffc96e" intensity={2.2} distance={6} />
        </group>
      </group>

      {/* Low stepping stones & soft focal glow */}
      <mesh position={[0, 0.05, -2.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.4, 2.2, 32]} />
        <meshStandardMaterial color="#f5d89a" emissive="#f5c975" emissiveIntensity={0.22} transparent opacity={0.35} />
      </mesh>

      <FloatingPetals count={36} color="#f8dfb2" spread={14} />
    </group>
  );
}
