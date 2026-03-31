import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ArrowRight } from "lucide-react";
import { BrandBackground } from "../components/BrandBackground";
import { DeniraLogoFull } from "../components/DeniraLogo";
import { theme } from "../theme";

export const Scene7_CTA: React.FC<{ fontSans: string }> = ({ fontSans }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoProgress = spring({
    fps,
    frame: Math.max(0, frame - 6),
    config: { damping: 12, mass: 0.6, stiffness: 90 },
  });
  const textProgress = spring({
    fps,
    frame: Math.max(0, frame - 16),
    config: { damping: 14, mass: 0.65 },
  });
  const fadeOut = interpolate(frame, [72, 90], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BrandBackground variant="gradient" fadeInDuration={10} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 20% 30%, rgba(15,255,161,0.1) 0%, transparent 24%), radial-gradient(circle at 78% 66%, rgba(96,165,250,0.12) 0%, transparent 26%)",
        }}
      />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          opacity: fadeOut,
          fontFamily: fontSans,
        }}
      >
        <div
          style={{
            opacity: interpolate(logoProgress, [0, 0.4], [0, 1], {
              extrapolateRight: "clamp",
            }),
            transform: `scale(${interpolate(logoProgress, [0, 1], [0.7, 1])})`,
            marginBottom: 24,
          }}
        >
          <DeniraLogoFull height={88} />
        </div>

        <div
          style={{
            opacity: interpolate(textProgress, [0, 0.4], [0, 1], {
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(textProgress, [0, 1], [16, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              fontSize: 28,
              fontWeight: 650,
              color: theme.colors.foreground,
              letterSpacing: -0.8,
            }}
          >
            Bokningsplattformen för upplevelseföretag.
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              height: 52,
              padding: "0 20px",
              borderRadius: 18,
              backgroundColor: theme.colors.primary,
              color: theme.colors.primaryForeground,
              fontSize: 15,
              fontWeight: 760,
              boxShadow: "0 18px 36px rgba(15,255,161,0.24)",
            }}
          >
            denira.io
            <ArrowRight size={16} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
