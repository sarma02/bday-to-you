import React, { useMemo } from 'react';
import { StylizedCharacter } from '../components/StylizedCharacter';
import { FloatingPetals } from '../components/ParticleEffects';

/**
 * Chapter 1 — The First Sight:
 * A believable fictional college campus courtyard with academic buildings,
 * arched colonnades, benches, pathways, trees, and background students.
 * She stands in the distance wearing the memorable yellow-orange dress,
 * catching the warm golden afternoon light.
 */
export function CollegeFirstSightScene() {
  const windowPositions = useMemo(() => {
    const arr = [];
    for (let floor = 0; floor < 2; floor++) {
      for (let col = -3; col <= 3; col++) {
        if (col === 0 && floor === 0) continue; // Main entrance arch
        arr.push([col * 1.45, 1.85 + floor * 2.1, -11.3]);
      }
    }
    return arr;
  }, []);

  return (
    <group>
      {/* Main Fictional Academic Building */}
      <group position={[0, 0, -13.5]}>
        <mesh position={[0, 2.7, 0]} castShadow receiveShadow>
          <boxGeometry args={[13.2, 5.4, 4.2]} />
          <meshStandardMaterial color="#c9b497" roughness={0.85} />
        </mesh>
        {/* Terracotta sloped roof */}
        <mesh position={[0, 6.0, 0]} castShadow>
          <boxGeometry args={[13.9, 1.2, 4.8]} />
          <meshStandardMaterial color="#7d4a3a" roughness={0.82} />
        </mesh>
        {/* Decorative cornice */}
        <mesh position={[0, 5.38, 0]}>
          <boxGeometry args={[13.6, 0.25, 4.5]} />
          <meshStandardMaterial color="#efe3cf" roughness={0.75} />
        </mesh>
        {/* Clocktower / academic bell turret */}
        <mesh position={[0, 7.6, -0.2]} castShadow>
          <boxGeometry args={[2.3, 2.4, 2.3]} />
          <meshStandardMaterial color="#d4c1a5" roughness={0.82} />
        </mesh>
        <mesh position={[0, 9.3, -0.2]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[1.95, 1.6, 4]} />
          <meshStandardMaterial color="#6e3f32" roughness={0.8} />
        </mesh>
        {/* Clock face */}
        <mesh position={[0, 7.75, 0.97]}>
          <circleGeometry args={[0.48, 24]} />
          <meshStandardMaterial color="#fff8e8" emissive="#ffe5a3" emissiveIntensity={0.25} />
        </mesh>
        {/* Grand entrance columns */}
        {[-1.2, 1.2].map((x) => (
          <mesh key={x} position={[x, 1.5, 2.2]} castShadow>
            <cylinderGeometry args={[0.18, 0.22, 3.0, 14]} />
            <meshStandardMaterial color="#efe5d5" roughness={0.72} />
          </mesh>
        ))}
        {/* Dark arched doorway */}
        <mesh position={[0, 1.35, 2.12]}>
          <boxGeometry args={[1.6, 2.7, 0.12]} />
          <meshStandardMaterial color="#3c2d23" roughness={0.9} />
        </mesh>
      </group>

      {/* Sunlit academic windows */}
      {windowPositions.map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]}>
          <boxGeometry args={[0.78, 1.15, 0.08]} />
          <meshStandardMaterial
            color="#354b58"
            emissive="#ffd68a"
            emissiveIntensity={0.18}
            roughness={0.25}
            metalness={0.4}
          />
        </mesh>
      ))}

      {/* Side Academic Wing (Right) */}
      <group position={[11.2, 0, -5.2]} rotation={[0, -Math.PI / 2.2, 0]}>
        <mesh position={[0, 2.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[8.5, 4.4, 3.4]} />
          <meshStandardMaterial color="#bda98e" roughness={0.85} />
        </mesh>
        <mesh position={[0, 4.8, 0]}>
          <boxGeometry args={[9.0, 0.9, 3.8]} />
          <meshStandardMaterial color="#734538" roughness={0.82} />
        </mesh>
      </group>

      {/* Courtyard stone plaza circle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -5.6]} receiveShadow>
        <circleGeometry args={[4.4, 36]} />
        <meshStandardMaterial color="#9c9382" roughness={0.9} />
      </mesh>

      {/* Campus wooden benches */}
      {[
        { pos: [-3.9, 0, -1.8], rot: [0, 0.85, 0] },
        { pos: [3.9, 0, -2.5], rot: [0, -0.75, 0] },
      ].map((b, i) => (
        <group key={i} position={b.pos} rotation={b.rot}>
          <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.8, 0.08, 0.56]} />
            <meshStandardMaterial color="#6e4b32" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.78, -0.22]} rotation={[0.14, 0, 0]} castShadow>
            <boxGeometry args={[1.8, 0.42, 0.06]} />
            <meshStandardMaterial color="#6e4b32" roughness={0.82} />
          </mesh>
          {[-0.72, 0.72].map((lx) => (
            <mesh key={lx} position={[lx, 0.22, 0]} castShadow>
              <boxGeometry args={[0.1, 0.44, 0.48]} />
              <meshStandardMaterial color="#2a2d2f" metalness={0.5} roughness={0.5} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Subtle golden spotlight highlighting the first-sight moment */}
      <pointLight position={[-0.6, 4.2, -4.8]} color="#ffda82" intensity={3.4} distance={10} />

      {/* HER — in the distance wearing the memorable yellow-orange dress */}
      <StylizedCharacter
        variant="her"
        position={[-0.7, 0, -5.8]}
        rotation={[0, 0.25, 0]}
        scale={1.06}
        walking={false}
        dressColor="#f59e0b"
        dressAccent="#fb923c"
      />

      {/* A few understated background student characters for campus realism */}
      <StylizedCharacter
        variant="him"
        position={[4.6, 0, -8.2]}
        rotation={[0, -1.2, 0]}
        scale={0.92}
        coatColor="#3b4d5e"
      />
      <StylizedCharacter
        variant="her"
        position={[-5.4, 0, -8.8]}
        rotation={[0, 1.1, 0]}
        scale={0.9}
        dressColor="#587a6b"
        dressAccent="#6c9180"
      />

      <FloatingPetals count={24} color="#fde4a8" spread={18} />
    </group>
  );
}
