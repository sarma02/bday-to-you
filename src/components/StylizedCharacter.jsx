import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

/**
 * Stylised realistic 3D character with natural proportions, expressive face,
 * detailed clothing, gentle breathing, and optional walking cycle.
 *
 * Variant 'her' wears the memorable yellow-orange dress featured from Chapter 1.
 * Variant 'him' wears a tailored emerald-charcoal jacket with warm neutral trousers.
 */
export function StylizedCharacter({
  variant = 'her',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  walking = false,
  dressColor = '#f59e0b',
  dressAccent = '#fbbf24',
  coatColor = '#214038',
}) {
  const rootRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const headRef = useRef();
  const skirtRef = useRef();

  const isHer = variant === 'her';
  const skinTone = isHer ? '#e8bda0' : '#d9ad8d';
  const hairColor = isHer ? '#2b1c17' : '#1f1917';

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!rootRef.current) return;

    // Gentle natural breathing
    rootRef.current.position.y = position[1] + (walking ? Math.abs(Math.sin(t * 5.2)) * 0.04 : Math.sin(t * 1.8) * 0.012);

    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.7 + (isHer ? 0 : 1.5)) * 0.08;
      headRef.current.rotation.x = Math.sin(t * 1.1) * 0.03;
    }

    if (walking) {
      const swing = Math.sin(t * 5.2) * 0.38;
      if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -swing * 0.75;
      if (rightArmRef.current) rightArmRef.current.rotation.x = swing * 0.75;
      if (skirtRef.current) skirtRef.current.rotation.z = Math.sin(t * 5.2) * 0.04;
    } else {
      if (leftLegRef.current) leftLegRef.current.rotation.x = 0;
      if (rightLegRef.current) rightLegRef.current.rotation.x = 0;
      if (leftArmRef.current) leftArmRef.current.rotation.z = isHer ? 0.14 + Math.sin(t * 1.5) * 0.025 : 0.1;
      if (rightArmRef.current) rightArmRef.current.rotation.z = isHer ? -0.14 - Math.sin(t * 1.5) * 0.025 : -0.1;
      if (skirtRef.current) skirtRef.current.rotation.z = Math.sin(t * 1.1) * 0.02;
    }
  });

  return (
    <group ref={rootRef} position={position} rotation={rotation} scale={scale} castShadow>
      {/* Head & Face */}
      <group ref={headRef} position={[0, 1.56, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.145, 24, 24]} />
          <meshStandardMaterial color={skinTone} roughness={0.62} />
        </mesh>

        {/* Expressive Eyes */}
        <mesh position={[-0.048, 0.015, 0.128]}>
          <sphereGeometry args={[0.017, 12, 12]} />
          <meshStandardMaterial color="#1d1411" roughness={0.25} metalness={0.1} />
        </mesh>
        <mesh position={[0.048, 0.015, 0.128]}>
          <sphereGeometry args={[0.017, 12, 12]} />
          <meshStandardMaterial color="#1d1411" roughness={0.25} metalness={0.1} />
        </mesh>
        {/* Subtle eye catchlights */}
        <mesh position={[-0.043, 0.022, 0.141]}>
          <sphereGeometry args={[0.005, 8, 8]} />
          <meshBasicMaterial color="#fff9eb" />
        </mesh>
        <mesh position={[0.053, 0.022, 0.141]}>
          <sphereGeometry args={[0.005, 8, 8]} />
          <meshBasicMaterial color="#fff9eb" />
        </mesh>

        {/* Hair */}
        {isHer ? (
          <group>
            {/* Crown */}
            <mesh position={[0, 0.055, -0.02]} castShadow>
              <sphereGeometry args={[0.155, 20, 18, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
              <meshStandardMaterial color={hairColor} roughness={0.55} />
            </mesh>
            {/* Flowing back hair */}
            <mesh position={[0, -0.14, -0.085]} castShadow>
              <capsuleGeometry args={[0.125, 0.24, 10, 16]} />
              <meshStandardMaterial color={hairColor} roughness={0.58} />
            </mesh>
            {/* Side framing locks */}
            <mesh position={[-0.125, -0.05, 0.035]} rotation={[0, 0, -0.14]}>
              <capsuleGeometry args={[0.04, 0.14, 6, 10]} />
              <meshStandardMaterial color={hairColor} roughness={0.58} />
            </mesh>
            <mesh position={[0.125, -0.05, 0.035]} rotation={[0, 0, 0.14]}>
              <capsuleGeometry args={[0.04, 0.14, 6, 10]} />
              <meshStandardMaterial color={hairColor} roughness={0.58} />
            </mesh>
            {/* Subtle warm golden hair clip */}
            <mesh position={[0.1, 0.06, 0.1]} rotation={[0, 0.4, -0.2]}>
              <boxGeometry args={[0.05, 0.016, 0.015]} />
              <meshStandardMaterial color="#f5d89a" metalness={0.6} roughness={0.25} />
            </mesh>
          </group>
        ) : (
          <group>
            <mesh position={[0, 0.065, -0.018]} castShadow>
              <sphereGeometry args={[0.152, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
              <meshStandardMaterial color={hairColor} roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.135, 0.045]} rotation={[0.35, 0, 0]}>
              <boxGeometry args={[0.18, 0.06, 0.14]} />
              <meshStandardMaterial color={hairColor} roughness={0.6} />
            </mesh>
          </group>
        )}
      </group>

      {/* Neck */}
      <mesh position={[0, 1.38, 0]} castShadow>
        <cylinderGeometry args={[0.048, 0.056, 0.11, 14]} />
        <meshStandardMaterial color={skinTone} roughness={0.65} />
      </mesh>

      {/* Torso & Clothing */}
      {isHer ? (
        <group>
          {/* Yellow-orange dress bodice */}
          <mesh position={[0, 1.12, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.145, 0.115, 0.44, 20]} />
            <meshStandardMaterial color={dressColor} roughness={0.52} />
          </mesh>
          {/* Warm golden-orange waist sash */}
          <mesh position={[0, 0.91, 0]} castShadow>
            <cylinderGeometry args={[0.122, 0.128, 0.065, 20]} />
            <meshStandardMaterial color="#ea580c" roughness={0.48} />
          </mesh>
          {/* Flowing layered yellow-orange skirt */}
          <group ref={skirtRef} position={[0, 0.89, 0]}>
            <mesh position={[0, -0.34, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.125, 0.42, 0.68, 28]} />
              <meshStandardMaterial color={dressColor} roughness={0.5} />
            </mesh>
            <mesh position={[0, -0.39, 0]} receiveShadow>
              <cylinderGeometry args={[0.14, 0.46, 0.52, 24]} />
              <meshStandardMaterial color={dressAccent} roughness={0.55} transparent opacity={0.45} />
            </mesh>
          </group>
        </group>
      ) : (
        <group>
          {/* Tailored jacket */}
          <mesh position={[0, 1.11, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.185, 0.155, 0.52, 20]} />
            <meshStandardMaterial color={coatColor} roughness={0.65} />
          </mesh>
          {/* Inner cream shirt collar */}
          <mesh position={[0, 1.32, 0.05]}>
            <boxGeometry args={[0.12, 0.12, 0.11]} />
            <meshStandardMaterial color="#efe6d5" roughness={0.7} />
          </mesh>
        </group>
      )}

      {/* Arms */}
      <group ref={leftArmRef} position={[isHer ? -0.18 : -0.225, 1.28, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow>
          <capsuleGeometry args={[0.042, 0.32, 8, 12]} />
          <meshStandardMaterial color={isHer ? dressAccent : coatColor} roughness={0.58} />
        </mesh>
        <mesh position={[0, -0.43, 0]}>
          <sphereGeometry args={[0.038, 10, 10]} />
          <meshStandardMaterial color={skinTone} roughness={0.62} />
        </mesh>
      </group>
      <group ref={rightArmRef} position={[isHer ? 0.18 : 0.225, 1.28, 0]}>
        <mesh position={[0, -0.2, 0]} castShadow>
          <capsuleGeometry args={[0.042, 0.32, 8, 12]} />
          <meshStandardMaterial color={isHer ? dressAccent : coatColor} roughness={0.58} />
        </mesh>
        <mesh position={[0, -0.43, 0]}>
          <sphereGeometry args={[0.038, 10, 10]} />
          <meshStandardMaterial color={skinTone} roughness={0.62} />
        </mesh>
      </group>

      {/* Legs & Shoes */}
      <group ref={leftLegRef} position={[-0.085, isHer ? 0.56 : 0.85, 0]}>
        <mesh position={[0, isHer ? -0.26 : -0.38, 0]} castShadow>
          <capsuleGeometry args={[0.052, isHer ? 0.36 : 0.58, 8, 12]} />
          <meshStandardMaterial color={isHer ? skinTone : '#2b2927'} roughness={0.68} />
        </mesh>
        <mesh position={[0, isHer ? -0.52 : -0.78, 0.04]} castShadow>
          <boxGeometry args={[0.085, 0.06, 0.16]} />
          <meshStandardMaterial color={isHer ? '#d6a46c' : '#1b1714'} roughness={0.45} />
        </mesh>
      </group>
      <group ref={rightLegRef} position={[0.085, isHer ? 0.56 : 0.85, 0]}>
        <mesh position={[0, isHer ? -0.26 : -0.38, 0]} castShadow>
          <capsuleGeometry args={[0.052, isHer ? 0.36 : 0.58, 8, 12]} />
          <meshStandardMaterial color={isHer ? skinTone : '#2b2927'} roughness={0.68} />
        </mesh>
        <mesh position={[0, isHer ? -0.52 : -0.78, 0.04]} castShadow>
          <boxGeometry args={[0.085, 0.06, 0.16]} />
          <meshStandardMaterial color={isHer ? '#d6a46c' : '#1b1714'} roughness={0.45} />
        </mesh>
      </group>
    </group>
  );
}
