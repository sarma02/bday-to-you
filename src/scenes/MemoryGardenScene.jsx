import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMemoryPlaceholderTexture } from '../utils/proceduralTextures';
import { FloatingPetals } from '../components/ParticleEffects';

function MemoryFrame({ memory, position, rotationY, index, onSelect }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);

  const texture = useMemo(() => {
    if (memory.image) {
      const loader = new THREE.TextureLoader();
      const t = loader.load(memory.image);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    }
    return getMemoryPlaceholderTexture(memory);
  }, [memory]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t * 1.15 + index * 0.9) * 0.08;
    const targetScale = hovered ? 1.07 : 1.0;
    ref.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
  });

  return (
    <group
      ref={ref}
      position={position}
      rotation={[0, rotationY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.(memory, position);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Warm wooden & brass ornate frame */}
      <mesh castShadow>
        <boxGeometry args={[1.48, 1.84, 0.08]} />
        <meshStandardMaterial
          color={hovered ? '#e6c27a' : '#b89456'}
          metalness={0.55}
          roughness={0.34}
        />
      </mesh>
      {/* Photo surface */}
      <mesh position={[0, 0, 0.046]}>
        <planeGeometry args={[1.3, 1.65]} />
        <meshStandardMaterial map={texture} roughness={0.4} />
      </mesh>
      {/* Subtle backlight glow */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[1.65, 2.02]} />
        <meshBasicMaterial color="#ffd98a" transparent opacity={hovered ? 0.24 : 0.08} />
      </mesh>
    </group>
  );
}

/**
 * Chapter 7 — Our Memory Garden
 * Interactive semicircle of floating framed photographs.
 */
export function MemoryGardenScene({ memories = [], onSelectMemory }) {
  const frames = useMemo(() => {
    const count = memories.length;
    return memories.map((memory, i) => {
      const ratio = count > 1 ? i / (count - 1) : 0.5;
      const angle = (ratio - 0.5) * Math.PI * 0.78;
      const radius = 5.0;
      const x = Math.sin(angle) * radius;
      const z = -Math.cos(angle) * radius + 1.4;
      const y = 1.75 + (i % 2 === 0 ? 0.14 : -0.1);
      return { memory, pos: [x, y, z], rotY: -angle * 0.9, index: i };
    });
  }, [memories]);

  return (
    <group>
      {frames.map((f) => (
        <MemoryFrame
          key={f.memory.id}
          memory={f.memory}
          position={f.pos}
          rotationY={f.rotY}
          index={f.index}
          onSelect={onSelectMemory}
        />
      ))}
      <FloatingPetals count={36} color="#f8dfb2" spread={15} />
    </group>
  );
}
