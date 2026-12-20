import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { StylizedCharacter } from '../components/StylizedCharacter';
import { FloatingPetals } from '../components/ParticleEffects';
import { getPhoneScreenTexture } from '../utils/proceduralTextures';

/**
 * Chapter 2 — Growing Feelings
 * Warm sunset garden bench with drifting amber petals representing
 * two to three quiet months of growing feelings.
 */
export function GrowingFeelingsScene() {
  return (
    <group>
      {/* Stone lantern beside bench */}
      <group position={[-2.2, 0, -1.2]}>
        <mesh position={[0, 0.55, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.22, 1.1, 8]} />
          <meshStandardMaterial color="#6e6a60" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.25, 0]}>
          <boxGeometry args={[0.32, 0.34, 0.32]} />
          <meshStandardMaterial color="#ffcf80" emissive="#ffa94d" emissiveIntensity={1.5} />
        </mesh>
        <pointLight position={[0, 1.25, 0]} color="#ffb366" intensity={2.6} distance={7} />
      </group>

      {/* Wooden garden bench */}
      <group position={[0, 0, -1.5]} rotation={[0, 0.15, 0]}>
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 0.09, 0.62]} />
          <meshStandardMaterial color="#6e472b" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.82, -0.25]} rotation={[0.12, 0, 0]} castShadow>
          <boxGeometry args={[2.2, 0.48, 0.07]} />
          <meshStandardMaterial color="#6e472b" roughness={0.82} />
        </mesh>
        {[-0.88, 0.88].map((x) => (
          <mesh key={x} position={[x, 0.22, 0]} castShadow>
            <boxGeometry args={[0.12, 0.44, 0.52]} />
            <meshStandardMaterial color="#272624" roughness={0.5} metalness={0.5} />
          </mesh>
        ))}
      </group>

      {/* Silhouette of her yellow-orange memory drifting in the sunset light */}
      <StylizedCharacter
        variant="her"
        position={[1.7, 0, -2.1]}
        rotation={[0, -0.55, 0]}
        dressColor="#f59e0b"
        dressAccent="#fb923c"
      />

      <FloatingPetals count={48} color="#ffb980" spread={14} />
    </group>
  );
}

/**
 * Chapter 3 — The First Message
 * Floating interactive 3D smartphone displaying a warm glowing notification.
 * Clicking/tapping it opens the editable conversation overlay.
 */
export function FirstMessageScene({ onInteractPhone }) {
  const phoneRef = useRef();
  const screenTex = useMemo(() => getPhoneScreenTexture(true), []);

  useFrame(({ clock }) => {
    if (!phoneRef.current) return;
    const t = clock.getElapsedTime();
    phoneRef.current.position.y = 1.65 + Math.sin(t * 1.4) * 0.09;
    phoneRef.current.rotation.y = Math.sin(t * 0.65) * 0.16;
  });

  return (
    <group>
      {/* Stone garden pedestal */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.58, 0.9, 16]} />
        <meshStandardMaterial color="#7b7466" roughness={0.86} />
      </mesh>
      <mesh position={[0, 0.92, 0]} receiveShadow>
        <cylinderGeometry args={[0.48, 0.46, 0.08, 16]} />
        <meshStandardMaterial color="#968c79" roughness={0.82} />
      </mesh>

      {/* Interactive 3D Smartphone */}
      <group
        ref={phoneRef}
        position={[0, 1.65, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onInteractPhone?.();
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Metallic chassis */}
        <mesh castShadow>
          <boxGeometry args={[0.78, 1.54, 0.08]} />
          <meshStandardMaterial color="#252c29" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Gold chamfer rim */}
        <mesh position={[0, 0, -0.005]}>
          <boxGeometry args={[0.81, 1.57, 0.06]} />
          <meshStandardMaterial color="#e0be78" metalness={0.75} roughness={0.3} />
        </mesh>
        {/* Glowing screen */}
        <mesh position={[0, 0, 0.044]}>
          <planeGeometry args={[0.7, 1.44]} />
          <meshStandardMaterial
            map={screenTex}
            emissive="#f5d89a"
            emissiveMap={screenTex}
            emissiveIntensity={0.65}
            roughness={0.2}
          />
        </mesh>
        {/* Soft aura light */}
        <pointLight position={[0, 0.1, 0.65]} color="#ffdb99" intensity={2.1} distance={5} />
      </group>
    </group>
  );
}

/**
 * Chapter 4 — The Confession
 * Glowing parchment card floating gently between two warm lanterns.
 */
export function ConfessionScene({ onOpenConfession }) {
  const cardRef = useRef();

  useFrame(({ clock }) => {
    if (!cardRef.current) return;
    const t = clock.getElapsedTime();
    cardRef.current.position.y = 1.62 + Math.sin(t * 1.2) * 0.08;
    cardRef.current.rotation.y = Math.sin(t * 0.5) * 0.12;
  });

  return (
    <group>
      {/* Floating glowing confession card */}
      <group
        ref={cardRef}
        position={[0, 1.62, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onOpenConfession?.();
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        <mesh castShadow>
          <boxGeometry args={[1.55, 1.05, 0.05]} />
          <meshStandardMaterial color="#f6ecd4" roughness={0.55} emissive="#ffdfa0" emissiveIntensity={0.22} />
        </mesh>
        {/* Wax seal */}
        <mesh position={[0, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.14, 0.15, 0.03, 18]} />
          <meshStandardMaterial color="#b84a55" roughness={0.42} />
        </mesh>
        {/* Gold border frame */}
        <mesh position={[0, 0, -0.01]}>
          <boxGeometry args={[1.62, 1.12, 0.03]} />
          <meshStandardMaterial color="#e0b868" metalness={0.7} roughness={0.3} />
        </mesh>
        <pointLight position={[0, 0.1, 0.7]} color="#ffd591" intensity={2.3} distance={6} />
      </group>

      {/* Flanking garden lanterns */}
      {[-2.2, 2.2].map((x) => (
        <group key={x} position={[x, 0, -0.8]}>
          <mesh position={[0, 0.8, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.1, 1.6, 8]} />
            <meshStandardMaterial color="#3c3026" roughness={0.85} />
          </mesh>
          <mesh position={[0, 1.72, 0]}>
            <sphereGeometry args={[0.18, 12, 12]} />
            <meshStandardMaterial color="#ffe4a3" emissive="#ffb95c" emissiveIntensity={1.5} />
          </mesh>
        </group>
      ))}

      <FloatingPetals count={34} color="#f5cfa6" spread={12} />
    </group>
  );
}

/**
 * Chapter 5 — One Month of Waiting
 * 30 glowing date stones arranged in a hopeful ascending spiral arc,
 * representing warmth, conversation, and gentle anticipation.
 */
export function WaitingMonthScene() {
  const groupRef = useRef();
  const stones = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 30; i++) {
      const progress = i / 29;
      const angle = progress * Math.PI * 1.65 - Math.PI * 0.82;
      const radius = 3.2 - progress * 0.9;
      const x = Math.sin(angle) * radius;
      const z = -Math.cos(angle) * radius + 0.6;
      const y = 0.45 + progress * 2.15;
      arr.push({ x, y, z, progress, index: i + 1 });
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.22) * 0.14;
  });

  return (
    <group ref={groupRef}>
      {stones.map((s) => (
        <group key={s.index} position={[s.x, s.y, s.z]}>
          <mesh castShadow>
            <boxGeometry args={[0.38, 0.38, 0.08]} />
            <meshStandardMaterial
              color={s.index === 30 ? '#ffefc2' : '#f2d08b'}
              emissive={s.index === 30 ? '#ffbe55' : '#e8a84a'}
              emissiveIntensity={0.35 + s.progress * 1.1}
              roughness={0.32}
              metalness={0.25}
            />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 2.5, 0]} color="#ffd585" intensity={3.0} distance={10} />
      <FloatingPetals count={36} color="#ffdfa8" spread={12} />
    </group>
  );
}

/**
 * Chapter 6 — Finally Together
 * Two stylised realistic 3D characters standing together beneath a warm
 * floral garden arch.
 */
export function FinallyUsScene() {
  return (
    <group>
      {/* Floral arch framing both characters */}
      <group position={[0, 0, -0.5]}>
        <mesh position={[-1.7, 1.75, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.18, 3.5, 10]} />
          <meshStandardMaterial color="#584637" roughness={0.85} />
        </mesh>
        <mesh position={[1.7, 1.75, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.18, 3.5, 10]} />
          <meshStandardMaterial color="#584637" roughness={0.85} />
        </mesh>
        <mesh position={[0, 3.3, 0]} castShadow>
          <torusGeometry args={[1.7, 0.14, 12, 30, Math.PI]} />
          <meshStandardMaterial color="#4e3d2f" roughness={0.85} />
        </mesh>
        {/* Warm blossoms along the arch */}
        {[-1.4, -0.8, -0.2, 0.4, 1.0, 1.45].map((x, idx) => (
          <mesh key={idx} position={[x, 3.35 + Math.cos(x * 0.92) * 1.6, 0.15]}>
            <sphereGeometry args={[0.18, 10, 10]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#f7c6a3' : '#ffe399'}
              emissive="#ffcf7a"
              emissiveIntensity={0.28}
              roughness={0.55}
            />
          </mesh>
        ))}
      </group>

      {/* Both characters together */}
      <StylizedCharacter
        variant="him"
        position={[-0.48, 0, 0.1]}
        rotation={[0, 0.28, 0]}
        coatColor="#1f3f36"
      />
      <StylizedCharacter
        variant="her"
        position={[0.48, 0, 0.15]}
        rotation={[0, -0.28, 0]}
        dressColor="#f59e0b"
        dressAccent="#fb923c"
      />

      <pointLight position={[0, 2.8, 1.8]} color="#ffe2a3" intensity={2.4} distance={8} />
      <FloatingPetals count={44} color="#f7d2b5" spread={14} />
    </group>
  );
}
