import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CalendarClock,
  Check,
  Globe2,
  Plus,
  Sparkles,
  Tag,
  Users,
} from "lucide-react";
import { AnimatedCursor } from "../components/AnimatedCursor";
import { BrandBackground } from "../components/BrandBackground";
import { SceneLabel } from "../components/SceneLabel";
import { theme } from "../theme";

const reveal = (frame: number, start: number, fullText: string, speed = 2.6) => {
  const length = Math.max(0, Math.floor((frame - start) / speed));
  return fullText.slice(0, Math.min(fullText.length, length));
};

const FormField: React.FC<{
  label: string;
  value: string;
  muted?: boolean;
  tall?: boolean;
}> = ({ label, value, muted = false, tall = false }) => (
  <div
    style={{
      borderRadius: 14,
      border: `1px solid ${theme.colors.border}`,
      backgroundColor: muted ? theme.colors.muted : theme.colors.card,
      padding: "12px 14px",
      minHeight: tall ? 92 : 64,
      display: "flex",
      flexDirection: "column",
      gap: 8,
    }}
  >
    <span style={{ fontSize: 11, color: theme.colors.mutedForeground }}>{label}</span>
    <span
      style={{
        fontSize: 13,
        lineHeight: 1.5,
        color: value ? theme.colors.foreground : theme.colors.mutedForeground,
        whiteSpace: "pre-wrap",
      }}
    >
      {value || " "}
    </span>
  </div>
);

export const Scene4_ExperienceBuilder: React.FC<{ fontSans: string }> = ({
  fontSans,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardProgress = spring({
    fps,
    frame,
    config: { damping: 15, mass: 0.7 },
  });
  const previewProgress = spring({
    fps,
    frame: Math.max(0, frame - 8),
    config: { damping: 15, mass: 0.7 },
  });

  const aiTranslateFrame = 120;
  const publishFrame = 208;
  const showEnglish = frame >= aiTranslateFrame;
  const publishDone = frame >= publishFrame;
  const aiClick = interpolate(frame, [114, 122], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const publishClick = interpolate(frame, [204, 212], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [246, 270], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleSv = reveal(frame, 28, "Kajak & fika i solnedgång", 2.1);
  const descSv = reveal(
    frame,
    44,
    "Guidad kvällstur med kajak, varm dryck och fika vid bryggan.",
    1.6
  );
  const titleEn = showEnglish
    ? reveal(frame, 126, "Sunset kayak & fika tour", 2.1)
    : "";
  const descEn = showEnglish
    ? reveal(
        frame,
        134,
        "Guided evening paddle with warm drinks and Swedish fika by the pier.",
        1.5
      )
    : "";

  return (
    <AbsoluteFill>
      <BrandBackground variant="green" fadeInDuration={10} />
      <SceneLabel
        text="Skapa upplevelser"
        subtitle="Priser, schema och AI-översättning i samma vy"
        fontSans={fontSans}
        enterFrame={4}
        exitFrame={240}
      />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 36,
          opacity: fadeOut,
          fontFamily: fontSans,
        }}
      >
        <div style={{ display: "flex", gap: 24 }}>
          <div
            style={{
              width: 760,
              borderRadius: 28,
              backgroundColor: theme.colors.card,
              border: `1px solid ${theme.colors.border}`,
              boxShadow: theme.shadow.xl,
              padding: 24,
              opacity: interpolate(cardProgress, [0, 0.35], [0, 1], {
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(cardProgress, [0, 1], [28, 0])}px)`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 18,
              }}
            >
              <div>
                <div style={{ fontSize: 24, fontWeight: 760, color: theme.colors.foreground }}>
                  Ny upplevelse
                </div>
                <div style={{ fontSize: 13, color: theme.colors.mutedForeground, marginTop: 4 }}>
                  Bygg en ny aktivitet för widget, admin och rapporter
                </div>
              </div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 14px",
                  borderRadius: 14,
                  backgroundColor: showEnglish ? "#ede9fe" : theme.colors.muted,
                  border: `1px solid ${showEnglish ? "#c4b5fd" : theme.colors.border}`,
                  fontSize: 12,
                  fontWeight: 700,
                  color: showEnglish ? "#6d28d9" : theme.colors.mutedForeground,
                  transform: showEnglish
                    ? `scale(${interpolate(aiClick, [0, 0.5, 1], [1, 0.98, 1])})`
                    : undefined,
                }}
              >
                <Sparkles size={14} />
                Översätt med AI
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <FormField label="Namn (SV)" value={titleSv} />
                <FormField label="Beskrivning (SV)" value={descSv} tall />
                <FormField label="Name (EN)" value={titleEn} muted={!showEnglish} />
                <FormField label="Description (EN)" value={descEn} muted={!showEnglish} tall />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div
                  style={{
                    borderRadius: 14,
                    border: `1px solid ${theme.colors.border}`,
                    padding: 14,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <div style={{ fontSize: 11, color: theme.colors.mutedForeground }}>
                    Prismodell
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {[
                      { label: "Per person", active: true, icon: <Users size={14} /> },
                      { label: "Produkter", active: false, icon: <Tag size={14} /> },
                    ].map((pill) => (
                      <div
                        key={pill.label}
                        style={{
                          padding: "8px 12px",
                          borderRadius: 999,
                          fontSize: 12,
                          fontWeight: 700,
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          backgroundColor: pill.active ? theme.colors.primary : theme.colors.muted,
                          color: pill.active ? theme.colors.primaryForeground : theme.colors.mutedForeground,
                        }}
                      >
                        {pill.icon}
                        {pill.label}
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    borderRadius: 14,
                    border: `1px solid ${theme.colors.border}`,
                    padding: 14,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <div style={{ fontSize: 11, color: theme.colors.mutedForeground }}>
                    Priser och kategorier
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <RowPill label="Vuxen" value="695 kr" color={theme.colors.primary} />
                    <RowPill label="Barn" value="395 kr" color="#60a5fa" />
                  </div>
                </div>

                <div
                  style={{
                    borderRadius: 14,
                    border: `1px solid ${theme.colors.border}`,
                    padding: 14,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <div style={{ fontSize: 11, color: theme.colors.mutedForeground }}>
                    Schema
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {[
                      "Ons 18:30",
                      "Fre 18:30",
                      "Lör 18:30",
                      "90 min",
                      "Max 12 platser",
                    ].map((chip, index) => (
                      <div
                        key={chip}
                        style={{
                          padding: "8px 12px",
                          borderRadius: 999,
                          backgroundColor: index < 3 ? "#ecfeff" : theme.colors.muted,
                          color: index < 3 ? "#0f766e" : theme.colors.mutedForeground,
                          border: `1px solid ${index < 3 ? "#a5f3fc" : theme.colors.border}`,
                          fontSize: 12,
                          fontWeight: 600,
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        {index < 3 ? <CalendarClock size={13} /> : <Check size={13} />}
                        {chip}
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    height: 52,
                    borderRadius: 16,
                    backgroundColor: publishDone ? theme.colors.success : theme.colors.foreground,
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    fontSize: 14,
                    fontWeight: 760,
                    transform: publishDone
                      ? `scale(${interpolate(publishClick, [0, 0.4, 1], [1, 0.97, 1])})`
                      : undefined,
                  }}
                >
                  {publishDone ? (
                    <>
                      <Check size={18} />
                      Publicerad i widgeten
                    </>
                  ) : (
                    <>
                      <Plus size={18} />
                      Spara och publicera
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              width: 420,
              borderRadius: 28,
              backgroundColor: "rgba(17, 50, 39, 0.96)",
              boxShadow: "0 30px 70px rgba(7, 23, 18, 0.22)",
              padding: 20,
              color: "#f7fff9",
              opacity: interpolate(previewProgress, [0, 0.35], [0, 1], {
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(previewProgress, [0, 1], [28, 0])}px)`,
            }}
          >
            <div style={{ fontSize: 12, color: "rgba(247,255,249,0.66)", marginBottom: 10 }}>
              Widgetförhandsvisning
            </div>
            <div
              style={{
                height: 200,
                borderRadius: 22,
                background:
                  "linear-gradient(160deg, rgba(34,197,94,0.24) 0%, rgba(96,165,250,0.24) 52%, rgba(255,255,255,0.08) 100%)",
                marginBottom: 14,
                display: "flex",
                alignItems: "flex-end",
                padding: 18,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  padding: "8px 12px",
                  borderRadius: 999,
                  backgroundColor: "rgba(255,255,255,0.18)",
                  fontSize: 11,
                }}
              >
                Ny kvällstur
              </div>
            </div>

            <div
              style={{
                fontSize: 24,
                fontWeight: 750,
                lineHeight: 1.1,
                letterSpacing: -1,
                marginBottom: 10,
              }}
            >
              {showEnglish ? "Sunset kayak & fika tour" : "Kajak & fika i solnedgång"}
            </div>
            <div
              style={{
                fontSize: 13,
                color: "rgba(247,255,249,0.7)",
                lineHeight: 1.6,
                marginBottom: 14,
              }}
            >
              {showEnglish
                ? "Guided evening paddle with warm drinks and Swedish fika by the pier."
                : "Guidad kvällstur med kajak, varm dryck och fika vid bryggan."}
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
              {["695 kr vuxen", "395 kr barn", "90 min", "Max 12"].map((chip, index) => (
                <div
                  key={chip}
                  style={{
                    padding: "8px 10px",
                    borderRadius: 999,
                    backgroundColor: index < 2 ? "rgba(15,255,161,0.14)" : "rgba(255,255,255,0.08)",
                    fontSize: 11,
                    fontWeight: 700,
                    color: index < 2 ? theme.colors.primary : "rgba(247,255,249,0.7)",
                  }}
                >
                  {chip}
                </div>
              ))}
            </div>

            <div
              style={{
                borderRadius: 16,
                backgroundColor: theme.colors.primary,
                color: theme.colors.primaryForeground,
                fontSize: 14,
                fontWeight: 760,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 50,
              }}
            >
              Boka i widget
            </div>

            <div
              style={{
                marginTop: 16,
                padding: 12,
                borderRadius: 16,
                border: "1px solid rgba(255,255,255,0.1)",
                backgroundColor: "rgba(255,255,255,0.04)",
                display: "flex",
                alignItems: "center",
                gap: 10,
                color: "rgba(247,255,249,0.72)",
                fontSize: 12,
              }}
            >
              <Globe2 size={14} />
              {showEnglish ? "English copy generated automatically" : "Svenska utkastet publiceras direkt"}
            </div>
          </div>
        </div>

        <AnimatedCursor
          x={891}
          y={136}
          click={aiClick}
          opacity={frame >= 104 && frame < 156 ? 1 : 0}
        />
        <AnimatedCursor
          x={872}
          y={790}
          click={publishClick}
          opacity={frame >= 194 ? 1 : 0}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const RowPill: React.FC<{ label: string; value: string; color: string }> = ({
  label,
  value,
  color,
}) => (
  <div
    style={{
      borderRadius: 12,
      border: `1px solid ${theme.colors.border}`,
      backgroundColor: theme.colors.card,
      padding: "10px 12px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    }}
  >
    <span style={{ fontSize: 12, color: theme.colors.foreground }}>{label}</span>
    <span
      style={{
        fontSize: 12,
        fontWeight: 750,
        color,
      }}
    >
      {value}
    </span>
  </div>
);
