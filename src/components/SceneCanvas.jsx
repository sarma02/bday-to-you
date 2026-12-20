import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import {
  MoodLighting,
  MOOD_PALETTES,
  ForestRing,
  GardenFlora,
  ForestGround,
} from './EnchantedForestBase';
import { Fireflies } from './ParticleEffects';
import { CameraController } from './CameraController';
import { EntranceScene } from '../scenes/EntranceScene';
import { CollegeFirstSightScene } from '../scenes/CollegeFirstSightScene';
import {
  GrowingFeelingsScene,
  FirstMessageScene,
  ConfessionScene,
  WaitingMonthScene,
  FinallyUsScene,
} from '../scenes/StoryMomentsScenes';
import { MemoryGardenScene } from '../scenes/MemoryGardenScene';
import { BirthdayAndProposalGarden } from '../scenes/BirthdayAndProposalGarden';

/**
 * Main 3D Scene Canvas managing shared Enchanted Forest continuity
 * and rendering only the active story scene for optimal mobile performance.
 */
export function SceneCanvas({
  chapter,
  memories,
  nightMix,
  candlesLit,
  celebrationActive,
  reducedMotion,
  cameraOverride,
  onInteractPhone,
  onOpenConfession,
  onSelectMemory,
  onToggleCandles,
  onCreated,
}) {
  const sceneId = chapter.id;
  const moodKey = sceneId === 'proposalTransition' ? 'proposalTransition' : chapter.mood;
  const palette = MOOD_PALETTES[chapter.mood] || MOOD_PALETTES.day;

  const isGardenConnected =
    sceneId === 'birthday' ||
    sceneId === 'proposalTransition' ||
    sceneId === 'proposal' ||
    sceneId === 'finalCelebration';

  const showStars =
    sceneId === 'proposal' ||
    sceneId === 'finalCelebration' ||
    (sceneId === 'proposalTransition' && nightMix > 0.25);

  const fireflyIntensity =
    sceneId === 'proposalTransition'
      ? 0.85 + nightMix * 0.35
      : palette.fireflyIntensity;

  const flowerGlow =
    sceneId === 'proposalTransition'
      ? 0.28 + nightMix * 0.35
      : palette.flowerGlow;

  return (
    <Canvas
      shadows="soft"
      dpr={[1, 1.75]}
      camera={{ position: [0, 3.1, 11.4], fov: 48, near: 0.1, far: 120 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={onCreated}
      className="h-full w-full"
    >
      <MoodLighting mood={moodKey} nightMix={nightMix} />
      <CameraController
        sceneId={sceneId}
        customTarget={cameraOverride}
        reducedMotion={reducedMotion}
      />

      {showStars && (
        <Stars
          radius={48}
          depth={22}
          count={reducedMotion ? 400 : 1100}
          factor={2.8}
          saturation={0.15}
          fade
          speed={0.35}
        />
      )}

      <Suspense fallback={null}>
        <ForestGround groundColor={palette.groundColor} showStars={showStars} />
        <ForestRing count={34} innerRadius={10} outerRadius={22} />
        <GardenFlora count={96} glowIntensity={flowerGlow} />
        <Fireflies
          count={reducedMotion ? 45 : 105}
          area={24}
          height={7.5}
          intensity={fireflyIntensity}
          color={palette.fireflyColor}
        />

        {sceneId === 'entrance' && <EntranceScene />}
        {sceneId === 'firstSight' && <CollegeFirstSightScene />}
        {sceneId === 'growingFeelings' && <GrowingFeelingsScene />}
        {sceneId === 'firstMessage' && <FirstMessageScene onInteractPhone={onInteractPhone} />}
        {sceneId === 'confession' && <ConfessionScene onOpenConfession={onOpenConfession} />}
        {sceneId === 'waitingMonth' && <WaitingMonthScene />}
        {sceneId === 'finallyUs' && <FinallyUsScene />}
        {sceneId === 'memories' && (
          <MemoryGardenScene memories={memories} onSelectMemory={onSelectMemory} />
        )}
        {isGardenConnected && (
          <BirthdayAndProposalGarden
            sceneId={sceneId}
            nightMix={nightMix}
            candlesLit={candlesLit}
            onToggleCandles={onToggleCandles}
            celebrationActive={celebrationActive}
          />
        )}
      </Suspense>
    </Canvas>
  );
}
