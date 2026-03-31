import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { theme } from "../theme";

export const BrandBackground: React.FC<{
  variant?: "light" | "green" | "gradient";
  fadeInDuration?: number;
}> = ({ variant = "light", fadeInDuration = 20 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, fadeInDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const backgrounds: Record<string, string> = {
    light: `radial-gradient(ellipse at 50% 40%, ${theme.colors.card} 0%, ${theme.colors.background} 70%)`,
    green: `radial-gradient(ellipse at 50% 50%, #e6fff5 0%, ${theme.colors.background} 70%)`,
    gradient: `linear-gradient(135deg, ${theme.colors.background} 0%, #e6fff5 50%, ${theme.colors.background} 100%)`,
  };

  return (
    <AbsoluteFill
      style={{
        opacity,
        background: backgrounds[variant],
      }}
    />
  );
};
