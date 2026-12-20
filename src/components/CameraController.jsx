import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';

/**
 * Cinematic camera positions per story chapter.
 * Automatically widens slightly on portrait mobile screens so nothing important
 * gets cropped off the sides.
 */
const CAMERA_PRESETS = {
  entrance: { pos: [0, 3.1, 11.4], target: [0, 1.8, 0] },
  firstSight: { pos: [2.2, 2.35, 11.8], target: [-0.8, 1.45, -5.8] },
  growingFeelings: { pos: [5.4, 2.9, 8.6], target: [0, 1.35, -1.5] },
  firstMessage: { pos: [0.3, 1.9, 4.3], target: [0, 1.5, 0] },
  confession: { pos: [-2.1, 2.1, 5.2], target: [0, 1.45, 0] },
  waitingMonth: { pos: [0, 3.4, 8.8], target: [0, 1.6, 0] },
  finallyUs: { pos: [0.6, 1.9, 5.6], target: [0, 1.3, 0] },
  memories: { pos: [0, 2.7, 9.2], target: [0, 1.75, 0] },
  birthday: { pos: [0.4, 2.6, 6.8], target: [0, 1.25, 0] },
  proposalTransition: { pos: [2.4, 3.1, 10.6], target: [0, 1.8, -1.5] },
  proposal: { pos: [0, 2.35, 7.6], target: [0, 1.65, -1.8] },
  finalCelebration: { pos: [0, 3.0, 9.4], target: [0, 1.8, -1.2] },
};

export function CameraController({ sceneId, customTarget = null, reducedMotion = false }) {
  const { camera, size } = useThree();
  const lookAtRef = useRef({ x: 0, y: 1.8, z: 0 });
  const tweenRef = useRef(null);

  useEffect(() => {
    const preset = customTarget || CAMERA_PRESETS[sceneId] || CAMERA_PRESETS.entrance;
    const isPortrait = size.height > size.width;
    const portraitZBoost = isPortrait ? 2.4 : 0;
    const portraitFov = isPortrait ? 58 : 48;

    camera.fov = portraitFov;
    camera.updateProjectionMatrix();

    if (tweenRef.current) tweenRef.current.kill();

    if (reducedMotion) {
      camera.position.set(preset.pos[0], preset.pos[1], preset.pos[2] + portraitZBoost);
      lookAtRef.current.x = preset.target[0];
      lookAtRef.current.y = preset.target[1];
      lookAtRef.current.z = preset.target[2];
      return;
    }

    const tl = gsap.timeline();
    tl.to(
      camera.position,
      {
        x: preset.pos[0],
        y: preset.pos[1],
        z: preset.pos[2] + portraitZBoost,
        duration: 2.1,
        ease: 'power2.inOut',
      },
      0
    );
    tl.to(
      lookAtRef.current,
      {
        x: preset.target[0],
        y: preset.target[1],
        z: preset.target[2],
        duration: 2.1,
        ease: 'power2.inOut',
      },
      0
    );
    tweenRef.current = tl;

    return () => {
      tl.kill();
    };
  }, [sceneId, customTarget, camera, size.width, size.height, reducedMotion]);

  useFrame(({ clock }) => {
    if (!reducedMotion) {
      const t = clock.getElapsedTime();
      // Subtle cinematic breathing sway
      const driftX = Math.sin(t * 0.35) * 0.06;
      const driftY = Math.cos(t * 0.28) * 0.04;
      camera.lookAt(
        lookAtRef.current.x + driftX,
        lookAtRef.current.y + driftY,
        lookAtRef.current.z
      );
    } else {
      camera.lookAt(lookAtRef.current.x, lookAtRef.current.y, lookAtRef.current.z);
    }
  });

  return null;
}
