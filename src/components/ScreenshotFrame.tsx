import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  Img,
  staticFile,
} from "remotion";
import { theme } from "../theme";

/**
 * Displays a screenshot image with entrance animation, slow zoom/pan,
 * and rounded-corner card framing.
 */
export const ScreenshotFrame: React.FC<{
  src: string;
  enterFrame?: number;
  /** Slow zoom over time (1 = no zoom, 1.05 = subtle zoom in) */
  zoomFrom?: number;
  zoomTo?: number;
  /** Pan offset in pixels [startX, startY, endX, endY] */
  pan?: [number, number, number, number];
  /** Total frames in this scene for zoom/pan interpolation */
  totalFrames: number;
  /** Exit fade start frame */
  exitFrame?: number;
  /** Scale of the screenshot frame relative to viewport */
  scale?: number;
  /** Custom border radius */
  borderRadius?: number;
}> = ({
  src,
  enterFrame = 0,
  zoomFrom = 1,
  zoomTo = 1.06,
  pan,
  totalFrames,
  exitFrame,
  scale = 0.85,
  borderRadius = 16,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance
  const entranceProgress = spring({
    fps,
    frame: Math.max(0, frame - enterFrame),
    config: { damping: 14, mass: 0.7 },
  });
  const entranceOpacity = interpolate(entranceProgress, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });
  const entranceY = interpolate(entranceProgress, [0, 1], [60, 0]);

  // Slow zoom
  const zoom = interpolate(frame, [0, totalFrames], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pan
  let panX = 0;
  let panY = 0;
  if (pan) {
    panX = interpolate(frame, [0, totalFrames], [pan[0], pan[2]], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    panY = interpolate(frame, [0, totalFrames], [pan[1], pan[3]], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  // Exit
  let exitOpacity = 1;
  if (exitFrame !== undefined) {
    exitOpacity = interpolate(frame, [exitFrame, exitFrame + 15], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: entranceOpacity * exitOpacity,
        transform: `translateY(${entranceY}px)`,
      }}
    >
      <div
        style={{
          width: `${scale * 100}%`,
          borderRadius,
          overflow: "hidden",
          boxShadow: theme.shadow.xl,
          border: `1px solid ${theme.colors.border}`,
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            display: "block",
            transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
            transformOrigin: "center center",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
