import { spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export function useFadeIn(startFrame: number, duration: number = 15) {
  const frame = useCurrentFrame();
  return interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function useFadeOut(startFrame: number, duration: number = 15) {
  const frame = useCurrentFrame();
  return interpolate(frame, [startFrame, startFrame + duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function useSlideUp(
  startFrame: number,
  distance: number = 40,
  damping: number = 12
) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    fps,
    frame: Math.max(0, frame - startFrame),
    config: { damping, mass: 0.6, stiffness: 100 },
  });
  return {
    opacity: interpolate(progress, [0, 0.6], [0, 1], {
      extrapolateRight: "clamp",
    }),
    transform: `translateY(${interpolate(progress, [0, 1], [distance, 0])}px)`,
  };
}

export function useScaleIn(
  startFrame: number,
  initialScale: number = 0.5,
  damping: number = 10
) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    fps,
    frame: Math.max(0, frame - startFrame),
    config: { damping, mass: 0.4, stiffness: 100 },
  });
  return {
    opacity: interpolate(progress, [0, 0.5], [0, 1], {
      extrapolateRight: "clamp",
    }),
    transform: `scale(${interpolate(progress, [0, 1], [initialScale, 1])})`,
  };
}

export function useSpring(
  startFrame: number,
  config: { damping?: number; mass?: number; stiffness?: number } = {}
) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    fps,
    frame: Math.max(0, frame - startFrame),
    config: {
      damping: config.damping ?? 12,
      mass: config.mass ?? 0.5,
      stiffness: config.stiffness ?? 100,
    },
  });
}

export function useStaggerSlideUp(
  index: number,
  baseFrame: number,
  staggerDelay: number = 5,
  distance: number = 30
) {
  return useSlideUp(baseFrame + index * staggerDelay, distance);
}
