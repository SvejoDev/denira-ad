import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  MessageSquareMore,
  UserRoundPlus,
} from "lucide-react";
import { AdminSidebar } from "../mockups/AdminSidebar";
import { AnimatedCursor } from "../components/AnimatedCursor";
import { SceneLabel } from "../components/SceneLabel";
import { StatusBadge } from "../components/StatusBadge";
import { theme } from "../theme";

const bookings = [
  {
    name: "Hotel Archipelago",
    time: "10:30",
    experience: "Kajak & fika",
    people: "6 pers",
    staff: "Ej tilldelad",
    comment: true,
  },
  {
    name: "Maja Olsson",
    time: "11:00",
    experience: "Skärgårdstur",
    people: "2 pers",
    staff: "Nils D.",
    comment: false,
  },
  {
    name: "Erik Nyman",
    time: "13:30",
    experience: "Vinprovning",
    people: "4 pers",
    staff: "Lisa A.",
    comment: false,
  },
];

export const Scene6_AdminOps: React.FC<{ fontSans: string }> = ({ fontSans }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shellProgress = spring({
    fps,
    frame,
    config: { damping: 15, mass: 0.75 },
  });
  const drawerProgress = spring({
    fps,
    frame: Math.max(0, frame - 66),
    config: { damping: 15, mass: 0.7 },
  });
  const dropdownProgress = spring({
    fps,
    frame: Math.max(0, frame - 118),
    config: { damping: 16, mass: 0.65 },
  });

  const rowSelected = frame >= 50;
  const staffSelected = frame >= 146;
  const clickRow = interpolate(frame, [44, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clickDropdown = interpolate(frame, [112, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clickOption = interpolate(frame, [140, 148], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [214, 240], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.background }}>
      <SceneLabel
        text="Adminflöde"
        subtitle="Tilldela personal direkt på bokningen med tydligare klickrespons"
        fontSans={fontSans}
        enterFrame={4}
        exitFrame={208}
      />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 34,
          opacity: fadeOut,
          fontFamily: fontSans,
        }}
      >
        <div
          style={{
            width: 1440,
            height: 760,
            borderRadius: 30,
            overflow: "hidden",
            border: `1px solid ${theme.colors.border}`,
            boxShadow: theme.shadow.xl,
            display: "flex",
            backgroundColor: theme.colors.card,
            opacity: interpolate(shellProgress, [0, 0.35], [0, 1], {
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(shellProgress, [0, 1], [30, 0])}px)`,
          }}
        >
          <AdminSidebar fontSans={fontSans} />

          <div style={{ flex: 1, padding: 28, position: "relative" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
              <div>
                <div style={{ fontSize: 28, fontWeight: 760, color: theme.colors.foreground }}>
                  Manifest
                </div>
                <div style={{ fontSize: 13, color: theme.colors.mutedForeground, marginTop: 4 }}>
                  Dagens bokningar med snabb åtkomst till personal och status
                </div>
              </div>
              <div
                style={{
                  height: 44,
                  padding: "0 16px",
                  borderRadius: 14,
                  backgroundColor: theme.colors.muted,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 13,
                  color: theme.colors.foreground,
                  fontWeight: 700,
                }}
              >
                <CalendarDays size={16} />
                Tisdag 15 juli
              </div>
            </div>

            <div
              style={{
                borderRadius: 22,
                border: `1px solid ${theme.colors.border}`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "160px 110px 180px 120px 160px 120px 80px",
                  padding: "14px 18px",
                  backgroundColor: theme.colors.muted,
                  fontSize: 12,
                  color: theme.colors.mutedForeground,
                  fontWeight: 700,
                }}
              >
                <div>Namn</div>
                <div>Tid</div>
                <div>Upplevelse</div>
                <div>Deltagare</div>
                <div>Personal</div>
                <div>Status</div>
                <div>Notis</div>
              </div>

              {bookings.map((booking, index) => {
                const activeRow = index === 0 && rowSelected;
                return (
                  <div
                    key={booking.name}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "160px 110px 180px 120px 160px 120px 80px",
                      padding: "18px",
                      alignItems: "center",
                      borderTop: `1px solid ${theme.colors.border}`,
                      backgroundColor: activeRow ? "#f0fdf9" : theme.colors.card,
                      boxShadow: activeRow ? "inset 0 0 0 1px rgba(15,255,161,0.45)" : undefined,
                      transform:
                        index === 0
                          ? `scale(${interpolate(clickRow, [0, 0.4, 1], [1, 0.992, 1])})`
                          : undefined,
                    }}
                  >
                    <div style={{ fontSize: 14, fontWeight: 700, color: theme.colors.foreground }}>
                      {booking.name}
                    </div>
                    <div style={{ fontSize: 13, color: theme.colors.mutedForeground }}>{booking.time}</div>
                    <div style={{ fontSize: 13, color: theme.colors.foreground }}>{booking.experience}</div>
                    <div style={{ fontSize: 13, color: theme.colors.mutedForeground }}>{booking.people}</div>
                    <div>
                      <StatusBadge
                        label={index === 0 && staffSelected ? "Lisa Andersson" : booking.staff}
                        variant={index === 0 && !staffSelected ? "warning" : "success"}
                      />
                    </div>
                    <div>
                      <StatusBadge label={index === 0 ? "Bekräftad" : "Planerad"} variant="default" />
                    </div>
                    <div>
                      {booking.comment ? (
                        <div
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 10,
                            backgroundColor: theme.colors.muted,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <MessageSquareMore size={15} color={theme.colors.foreground} />
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", gap: 14, marginTop: 18 }}>
              <MiniMetric label="Bokningar idag" value="18" />
              <MiniMetric label="Ej tilldelad personal" value={staffSelected ? "1" : "2"} highlight />
              <MiniMetric label="Kommentarer" value="3" />
            </div>

            <div
              style={{
                position: "absolute",
                right: 0,
                top: 84,
                width: 420,
                height: 620,
                borderLeft: `1px solid ${theme.colors.border}`,
                backgroundColor: theme.colors.card,
                boxShadow: "-16px 0 40px rgba(15,23,42,0.08)",
                padding: 24,
                transform: `translateX(${interpolate(drawerProgress, [0, 1], [440, 0])}px)`,
              }}
            >
              <div style={{ fontSize: 23, fontWeight: 760, color: theme.colors.foreground, marginBottom: 6 }}>
                Bokning 2026071508472
              </div>
              <div style={{ fontSize: 13, color: theme.colors.mutedForeground, marginBottom: 18 }}>
                Kajak & fika i solnedgång · 6 deltagare
              </div>

              <div
                style={{
                  padding: 16,
                  borderRadius: 18,
                  backgroundColor: theme.colors.muted,
                  marginBottom: 14,
                }}
              >
                <div style={{ fontSize: 11, color: theme.colors.mutedForeground, marginBottom: 6 }}>
                  Kundkommentar
                </div>
                <div style={{ fontSize: 13, color: theme.colors.foreground, lineHeight: 1.55 }}>
                  “Vi kommer som företagsgrupp och behöver samlad genomgång före
                  start.”
                </div>
              </div>

              <div
                style={{
                  padding: 16,
                  borderRadius: 18,
                  border: `1px solid ${theme.colors.border}`,
                  marginBottom: 14,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <UserRoundPlus size={16} color={theme.colors.primary} />
                  <div style={{ fontSize: 14, fontWeight: 760, color: theme.colors.foreground }}>
                    Tilldela personal
                  </div>
                </div>

                <div
                  style={{
                    height: 52,
                    borderRadius: 16,
                    border: `1px solid ${theme.colors.border}`,
                    backgroundColor: theme.colors.card,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 14px",
                    fontSize: 13,
                    color: staffSelected ? theme.colors.foreground : theme.colors.mutedForeground,
                    marginBottom: 12,
                    transform: rowSelected
                      ? `scale(${interpolate(clickDropdown, [0, 0.4, 1], [1, 0.985, 1])})`
                      : undefined,
                  }}
                >
                  <span>{staffSelected ? "Lisa Andersson" : "Välj personal"}</span>
                  <ChevronDown size={16} />
                </div>

                <div
                  style={{
                    borderRadius: 16,
                    border: `1px solid ${theme.colors.border}`,
                    overflow: "hidden",
                    opacity: interpolate(dropdownProgress, [0, 0.2], [0, 1], {
                      extrapolateRight: "clamp",
                    }),
                    transform: `translateY(${interpolate(dropdownProgress, [0, 1], [8, 0])}px)`,
                  }}
                >
                  {["Nils Dunmarsson", "Lisa Andersson", "Johan Svensson"].map((name, index) => {
                    const isLisa = index === 1;
                    return (
                      <div
                        key={name}
                        style={{
                          padding: "13px 14px",
                          backgroundColor: isLisa && staffSelected ? "#f0fdf9" : theme.colors.card,
                          borderTop: index === 0 ? "none" : `1px solid ${theme.colors.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          fontSize: 13,
                          color: isLisa && staffSelected ? theme.colors.foreground : theme.colors.mutedForeground,
                          transform:
                            isLisa && staffSelected
                              ? `scale(${interpolate(clickOption, [0, 0.4, 1], [1, 0.99, 1])})`
                              : undefined,
                        }}
                      >
                        <span>{name}</span>
                        {isLisa && staffSelected ? <Check size={15} color={theme.colors.success} /> : null}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  padding: 16,
                  borderRadius: 18,
                  border: `1px solid ${theme.colors.border}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <Clock3 size={16} color={theme.colors.primary} />
                <div style={{ fontSize: 13, color: theme.colors.foreground, lineHeight: 1.5 }}>
                  Personalen syns direkt i manifestet och kan därefter planeras vidare i kalendern.
                </div>
              </div>
            </div>
          </div>
        </div>

        <AnimatedCursor
          x={573}
          y={300}
          click={clickRow}
          opacity={frame >= 36 && frame < 80 ? 1 : 0}
        />
        <AnimatedCursor
          x={1391}
          y={407}
          click={clickDropdown}
          opacity={frame >= 104 && frame < 130 ? 1 : 0}
        />
        <AnimatedCursor
          x={1368}
          y={473}
          click={clickOption}
          opacity={frame >= 132 && frame < 166 ? 1 : 0}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const MiniMetric: React.FC<{
  label: string;
  value: string;
  highlight?: boolean;
}> = ({ label, value, highlight = false }) => (
  <div
    style={{
      minWidth: 190,
      padding: 16,
      borderRadius: 18,
      border: `1px solid ${highlight ? theme.colors.primary : theme.colors.border}`,
      backgroundColor: highlight ? "#f0fdf9" : theme.colors.card,
    }}
  >
    <div style={{ fontSize: 11, color: theme.colors.mutedForeground, marginBottom: 6 }}>{label}</div>
    <div style={{ fontSize: 28, fontWeight: 760, color: theme.colors.foreground, letterSpacing: -1 }}>
      {value}
    </div>
  </div>
);
