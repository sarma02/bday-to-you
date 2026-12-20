import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getStonePathTexture } from '../utils/proceduralTextures';

/**
 * Color palette presets driving the seamless Enchanted Forest progression:
 * Golden afternoon -> Sunset -> Birthday celebration -> Moonlit proposal
 */
export const MOOD_PALETTES = {
  day: {
    sky: '#2f5d47',
    fog: '#3d6950',
    ambientColor: '#ffecc2',
    ambientIntensity: 0.72,
    keyColor: '#ffda88',
    keyIntensity: 2.1,
    keyPos: [14, 18, 10],
    rimColor: '#90d8b2',
    rimIntensity: 0.75,
    groundColor: '#1f442f',
    fireflyIntensity: 0.45,
    fireflyColor: '#ffe89c',
    flowerGlow: 0.05,
  },
  sunset: {
    sky: '#543536',
    fog: '#684038',
    ambientColor: '#ffbfa0',
    ambientIntensity: 0.58,
    keyColor: '#ff965a',
    keyIntensity: 2.25,
    keyPos: [-16, 8, -8],
    rimColor: '#d99a74',
    rimIntensity: 0.85,
    groundColor: '#25392c',
    fireflyIntensity: 0.72,
    fireflyColor: '#ffc87a',
    flowerGlow: 0.14,
  },
  birthday: {
    sky: '#283649',
    fog: '#2d3749',
    ambientColor: '#f5d7c4',
    ambientIntensity: 0.62,
    keyColor: '#ffd491',
    keyIntensity: 1.75,
    keyPos: [10, 14, 10],
    rimColor: '#c7a4e6',
    rimIntensity: 1.0,
    groundColor: '#1b362b',
    fireflyIntensity: 0.9,
    fireflyColor: '#ffdf8e',
    flowerGlow: 0.28,
  },
  night: {
    sky: '#081224',
    fog: '#0d1e2b',
    ambientColor: '#6f90bd',
    ambientIntensity: 0.42,
    keyColor: '#c7dcff',
    keyIntensity: 1.35,
    keyPos: [-12, 16, -12],
    rimColor: '#f5d28c',
    rimIntensity: 0.75,
    groundColor: '#0e2820',
    fireflyIntensity: 1.15,
    fireflyColor: '#ffe49e',
    flowerGlow: 0.55,
  },
};

/**
 * Dynamic lighting & atmospheric fog rig that smoothly interpolates
 * between palettes with zero harsh cuts.
 */
export function MoodLighting({ mood = 'day', nightMix = 0 }) {
  const ambientRef = useRef();
  const keyRef = useRef();
  const rimRef = useRef();
  const fogRef = useRef();
  const bgRef = useRef();

  const targetSky = useMemo(() => new THREE.Color(), []);
  const targetFog = useMemo(() => new THREE.Color(), []);
  const targetAmb = useMemo(() => new THREE.Color(), []);
  const targetKey = useMemo(() => new THREE.Color(), []);
  const targetRim = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    const step = Math.min(1, delta * 1.4);
    const p = MOOD_PALETTES[mood] || MOOD_PALETTES.day;
    const n = MOOD_PALETTES.night;

    // Allow ProposalTransition to smoothly scrub between birthday & night
    const t = mood === 'proposalTransition' ? THREE.MathUtils.clamp(nightMix, 0, 1) : 0;
    const base = mood === 'proposalTransition' ? MOOD_PALETTES.birthday : p;

    targetSky.set(base.sky).lerp(new THREE.Color(n.sky), t);
    targetFog.set(base.fog).lerp(new THREE.Color(n.fog), t);
    targetAmb.set(base.ambientColor).lerp(new THREE.Color(n.ambientColor), t);
    targetKey.set(base.keyColor).lerp(new THREE.Color(n.keyColor), t);
    targetRim.set(base.rimColor).lerp(new THREE.Color(n.rimColor), t);

    if (bgRef.current) bgRef.current.lerp(targetSky, step);
    if (fogRef.current) fogRef.current.color.lerp(targetFog, step);
    if (ambientRef.current) {
      ambientRef.current.color.lerp(targetAmb, step);
      const goalInt = THREE.MathUtils.lerp(base.ambientIntensity, n.ambientIntensity, t);
      ambientRef.current.intensity = THREE.MathUtils.lerp(ambientRef.current.intensity, goalInt, step);
    }
    if (keyRef.current) {
      keyRef.current.color.lerp(targetKey, step);
      const goalInt = THREE.MathUtils.lerp(base.keyIntensity, n.keyIntensity, t);
      keyRef.current.intensity = THREE.MathUtils.lerp(keyRef.current.intensity, goalInt, step);
    }
    if (rimRef.current) {
      rimRef.current.color.lerp(targetRim, step);
      const goalInt = THREE.MathUtils.lerp(base.rimIntensity, n.rimIntensity, t);
      rimRef.current.intensity = THREE.MathUtils.lerp(rimRef.current.intensity, goalInt, step);
    }
  });

  return (
    <>
      <color ref={bgRef} attach="background" args={[MOOD_PALETTES.day.sky]} />
      <fog ref={fogRef} attach="fog" args={[MOOD_PALETTES.day.fog, 14, 46]} />
      <ambientLight ref={ambientRef} intensity={0.72} color="#ffecc2" />
      <directionalLight
        ref={keyRef}
        position={[14, 18, 10]}
        intensity={2.1}
        color="#ffda88"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.0005}
      />
      <directionalLight ref={rimRef} position={[-12, 9, -10]} intensity={0.75} color="#90d8b2" />
      <hemisphereLight args={['#a9d6bf', '#173223', 0.38]} />
    </>
  );
}

/**
 * Instanced Enchanted Forest trees surrounding the clearing.
 */
export function ForestRing({ count = 38, innerRadius = 9.5, outerRadius = 22 }) {
  const trunkRef = useRef();
  const canopyBottomRef = useRef();
  const canopyTopRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const trees = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
      const dist = innerRadius + Math.random() * (outerRadius - innerRadius);
      // Leave a slightly wider clearing along the front-center entrance axis (+Z)
      const z = Math.sin(angle) * dist;
      const x = Math.cos(angle) * dist;
      if (Math.abs(x) < 3.4 && z > 4 && z < 16) continue;
      arr.push({
        x,
        z,
        height: 2.2 + Math.random() * 2.2,
        scale: 0.85 + Math.random() * 0.6,
        hueShift: Math.random() * 0.08,
      });
    }
    return arr;
  }, [count, innerRadius, outerRadius]);

  useEffect(() => {
    if (!trunkRef.current || !canopyBottomRef.current || !canopyTopRef.current) return;
    trees.forEach((tr, i) => {
      dummy.position.set(tr.x, tr.height * 0.5, tr.z);
      dummy.rotation.set(0, tr.x * 0.5, 0);
      dummy.scale.set(tr.scale * 0.28, tr.height, tr.scale * 0.28);
      dummy.updateMatrix();
      trunkRef.current.setMatrixAt(i, dummy.matrix);

      dummy.position.set(tr.x, tr.height + 0.55 * tr.scale, tr.z);
      dummy.scale.set(1.5 * tr.scale, 2.2 * tr.scale, 1.5 * tr.scale);
      dummy.updateMatrix();
      canopyBottomRef.current.setMatrixAt(i, dummy.matrix);

      dummy.position.set(tr.x, tr.height + 1.85 * tr.scale, tr.z);
      dummy.scale.set(1.08 * tr.scale, 1.8 * tr.scale, 1.08 * tr.scale);
      dummy.updateMatrix();
      canopyTopRef.current.setMatrixAt(i, dummy.matrix);
    });
    trunkRef.current.instanceMatrix.needsUpdate = true;
    canopyBottomRef.current.instanceMatrix.needsUpdate = true;
    canopyTopRef.current.instanceMatrix.needsUpdate = true;
  }, [trees, dummy]);

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[null, null, trees.length]} castShadow receiveShadow>
        <cylinderGeometry args={[0.6, 0.9, 1, 8]} />
        <meshStandardMaterial color="#4a3728" roughness={0.92} />
      </instancedMesh>
      <instancedMesh ref={canopyBottomRef} args={[null, null, trees.length]} castShadow receiveShadow>
        <coneGeometry args={[1, 1.4, 8]} />
        <meshStandardMaterial color="#1a4734" roughness={0.8} />
      </instancedMesh>
      <instancedMesh ref={canopyTopRef} args={[null, null, trees.length]} castShadow>
        <coneGeometry args={[1, 1.4, 8]} />
        <meshStandardMaterial color="#255d42" roughness={0.78} />
      </instancedMesh>
    </group>
  );
}

/**
 * Instanced flowers & grass tufts across the forest floor.
 * Flowers softly glow as evening turns into the moonlit proposal.
 */
export function GardenFlora({ count = 110, glowIntensity = 0.1 }) {
  const flowerRef = useRef();
  const stemRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const flowers = useMemo(() => {
    const palette = ['#f5d89a', '#f4a28c', '#c8a8e9', '#f5c0d2', '#fbbf24', '#e05a6d'];
    const arr = [];
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 9.5;
      const a = Math.random() * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.abs(x) < 1.35 && z > -2 && z < 10) continue; // Keep stone pathway clear
      arr.push({
        x,
        z,
        h: 0.22 + Math.random() * 0.25,
        s: 0.08 + Math.random() * 0.06,
        color: new THREE.Color(palette[i % palette.length]),
      });
    }
    return arr;
  }, [count]);

  useEffect(() => {
    if (!flowerRef.current || !stemRef.current) return;
    flowers.forEach((f, i) => {
      dummy.position.set(f.x, f.h * 0.5, f.z);
      dummy.scale.set(0.025, f.h, 0.025);
      dummy.rotation.set(0, f.x, 0);
      dummy.updateMatrix();
      stemRef.current.setMatrixAt(i, dummy.matrix);

      dummy.position.set(f.x, f.h + 0.04, f.z);
      dummy.scale.set(f.s, f.s * 0.72, f.s);
      dummy.updateMatrix();
      flowerRef.current.setMatrixAt(i, dummy.matrix);
      flowerRef.current.setColorAt(i, f.color);
    });
    stemRef.current.instanceMatrix.needsUpdate = true;
    flowerRef.current.instanceMatrix.needsUpdate = true;
    if (flowerRef.current.instanceColor) flowerRef.current.instanceColor.needsUpdate = true;
  }, [flowers, dummy]);

  return (
    <group>
      <instancedMesh ref={stemRef} args={[null, null, flowers.length]}>
        <cylinderGeometry args={[0.7, 1, 1, 5]} />
        <meshStandardMaterial color="#2a5a3a" roughness={0.85} />
      </instancedMesh>
      <instancedMesh ref={flowerRef} args={[null, null, flowers.length]}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          roughness={0.5}
          emissive="#ffe2b8"
          emissiveIntensity={glowIntensity}
        />
      </instancedMesh>
    </group>
  );
}

/**
 * Shared Enchanted Forest terrain, curved stone pathway, and optional moon/stars.
 */
export function ForestGround({ groundColor = '#1e422e', showStars = false }) {
  const stoneTex = useMemo(() => getStonePathTexture(), []);

  return (
    <group>
      {/* Main mossy forest floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[36, 48]} />
        <meshStandardMaterial color={groundColor} roughness={0.95} />
      </mesh>

      {/* Stone pathway leading into the clearing */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 4.2]} receiveShadow>
        <planeGeometry args={[2.3, 13.5]} />
        <meshStandardMaterial map={stoneTex} roughness={0.88} />
      </mesh>

      {/* Glowing moon in night / twilight scenes */}
      {showStars && (
        <group position={[-10, 14, -22]}>
          <mesh>
            <sphereGeometry args={[2.1, 24, 24]} />
            <meshBasicMaterial color="#eef5ff" />
          </mesh>
          <mesh>
            <sphereGeometry args={[2.8, 24, 24]} />
            <meshBasicMaterial color="#a6c8ff" transparent opacity={0.18} />
          </mesh>
        </group>
      )}
    </group>
  );
}
