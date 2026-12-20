import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { StylizedCharacter } from '../components/StylizedCharacter';
import { ConfettiBurst, FloatingPetals } from '../components/ParticleEffects';

/**
 * Procedural 3D Glowing Heart Shape used in the moonlit proposal scene.
 */
function GlowingHeart({ position = [0, 2.0, -2.1], visible = true, intensity = 1 }) {
  const ref = useRef();

  const geometry = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.45);
    s.bezierCurveTo(0.45, -0.12, 0.75, 0.25, 0.42, 0.58);
    s.bezierCurveTo(0.18, 0.82, 0, 0.56, 0, 0.42);
    s.bezierCurveTo(0, 0.56, -0.18, 0.82, -0.42, 0.58);
    s.bezierCurveTo(-0.75, 0.25, -0.45, -0.12, 0, -0.45);
    return new THREE.ExtrudeGeometry(s, {
      depth: 0.16,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.06,
      bevelThickness: 0.06,
    });
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = Math.sin(t * 0.7) * 0.45;
    ref.current.position.y = position[1] + Math.sin(t * 1.6) * 0.08;
    const pulse = 1 + Math.sin(t * 2.2) * 0.05;
    ref.current.scale.setScalar(0.68 * pulse);
  });

  if (!visible) return null;

  return (
    <group ref={ref} position={position}>
      <mesh geometry={geometry} position={[0, 0, -0.08]}>
        <meshStandardMaterial
          color="#ff99a8"
          emissive="#ff5c77"
          emissiveIntensity={1.1 * intensity}
          roughness={0.22}
          metalness={0.25}
          transparent
          opacity={THREE.MathUtils.clamp(intensity, 0, 0.95)}
        />
      </mesh>
      <pointLight color="#ff8599" intensity={2.4 * intensity} distance={6.5} />
    </group>
  );
}

/**
 * Floating festive balloons for the birthday garden.
 */
function BirthdayBalloons({ opacity = 1 }) {
  const groupRef = useRef();
  const balloons = useMemo(
    () => [
      { pos: [-2.6, 2.7, -0.8], color: '#f5d89a' },
      { pos: [-2.1, 3.15, -1.2], color: '#f4a28c' },
      { pos: [2.5, 2.8, -0.7], color: '#c8a8e9' },
      { pos: [2.1, 3.25, -1.3], color: '#f5c0d2' },
      { pos: [-3.2, 2.4, 0.4], color: '#fbbf24' },
      { pos: [3.1, 2.55, 0.3], color: '#e8a290' },
    ],
    []
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, i) => {
      child.position.y = balloons[i].pos[1] + Math.sin(t * 1.1 + i) * 0.14 + (1 - opacity) * 2.2;
    });
  });

  if (opacity <= 0.02) return null;

  return (
    <group ref={groupRef}>
      {balloons.map((b, i) => (
        <group key={i} position={b.pos}>
          <mesh>
            <sphereGeometry args={[0.32, 16, 16]} />
            <meshStandardMaterial
              color={b.color}
              roughness={0.32}
              metalness={0.18}
              transparent
              opacity={opacity * 0.92}
            />
          </mesh>
          <mesh position={[0, -0.75, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 1.1, 4]} />
            <meshBasicMaterial color="#e8d8ba" transparent opacity={opacity * 0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Interactive 3D Birthday Cake with flickering candles that can be lit or blown out.
 */
function BirthdayCake3D({ candlesLit, onToggleCandles, opacity = 1 }) {
  const flameRefs = useRef([]);
  const candleOffsets = useMemo(
    () => [
      [0, 0],
      [-0.22, 0.12],
      [0.22, 0.12],
      [-0.14, -0.18],
      [0.14, -0.18],
    ],
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    flameRefs.current.forEach((f, i) => {
      if (!f) return;
      const flicker = 0.88 + Math.sin(t * 11 + i * 2.3) * 0.14;
      f.scale.set(1, flicker, 1);
    });
  });

  if (opacity <= 0.03) return null;

  return (
    <group
      position={[0, 0, 0.45]}
      onClick={(e) => {
        e.stopPropagation();
        onToggleCandles?.();
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Elegant pedestal table */}
      <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.85, 0.95, 0.88, 24]} />
        <meshStandardMaterial color="#f2e7d0" roughness={0.68} transparent opacity={opacity} />
      </mesh>
      <mesh position={[0, 0.9, 0]} receiveShadow>
        <cylinderGeometry args={[0.98, 0.96, 0.08, 24]} />
        <meshStandardMaterial color="#e6c786" metalness={0.55} roughness={0.32} transparent opacity={opacity} />
      </mesh>

      {/* Bottom cake tier */}
      <mesh position={[0, 1.16, 0]} castShadow>
        <cylinderGeometry args={[0.62, 0.64, 0.44, 28]} />
        <meshStandardMaterial color="#f7e3d4" roughness={0.62} transparent opacity={opacity} />
      </mesh>
      {/* Middle cake tier */}
      <mesh position={[0, 1.54, 0]} castShadow>
        <cylinderGeometry args={[0.44, 0.46, 0.34, 24]} />
        <meshStandardMaterial color="#f2c4cf" roughness={0.58} transparent opacity={opacity} />
      </mesh>
      {/* Top frosting rim */}
      <mesh position={[0, 1.72, 0]}>
        <cylinderGeometry args={[0.45, 0.45, 0.05, 24]} />
        <meshStandardMaterial color="#fff8ee" roughness={0.45} transparent opacity={opacity} />
      </mesh>

      {/* Candles */}
      {candleOffsets.map(([cx, cz], i) => (
        <group key={i} position={[cx, 1.88, cz]}>
          <mesh>
            <cylinderGeometry args={[0.028, 0.028, 0.28, 10]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#f5d89a' : '#f5b8c6'} roughness={0.45} transparent opacity={opacity} />
          </mesh>
          {candlesLit && (
            <mesh
              ref={(el) => {
                flameRefs.current[i] = el;
              }}
              position={[0, 0.18, 0]}
            >
              <coneGeometry args={[0.032, 0.11, 8]} />
              <meshBasicMaterial color="#ffe48f" transparent opacity={opacity} />
            </mesh>
          )}
        </group>
      ))}

      {candlesLit && (
        <pointLight position={[0, 2.2, 0]} color="#ffcb75" intensity={3.2 * opacity} distance={6.5} />
      )}
    </group>
  );
}

/**
 * Romantic Moonlit Gazebo — subtly emerges in the background of the SAME
 * garden during the Birthday-to-Proposal Transformation.
 */
function MoonlitGazebo({ visibility = 0 }) {
  const pillars = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2;
      return [Math.cos(a) * 2.35, 1.7, Math.sin(a) * 2.35];
    });
  }, []);

  if (visibility <= 0.02) return null;

  return (
    <group position={[0, 0, -2.6]}>
      {/* Raised circular stone floor */}
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <cylinderGeometry args={[2.75, 2.95, 0.24, 32]} />
        <meshStandardMaterial color="#8f98a6" roughness={0.78} transparent opacity={visibility} />
      </mesh>
      {/* Gazebo pillars */}
      {pillars.map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <cylinderGeometry args={[0.1, 0.13, 3.2, 12]} />
          <meshStandardMaterial color="#e8edf5" roughness={0.62} transparent opacity={visibility} />
        </mesh>
      ))}
      {/* Gazebo ring beam */}
      <mesh position={[0, 3.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.35, 0.14, 12, 32]} />
        <meshStandardMaterial color="#dce4f0" roughness={0.58} transparent opacity={visibility} />
      </mesh>
      {/* Dome roof */}
      <mesh position={[0, 3.3, 0]}>
        <sphereGeometry args={[2.4, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color="#243a4d"
          metalness={0.35}
          roughness={0.48}
          transparent
          opacity={visibility * 0.92}
        />
      </mesh>
      {/* Warm golden interior ring lights */}
      {pillars.map(([x, , z], i) => (
        <mesh key={`light-${i}`} position={[x * 0.94, 3.05, z * 0.94]}>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshBasicMaterial color="#ffe2a3" transparent opacity={visibility} />
        </mesh>
      ))}
      <pointLight position={[0, 2.8, 0]} color="#ffdca0" intensity={3.2 * visibility} distance={9} />

      {/* Subtle rose bushes flanking the gazebo entrance */}
      {[-2.2, 2.2].map((rx, idx) => (
        <group key={`rose-${idx}`} position={[rx, 0.35, 2.2]}>
          <mesh>
            <dodecahedronGeometry args={[0.45, 0]} />
            <meshStandardMaterial color="#1d4430" roughness={0.82} transparent opacity={visibility} />
          </mesh>
          <mesh position={[0.15, 0.25, 0.28]}>
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshStandardMaterial color="#d44d63" emissive="#8f2438" emissiveIntensity={0.4 * visibility} transparent opacity={visibility} />
          </mesh>
          <mesh position={[-0.18, 0.18, 0.3]}>
            <sphereGeometry args={[0.09, 8, 8]} />
            <meshStandardMaterial color="#e87a90" emissive="#9c3248" emissiveIntensity={0.4 * visibility} transparent opacity={visibility} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Overhead golden fairy light string draped across the clearing.
 */
function FairyLightString({ intensity = 1 }) {
  const bulbs = useMemo(() => {
    const arr = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const x = (t - 0.5) * 9.5;
      const y = 3.85 - Math.sin(t * Math.PI) * 0.55;
      arr.push([x, y, -0.6]);
    }
    return arr;
  }, []);

  return (
    <group>
      {bulbs.map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[0.065, 8, 8]} />
          <meshBasicMaterial color="#ffe4a3" transparent opacity={0.35 + intensity * 0.65} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Unified Birthday -> Transformation -> Moonlit Proposal -> Final Celebration garden.
 * Preserves full environmental continuity so the visitor stays inside the SAME world.
 */
export function BirthdayAndProposalGarden({
  sceneId,
  nightMix = 0,
  candlesLit = true,
  onToggleCandles,
  celebrationActive = false,
}) {
  const isBirthday = sceneId === 'birthday';
  const isTransition = sceneId === 'proposalTransition';
  const isProposal = sceneId === 'proposal';
  const isFinal = sceneId === 'finalCelebration';

  const birthdayOpacity = isBirthday ? 1 : isTransition ? Math.max(0, 1 - nightMix * 1.15) : 0;
  const gazeboVisibility = isBirthday ? 0.14 : isTransition ? 0.14 + nightMix * 0.86 : 1;
  const heartIntensity = isProposal ? 1 : isFinal ? 1.25 : isTransition ? Math.max(0, (nightMix - 0.5) * 2) : 0;

  return (
    <group>
      <FairyLightString intensity={isBirthday ? 1 : 0.65} />

      {/* Birthday decorations that gently fade during the transformation */}
      <BirthdayBalloons opacity={birthdayOpacity} />
      <BirthdayCake3D
        candlesLit={candlesLit}
        onToggleCandles={onToggleCandles}
        opacity={birthdayOpacity}
      />

      {/* Romantic gazebo emerging seamlessly inside the same garden */}
      <MoonlitGazebo visibility={gazeboVisibility} />

      {/* Glowing heart centerpiece for proposal & celebration */}
      <GlowingHeart
        position={[0, 2.05, -2.5]}
        visible={heartIntensity > 0.02}
        intensity={heartIntensity}
      />

      {/* Couple standing inside the moonlit gazebo during proposal & finale */}
      {(isProposal || isFinal || (isTransition && nightMix > 0.55)) && (
        <group position={[0, 0.24, -2.35]}>
          <StylizedCharacter
            variant="him"
            position={[-0.45, 0, 0]}
            rotation={[0, 0.35, 0]}
            coatColor="#1b3042"
          />
          <StylizedCharacter
            variant="her"
            position={[0.45, 0, 0.05]}
            rotation={[0, -0.35, 0]}
            dressColor="#f59e0b"
            dressAccent="#fb923c"
          />
        </group>
      )}

      {/* Confetti burst during birthday & final celebration */}
      <ConfettiBurst
        active={celebrationActive}
        origin={[0, 2.9, isFinal ? -1.8 : 0.4]}
        count={90}
      />

      <FloatingPetals
        count={isProposal || isFinal ? 52 : 34}
        color={isProposal || isFinal ? '#f5b8c6' : '#ffe3b0'}
        spread={14}
      />
    </group>
  );
}
