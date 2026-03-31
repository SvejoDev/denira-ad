import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { theme } from "../theme";

/**
 * Animated headline label that slides in at the top of a scene
 * to contextualize what feature is being shown.
 */
export const SceneLabel: React.FC<{
  text: string;
  subtitle?: string;
  enterFrame?: number;
  exitFrame?: number;
  fontSans: string;
  position?: "top" | "bottom";
}> = ({
  text,
  subtitle,
  enterFrame = 5,
  exitFrame,
  fontSans,
  position = "top",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Enter animation
  const enterProgress = spring({
    fps,
    frame: Math.max(0, frame - enterFrame),
    config: { damping: 14, mass: 0.5 },
  });

  // Exit animation (optional)
  let exitOpacity = 1;
  if (exitFrame !== undefined) {
    exitOpacity = interpolate(frame, [exitFrame, exitFrame + 12], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  const opacity =
    interpolate(enterProgress, [0, 0.5], [0, 1], {
      extrapolateRight: "clamp",
    }) * exitOpacity;

  const translateY = interpolate(enterProgress, [0, 1], [20, 0]);

  return (
    <div
      style={{
        position: "absolute",
        [position === "top" ? "top" : "bottom"]: 48,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        zIndex: 10,
        opacity,
        transform: `translateY(${position === "top" ? translateY : -translateY}px)`,
        pointerEvents: "none",
      }}
    >
      {/* Pill background */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          padding: "10px 28px",
          borderRadius: 999,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(12px)",
          boxShadow: theme.shadow.lg,
          border: `1px solid ${theme.colors.border}`,
        }}
      >
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: theme.colors.foreground,
            fontFamily: fontSans,
            letterSpacing: -0.3,
          }}
        >
          {text}
        </span>
        {subtitle && (
          <span
            style={{
              fontSize: 13,
              fontWeight: 400,
              color: theme.colors.mutedForeground,
              fontFamily: fontSans,
            }}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};
