import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Check, ImagePlus, Palette, UploadCloud, Wand2 } from "lucide-react";
import { AnimatedCursor } from "../components/AnimatedCursor";
import { BrandBackground } from "../components/BrandBackground";
import { DeniraLogoFull, DeniraLogoIcon } from "../components/DeniraLogo";
import { SceneLabel } from "../components/SceneLabel";
import { theme } from "../theme";

export const Scene5_Branding: React.FC<{ fontSans: string }> = ({ fontSans }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panelProgress = spring({
    fps,
    frame,
    config: { damping: 16, mass: 0.75 },
  });
  const previewProgress = spring({
    fps,
    frame: Math.max(0, frame - 8),
    config: { damping: 16, mass: 0.75 },
  });
  const uploaded = frame >= 58;
  const colorSet = frame >= 92;
  const clickUpload = interpolate(frame, [52, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clickColor = interpolate(frame, [86, 94], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [158, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BrandBackground variant="gradient" fadeInDuration={10} />
      <SceneLabel
        text="Branding"
        subtitle="Ladda upp logotyp och gör widgeten till er egen"
        fontSans={fontSans}
        enterFrame={4}
        exitFrame={150}
      />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 26,
          fontFamily: fontSans,
          opacity: fadeOut,
        }}
      >
        <div style={{ display: "flex", gap: 22 }}>
          <div
            style={{
              width: 620,
              borderRadius: 28,
              backgroundColor: theme.colors.card,
              border: `1px solid ${theme.colors.border}`,
              boxShadow: theme.shadow.xl,
              padding: 24,
              opacity: interpolate(panelProgress, [0, 0.35], [0, 1], {
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(panelProgress, [0, 1], [26, 0])}px)`,
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 760, color: theme.colors.foreground, marginBottom: 6 }}>
              Widgetinställningar
            </div>
            <div style={{ fontSize: 13, color: theme.colors.mutedForeground, marginBottom: 18 }}>
              Uppdatera logotyp, färger och knappstil utan utvecklingstid
            </div>

            <div
              style={{
                minHeight: 188,
                borderRadius: 22,
                border: `1.5px dashed ${uploaded ? theme.colors.primary : theme.colors.border}`,
                backgroundColor: uploaded ? "#f0fdf9" : theme.colors.muted,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: 12,
                marginBottom: 18,
              }}
            >
              {uploaded ? (
                <>
                  <div
                    style={{
                      width: 88,
                      height: 88,
                      borderRadius: 24,
                      backgroundColor: "#113227",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 20px 40px rgba(15,255,161,0.14)",
                    }}
                  >
                    <DeniraLogoIcon size={48} />
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: theme.colors.foreground }}>
                    archipelago-retreats-logo.svg
                  </div>
                  <div style={{ fontSize: 12, color: theme.colors.mutedForeground }}>
                    Logotyp uppladdad och synkad till widgeten
                  </div>
                </>
              ) : (
                <>
                  <UploadCloud size={34} color={theme.colors.mutedForeground} />
                  <div style={{ fontSize: 16, fontWeight: 700, color: theme.colors.foreground }}>
                    Dra in logotyp eller klicka för att ladda upp
                  </div>
                  <div style={{ fontSize: 12, color: theme.colors.mutedForeground }}>
                    SVG eller PNG med transparent bakgrund
                  </div>
                </>
              )}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                marginBottom: 16,
              }}
            >
              <SettingCard
                icon={<Palette size={16} color={colorSet ? theme.colors.primary : theme.colors.mutedForeground} />}
                label="Knappfärg"
                value={colorSet ? "#0fffa1" : "#113227"}
                active={colorSet}
              />
              <SettingCard
                icon={<ImagePlus size={16} color={theme.colors.mutedForeground} />}
                label="Knapptext"
                value="Boka upplevelse"
              />
              <SettingCard
                icon={<Wand2 size={16} color={theme.colors.mutedForeground} />}
                label="Storlek"
                value="Large"
              />
              <SettingCard
                icon={<Check size={16} color={theme.colors.success} />}
                label="Flytande knapp"
                value="Aktiverad"
                active
              />
            </div>

            <div
              style={{
                height: 52,
                borderRadius: 16,
                backgroundColor: theme.colors.foreground,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                fontSize: 14,
                fontWeight: 760,
              }}
            >
              Spara widgetinställningar
            </div>
          </div>

          <div
            style={{
              width: 620,
              borderRadius: 28,
              background:
                "linear-gradient(160deg, rgba(17,50,39,0.98) 0%, rgba(23,77,57,0.98) 46%, rgba(250,252,250,0.98) 46.2%, rgba(250,252,250,0.98) 100%)",
              boxShadow: "0 30px 70px rgba(7, 23, 18, 0.22)",
              padding: 24,
              opacity: interpolate(previewProgress, [0, 0.35], [0, 1], {
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(previewProgress, [0, 1], [26, 0])}px)`,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                color: "#f8fff9",
                marginBottom: 42,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 14,
                    backgroundColor: "rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {uploaded ? <DeniraLogoIcon size={24} /> : <UploadCloud size={22} />}
                </div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>Archipelago Retreats</div>
                  <div style={{ fontSize: 12, color: "rgba(248,255,249,0.66)" }}>
                    Hemsidan uppdateras direkt
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 18, fontSize: 12, color: "rgba(248,255,249,0.76)" }}>
                <div>Upplevelser</div>
                <div>Presentkort</div>
                <div>Kontakt</div>
              </div>
            </div>

            <div style={{ width: 320, color: "#f8fff9" }}>
              <div style={{ fontSize: 46, lineHeight: 1.05, letterSpacing: -2, fontWeight: 760 }}>
                Ert varumärke.
                <br />
                Er widget.
              </div>
              <div style={{ fontSize: 15, lineHeight: 1.6, color: "rgba(248,255,249,0.72)", marginTop: 18 }}>
                Samma logotyp, samma färgkänsla och samma ton från hemsidan till
                bokningen.
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                right: 34,
                top: 94,
                width: 246,
                padding: 16,
                borderRadius: 22,
                backgroundColor: "rgba(255,255,255,0.8)",
                backdropFilter: "blur(14px)",
                border: `1px solid ${theme.colors.border}`,
                boxShadow: theme.shadow.lg,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: theme.colors.foreground }}>
                  Floating widget
                </div>
                <DeniraLogoFull height={18} />
              </div>
              <div style={{ fontSize: 12, color: theme.colors.mutedForeground, lineHeight: 1.5, marginBottom: 12 }}>
                Samma knapp visas på hemsidan och i delningslänkar.
              </div>
              <div
                style={{
                  height: 46,
                  borderRadius: 14,
                  backgroundColor: colorSet ? theme.colors.primary : "#113227",
                  color: colorSet ? theme.colors.primaryForeground : "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  fontWeight: 760,
                  boxShadow: colorSet ? "0 16px 30px rgba(15,255,161,0.24)" : undefined,
                }}
              >
                Boka upplevelse
              </div>
            </div>
          </div>
        </div>

        <AnimatedCursor
          x={460}
          y={411}
          click={clickUpload}
          opacity={frame >= 44 && frame < 76 ? 1 : 0}
        />
        <AnimatedCursor
          x={337}
          y={620}
          click={clickColor}
          opacity={frame >= 78 && frame < 116 ? 1 : 0}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const SettingCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  active?: boolean;
}> = ({ icon, label, value, active = false }) => (
  <div
    style={{
      padding: 14,
      borderRadius: 16,
      border: `1px solid ${active ? theme.colors.primary : theme.colors.border}`,
      backgroundColor: active ? "#f0fdf9" : theme.colors.card,
      display: "flex",
      alignItems: "center",
      gap: 12,
    }}
  >
    <div
      style={{
        width: 34,
        height: 34,
        borderRadius: 12,
        backgroundColor: active ? "rgba(15,255,161,0.16)" : theme.colors.muted,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {icon}
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <span style={{ fontSize: 11, color: theme.colors.mutedForeground }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 700, color: theme.colors.foreground }}>{value}</span>
    </div>
  </div>
);
