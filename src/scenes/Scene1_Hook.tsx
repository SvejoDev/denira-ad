import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { theme } from "../theme";
import { BrandBackground } from "../components/BrandBackground";
import { DeniraLogoIcon } from "../components/DeniraLogo";

export const Scene1_Hook: React.FC<{
  fontSans: string;
  fontSerif: string;
}> = ({ fontSans, fontSerif }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo: scale in from frames 5-25
  const logoProgress = spring({
    fps,
    frame: Math.max(0, frame - 5),
    config: { damping: 12, mass: 0.5, stiffness: 80 },
  });
  const logoScale = interpolate(logoProgress, [0, 1], [0.4, 1]);
  const logoOpacity = interpolate(logoProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Tagline line 1: "Bokningssystem för" — fade in + slide up from frame 20
  const line1Progress = spring({
    fps,
    frame: Math.max(0, frame - 20),
    config: { damping: 14, mass: 0.6 },
  });
  const line1Opacity = interpolate(line1Progress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });
  const line1Y = interpolate(line1Progress, [0, 1], [25, 0]);

  // Tagline line 2: "upplevelseföretag" — slide up from frame 30
  const line2Progress = spring({
    fps,
    frame: Math.max(0, frame - 30),
    config: { damping: 12, mass: 0.5 },
  });
  const line2Opacity = interpolate(line2Progress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });
  const line2Y = interpolate(line2Progress, [0, 1], [30, 0]);

  // Accent line extending from center — frame 40+
  const lineWidth = interpolate(frame, [40, 65], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out everything — frames 72-90
  const fadeOut = interpolate(frame, [72, 88], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BrandBackground variant="green" fadeInDuration={15} />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: fadeOut,
        }}
      >
        {/* Logo icon */}
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
            marginBottom: 28,
          }}
        >
          <DeniraLogoIcon size={100} />
        </div>

        {/* Tagline */}
        <div
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 400,
              color: theme.colors.mutedForeground,
              fontFamily: fontSans,
              opacity: line1Opacity,
              transform: `translateY(${line1Y}px)`,
              letterSpacing: -0.3,
            }}
          >
            Bokningssystem för
          </div>
          <div
            style={{
              fontSize: 44,
              fontWeight: 700,
              color: theme.colors.foreground,
              fontFamily: fontSans,
              opacity: line2Opacity,
              transform: `translateY(${line2Y}px)`,
              letterSpacing: -1,
            }}
          >
            upplevelseföretag
          </div>
        </div>

        {/* Accent line */}
        <div
          style={{
            width: lineWidth,
            height: 3,
            backgroundColor: theme.colors.primary,
            borderRadius: 2,
            marginTop: 20,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
