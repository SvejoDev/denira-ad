import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ArrowUpRight,
  BarChart3,
  ChartColumn,
  CircleDollarSign,
  Users2,
} from "lucide-react";
import { AnimatedCursor } from "../components/AnimatedCursor";
import { BrandBackground } from "../components/BrandBackground";
import { SceneLabel } from "../components/SceneLabel";
import { theme } from "../theme";

const BAR_VALUES = [32, 48, 40, 62, 75, 58, 84];
const DONUT_SEGMENTS = [
  { label: "Kort", value: 52, color: theme.colors.primary },
  { label: "Faktura", value: 28, color: "#60a5fa" },
  { label: "Swish", value: 20, color: "#f59e0b" },
];

export const Scene8_Reports: React.FC<{ fontSans: string }> = ({ fontSans }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panelProgress = spring({
    fps,
    frame,
    config: { damping: 15, mass: 0.75 },
  });
  const filterSelected = frame >= 52;
  const filterClick = interpolate(frame, [46, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [158, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const barGrow = interpolate(frame, [54, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BrandBackground variant="light" fadeInDuration={10} />
      <SceneLabel
        text="Rapporter"
        subtitle="Få koll på bokningar, intäkter och betalningsmix"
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
        <div
          style={{
            width: 1380,
            borderRadius: 30,
            backgroundColor: theme.colors.card,
            border: `1px solid ${theme.colors.border}`,
            boxShadow: theme.shadow.xl,
            padding: 26,
            opacity: interpolate(panelProgress, [0, 0.35], [0, 1], {
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(panelProgress, [0, 1], [28, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 28, fontWeight: 760, color: theme.colors.foreground }}>
                Rapporter
              </div>
              <div style={{ fontSize: 13, color: theme.colors.mutedForeground, marginTop: 4 }}>
                Följ utvecklingen utan att exportera till flera system
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              {["Idag", "7 dagar", "30 dagar"].map((item, index) => {
                const active = filterSelected ? index === 2 : index === 1;
                return (
                  <div
                    key={item}
                    style={{
                      height: 42,
                      padding: "0 16px",
                      borderRadius: 14,
                      border: `1px solid ${active ? theme.colors.primary : theme.colors.border}`,
                      backgroundColor: active ? "#f0fdf9" : theme.colors.card,
                      display: "flex",
                      alignItems: "center",
                      fontSize: 13,
                      fontWeight: 700,
                      color: active ? theme.colors.foreground : theme.colors.mutedForeground,
                      transform:
                        index === 2 && filterSelected
                          ? `scale(${interpolate(filterClick, [0, 0.4, 1], [1, 0.98, 1])})`
                          : undefined,
                    }}
                  >
                    {item}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 16 }}>
            <MetricCard
              icon={<CircleDollarSign size={18} color={theme.colors.primary} />}
              label="Omsättning"
              value="186 400 kr"
              delta="+18%"
            />
            <MetricCard
              icon={<BarChart3 size={18} color="#60a5fa" />}
              label="Bokningar"
              value="248"
              delta="+12%"
            />
            <MetricCard
              icon={<Users2 size={18} color="#f59e0b" />}
              label="Beläggning"
              value="82%"
              delta="+9%"
            />
            <MetricCard
              icon={<ChartColumn size={18} color="#a78bfa" />}
              label="Genomsnittsköp"
              value="751 kr"
              delta="+6%"
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
            <div
              style={{
                borderRadius: 24,
                border: `1px solid ${theme.colors.border}`,
                padding: 20,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 760, color: theme.colors.foreground }}>
                    Bokningar per dag
                  </div>
                  <div style={{ fontSize: 12, color: theme.colors.mutedForeground, marginTop: 4 }}>
                    Jämför senaste veckan och se toppdagarna direkt
                  </div>
                </div>
                <div style={{ fontSize: 12, color: theme.colors.primaryDark, fontWeight: 700 }}>
                  Exportera CSV
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "flex-end", gap: 18, height: 280 }}>
                {BAR_VALUES.map((value, index) => (
                  <div key={index} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                    <div
                      style={{
                        width: "100%",
                        borderRadius: 18,
                        background:
                          index === 6
                            ? "linear-gradient(180deg, #0fffa1 0%, #0ad088 100%)"
                            : "linear-gradient(180deg, rgba(15,255,161,0.32) 0%, rgba(96,165,250,0.75) 100%)",
                        height: `${value * barGrow * 2.2}px`,
                        minHeight: 6,
                        boxShadow:
                          index === 6 && barGrow > 0.8
                            ? "0 16px 36px rgba(15,255,161,0.22)"
                            : undefined,
                      }}
                    />
                    <div style={{ fontSize: 11, color: theme.colors.mutedForeground }}>
                      {["Mån", "Tis", "Ons", "Tor", "Fre", "Lör", "Sön"][index]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div
                style={{
                  borderRadius: 24,
                  border: `1px solid ${theme.colors.border}`,
                  padding: 20,
                }}
              >
                <div style={{ fontSize: 18, fontWeight: 760, color: theme.colors.foreground, marginBottom: 14 }}>
                  Betalningsmix
                </div>
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
                  <DonutChart progress={barGrow} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {DONUT_SEGMENTS.map((segment) => (
                    <div
                      key={segment.label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontSize: 12,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: "50%",
                            backgroundColor: segment.color,
                          }}
                        />
                        <span style={{ color: theme.colors.foreground }}>{segment.label}</span>
                      </div>
                      <span style={{ fontWeight: 760, color: theme.colors.foreground }}>
                        {segment.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  borderRadius: 24,
                  border: `1px solid ${theme.colors.border}`,
                  padding: 20,
                }}
              >
                <div style={{ fontSize: 18, fontWeight: 760, color: theme.colors.foreground, marginBottom: 12 }}>
                  Mest bokade
                </div>
                {[
                  { name: "Kajak & fika", value: "74 bokningar" },
                  { name: "Skärgårdstur", value: "58 bokningar" },
                  { name: "Vinprovning", value: "42 bokningar" },
                ].map((item) => (
                  <div
                    key={item.name}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "12px 0",
                      borderTop: `1px solid ${theme.colors.border}`,
                      fontSize: 13,
                    }}
                  >
                    <span style={{ color: theme.colors.foreground }}>{item.name}</span>
                    <span style={{ color: theme.colors.mutedForeground }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <AnimatedCursor
          x={1495}
          y={127}
          click={filterClick}
          opacity={frame >= 38 && frame < 76 ? 1 : 0}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const MetricCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  delta: string;
}> = ({ icon, label, value, delta }) => (
  <div
    style={{
      borderRadius: 20,
      border: `1px solid ${theme.colors.border}`,
      padding: 18,
      display: "flex",
      flexDirection: "column",
      gap: 14,
    }}
  >
    <div
      style={{
        width: 38,
        height: 38,
        borderRadius: 14,
        backgroundColor: theme.colors.muted,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {icon}
    </div>
    <div>
      <div style={{ fontSize: 12, color: theme.colors.mutedForeground, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 30, fontWeight: 760, color: theme.colors.foreground, letterSpacing: -1 }}>
        {value}
      </div>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          marginTop: 8,
          fontSize: 12,
          fontWeight: 700,
          color: theme.colors.success,
        }}
      >
        <ArrowUpRight size={14} />
        {delta}
      </div>
    </div>
  </div>
);

const DonutChart: React.FC<{ progress: number }> = ({ progress }) => {
  const circumference = 2 * Math.PI * 64;
  const first = (DONUT_SEGMENTS[0].value / 100) * circumference * progress;
  const second = (DONUT_SEGMENTS[1].value / 100) * circumference * progress;
  const third = (DONUT_SEGMENTS[2].value / 100) * circumference * progress;

  return (
    <svg width="180" height="180" viewBox="0 0 180 180">
      <g transform="translate(90,90) rotate(-90)">
        <circle r="64" fill="none" stroke={theme.colors.muted} strokeWidth="18" />
        <circle
          r="64"
          fill="none"
          stroke={DONUT_SEGMENTS[0].color}
          strokeWidth="18"
          strokeDasharray={`${first} ${circumference}`}
          strokeLinecap="round"
        />
        <circle
          r="64"
          fill="none"
          stroke={DONUT_SEGMENTS[1].color}
          strokeWidth="18"
          strokeDasharray={`${second} ${circumference}`}
          strokeDashoffset={-first}
          strokeLinecap="round"
        />
        <circle
          r="64"
          fill="none"
          stroke={DONUT_SEGMENTS[2].color}
          strokeWidth="18"
          strokeDasharray={`${third} ${circumference}`}
          strokeDashoffset={-(first + second)}
          strokeLinecap="round"
        />
      </g>
      <text
        x="90"
        y="84"
        textAnchor="middle"
        style={{
          fontSize: 14,
          fill: theme.colors.mutedForeground,
          fontWeight: 600,
        }}
      >
        30 dagar
      </text>
      <text
        x="90"
        y="108"
        textAnchor="middle"
        style={{
          fontSize: 28,
          fill: theme.colors.foreground,
          fontWeight: 760,
        }}
      >
        248
      </text>
    </svg>
  );
};
