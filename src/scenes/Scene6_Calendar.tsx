import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { theme } from "../theme";
import { SceneLabel } from "../components/SceneLabel";

/**
 * Scene 6: Calendar Month View — fully animated mockup (120 frames = 4s)
 *
 * Rich animations:
 * 0-10:   Card fades in from below with spring
 * 5-12:   Month header slides in, nav buttons pop
 * 8-15:   Toggles slide in from right
 * 10-14:  Day column headers stagger in left-to-right
 * 14-45:  Day cells wave-fill diagonally — booking bars slide in from left
 * 30-55:  Staff color dots bounce in individually per cell
 * 40-50:  "Today" cell gets a pulsing ring highlight
 * 55-62:  Animated cursor moves to day 13
 * 62-68:  Day 13 cell "presses" (scale down then up)
 * 68-85:  Popover springs in with staggered booking lines
 * 85-100: Hold — today ring pulses, popover visible
 * 100-120: Card scales down + fades out
 */

const STAFF_COLORS = ["#4ade80", "#60a5fa", "#f97316", "#a78bfa"];
const EXPERIENCE_COLORS = [theme.colors.primary, "#3b82f6", "#f97316", "#a855f7"];
const DAY_NAMES = ["Mån", "Tis", "Ons", "Tor", "Fre", "Lör", "Sön"];

interface DayData {
  day: number;
  bookings: number;
  bookingBars: { color: string; width: number }[]; // width as % of cell
  staffDots: string[];
  isToday?: boolean;
}

// Static deterministic data
const DAYS_DATA: (DayData | null)[] = (() => {
  const days: (DayData | null)[] = [];
  // Feb 2026 starts on Sunday = index 6 in Mon-start week
  for (let i = 0; i < 6; i++) days.push(null);

  const bookingCounts = [4,5,3,6,5,8,3, 2,4,7,7,5,6,4, 3,5,6,4,3,8,5, 4,6,3,5,4,3,2];
  const barPatterns: { color: string; width: number }[][] = [
    [{color: EXPERIENCE_COLORS[0], width: 75}, {color: EXPERIENCE_COLORS[1], width: 55}],
    [{color: EXPERIENCE_COLORS[1], width: 85}, {color: EXPERIENCE_COLORS[0], width: 65}, {color: EXPERIENCE_COLORS[2], width: 40}],
    [{color: EXPERIENCE_COLORS[0], width: 60}],
    [{color: EXPERIENCE_COLORS[1], width: 90}, {color: EXPERIENCE_COLORS[2], width: 70}, {color: EXPERIENCE_COLORS[3], width: 50}],
    [{color: EXPERIENCE_COLORS[0], width: 80}, {color: EXPERIENCE_COLORS[1], width: 55}],
    [{color: EXPERIENCE_COLORS[0], width: 95}, {color: EXPERIENCE_COLORS[1], width: 80}, {color: EXPERIENCE_COLORS[2], width: 60}],
    [{color: EXPERIENCE_COLORS[3], width: 45}],
    [{color: EXPERIENCE_COLORS[0], width: 50}],
    [{color: EXPERIENCE_COLORS[1], width: 70}, {color: EXPERIENCE_COLORS[0], width: 55}],
    [{color: EXPERIENCE_COLORS[0], width: 85}, {color: EXPERIENCE_COLORS[2], width: 65}],
    [{color: EXPERIENCE_COLORS[0], width: 90}, {color: EXPERIENCE_COLORS[1], width: 75}, {color: EXPERIENCE_COLORS[2], width: 60}], // today
    [{color: EXPERIENCE_COLORS[1], width: 70}, {color: EXPERIENCE_COLORS[3], width: 45}],
    [{color: EXPERIENCE_COLORS[0], width: 80}, {color: EXPERIENCE_COLORS[2], width: 60}, {color: EXPERIENCE_COLORS[3], width: 40}],
    [{color: EXPERIENCE_COLORS[1], width: 65}],
    [{color: EXPERIENCE_COLORS[0], width: 55}],
    [{color: EXPERIENCE_COLORS[2], width: 70}, {color: EXPERIENCE_COLORS[0], width: 50}],
    [{color: EXPERIENCE_COLORS[1], width: 85}, {color: EXPERIENCE_COLORS[0], width: 60}],
    [{color: EXPERIENCE_COLORS[3], width: 55}, {color: EXPERIENCE_COLORS[0], width: 40}],
    [{color: EXPERIENCE_COLORS[0], width: 50}],
    [{color: EXPERIENCE_COLORS[0], width: 95}, {color: EXPERIENCE_COLORS[1], width: 80}, {color: EXPERIENCE_COLORS[2], width: 65}, {color: EXPERIENCE_COLORS[3], width: 40}],
    [{color: EXPERIENCE_COLORS[1], width: 70}, {color: EXPERIENCE_COLORS[2], width: 50}],
    [{color: EXPERIENCE_COLORS[0], width: 60}, {color: EXPERIENCE_COLORS[3], width: 40}],
    [{color: EXPERIENCE_COLORS[1], width: 80}, {color: EXPERIENCE_COLORS[0], width: 55}, {color: EXPERIENCE_COLORS[2], width: 35}],
    [{color: EXPERIENCE_COLORS[0], width: 45}],
    [{color: EXPERIENCE_COLORS[2], width: 70}, {color: EXPERIENCE_COLORS[0], width: 55}],
    [{color: EXPERIENCE_COLORS[3], width: 60}, {color: EXPERIENCE_COLORS[1], width: 40}],
    [{color: EXPERIENCE_COLORS[0], width: 50}],
    [{color: EXPERIENCE_COLORS[1], width: 40}],
  ];
  const dotPatterns = [
    [0,1],[0,1,2],[0],[1,2,3],[0,1],[0,1,2,3],[0,2],
    [1],[0,1,2],[0,1],[0,1,2,3],[1,2],[0,2,3],[0,1],
    [0],[1,3],[0,1,2],[2,3],[0],[0,1,2,3],[1,2],[0,3],
    [0,1,2],[1],[0,1],[2,3],[0],[1],
  ];

  for (let d = 0; d < 28; d++) {
    days.push({
      day: d + 1,
      bookings: bookingCounts[d],
      bookingBars: barPatterns[d],
      staffDots: dotPatterns[d].map(i => STAFF_COLORS[i]),
      isToday: d + 1 === 11,
    });
  }
  // Fill remaining cells in last row
  while (days.length % 7 !== 0) days.push(null);
  return days;
})();

const CELL_W = 108;
const CELL_H = 90;

const POPOVER_BOOKINGS = [
  { time: "09:00", name: "Behaglig färd", color: EXPERIENCE_COLORS[0], pers: "5 pers" },
  { time: "10:30", name: "Kanottur", color: EXPERIENCE_COLORS[1], pers: "2 pers" },
  { time: "13:00", name: "Guidad tur", color: EXPERIENCE_COLORS[2], pers: "4 pers" },
  { time: "15:00", name: "Vinprovning", color: EXPERIENCE_COLORS[3], pers: "3 pers" },
];

export const Scene6_Calendar: React.FC<{
  fontSans: string;
}> = ({ fontSans }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Card entrance
  const cardProgress = spring({
    fps,
    frame,
    config: { damping: 14, mass: 0.7 },
  });
  const cardOpacity = interpolate(cardProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });
  const cardY = interpolate(cardProgress, [0, 1], [60, 0]);

  // Header entrance
  const headerProgress = spring({
    fps,
    frame: Math.max(0, frame - 5),
    config: { damping: 14, mass: 0.5 },
  });

  // Toggles slide in
  const toggleProgress = spring({
    fps,
    frame: Math.max(0, frame - 8),
    config: { damping: 14, mass: 0.4 },
  });

  // Cursor animation to day 13
  const cursorStart = 55;
  const cursorEnd = 62;
  const showCursor = frame >= cursorStart && frame < 85;

  // Day 13 position: row 2, col 4 (Thursday), 0-indexed
  // Day 13 is at index: 6 (start offset) + 12 = index 18 in DAYS_DATA
  // Row = floor(18/7) = 2, Col = 18 % 7 = 4
  const targetRow = 2;
  const targetCol = 4;
  const cursorTargetX = targetCol * CELL_W + CELL_W / 2;
  const cursorTargetY = 68 + targetRow * CELL_H + CELL_H / 2; // 68 = header heights

  const cursorX = interpolate(
    frame,
    [cursorStart, cursorEnd],
    [CELL_W * 6, cursorTargetX],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorY = interpolate(
    frame,
    [cursorStart, cursorEnd],
    [20, cursorTargetY],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorOpacity = interpolate(
    frame,
    [cursorStart, cursorStart + 3, 82, 85],
    [0, 0.8, 0.8, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Day 13 "press" animation
  const pressFrame = 62;
  const dayPressScale =
    frame >= pressFrame && frame < pressFrame + 8
      ? interpolate(frame, [pressFrame, pressFrame + 3, pressFrame + 8], [1, 0.92, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  // Popover
  const popoverFrame = 68;
  const popoverProgress = spring({
    fps,
    frame: Math.max(0, frame - popoverFrame),
    config: { damping: 12, mass: 0.4, stiffness: 120 },
  });

  // Today ring pulse
  const todayPulse =
    frame > 40
      ? Math.sin((frame - 40) * 0.12) * 0.15 + 0.85
      : 0;

  // Exit
  const exitProgress = interpolate(frame, [100, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitScale = interpolate(exitProgress, [0, 1], [1, 0.9]);
  const exitOpacity = interpolate(exitProgress, [0, 0.6, 1], [1, 0.6, 0]);

  const weeks: (DayData | null)[][] = [];
  for (let i = 0; i < DAYS_DATA.length; i += 7) {
    weeks.push(DAYS_DATA.slice(i, i + 7));
  }

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.background }}>
      <SceneLabel
        text="Kalenderöversikt"
        subtitle="Månadsvy med bokningar och personal"
        fontSans={fontSans}
        enterFrame={3}
        exitFrame={95}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: cardOpacity * exitOpacity,
          transform: `translateY(${cardY}px) scale(${exitScale})`,
          paddingTop: 50,
        }}
      >
        <div
          style={{
            borderRadius: 16,
            overflow: "visible",
            boxShadow: theme.shadow.xl,
            border: `1px solid ${theme.colors.border}`,
            backgroundColor: theme.colors.card,
            fontFamily: fontSans,
            padding: 20,
            position: "relative",
          }}
        >
          {/* Month header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 10,
              opacity: interpolate(headerProgress, [0, 0.5], [0, 1], {
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(headerProgress, [0, 1], [10, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <ChevronLeft size={18} color={theme.colors.mutedForeground} />
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: theme.colors.foreground,
                }}
              >
                Februari 2026
              </span>
              <ChevronRight size={18} color={theme.colors.mutedForeground} />
              <div
                style={{
                  padding: "3px 10px",
                  borderRadius: 6,
                  backgroundColor: theme.colors.muted,
                  fontSize: 11,
                  color: theme.colors.mutedForeground,
                  fontWeight: 500,
                  marginLeft: 4,
                }}
              >
                Idag
              </div>
            </div>

            {/* Toggles with stagger */}
            <div
              style={{
                display: "flex",
                gap: 14,
                alignItems: "center",
                opacity: interpolate(toggleProgress, [0, 0.5], [0, 1], {
                  extrapolateRight: "clamp",
                }),
                transform: `translateX(${interpolate(toggleProgress, [0, 1], [20, 0])}px)`,
              }}
            >
              {["Bokningar", "Personal"].map((toggle) => (
                <div
                  key={toggle}
                  style={{ display: "flex", alignItems: "center", gap: 5 }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 16,
                      borderRadius: 8,
                      backgroundColor: theme.colors.primary,
                      position: "relative",
                    }}
                  >
                    <div
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        backgroundColor: "#fff",
                        position: "absolute",
                        top: 2,
                        right: 2,
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      color: theme.colors.mutedForeground,
                    }}
                  >
                    {toggle}
                  </span>
                </div>
              ))}
              {/* Legend dots */}
              <div style={{ display: "flex", gap: 8, marginLeft: 8 }}>
                {[
                  { color: STAFF_COLORS[0], name: "Nils" },
                  { color: STAFF_COLORS[1], name: "Johan" },
                  { color: STAFF_COLORS[2], name: "Lisa" },
                ].map((s) => (
                  <div
                    key={s.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 3,
                    }}
                  >
                    <div
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        backgroundColor: s.color,
                      }}
                    />
                    <span
                      style={{
                        fontSize: 9,
                        color: theme.colors.mutedForeground,
                      }}
                    >
                      {s.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Day headers — stagger left-to-right */}
          <div style={{ display: "flex" }}>
            {DAY_NAMES.map((d, i) => {
              const dayHeaderProgress = spring({
                fps,
                frame: Math.max(0, frame - (10 + i * 1)),
                config: { damping: 14, mass: 0.3, stiffness: 180 },
              });
              return (
                <div
                  key={d}
                  style={{
                    width: CELL_W,
                    padding: "6px 0",
                    textAlign: "center",
                    fontSize: 11,
                    fontWeight: 600,
                    color: i >= 5 ? theme.colors.mutedForeground : theme.colors.foreground,
                    borderBottom: `1px solid ${theme.colors.border}`,
                    opacity: interpolate(dayHeaderProgress, [0, 0.5], [0, 1], {
                      extrapolateRight: "clamp",
                    }),
                    transform: `translateY(${interpolate(dayHeaderProgress, [0, 1], [8, 0])}px)`,
                  }}
                >
                  {d}
                </div>
              );
            })}
          </div>

          {/* Weeks */}
          {weeks.map((week, wi) => (
            <div key={wi} style={{ display: "flex" }}>
              {week.map((dayData, di) => {
                if (!dayData) {
                  return (
                    <div
                      key={`empty-${wi}-${di}`}
                      style={{
                        width: CELL_W,
                        height: CELL_H,
                        borderBottom: `1px solid ${theme.colors.border}`,
                        borderRight:
                          di < 6
                            ? `1px solid ${theme.colors.border}`
                            : undefined,
                        backgroundColor: theme.colors.muted,
                        opacity: 0.3,
                      }}
                    />
                  );
                }

                const globalCellIndex = wi * 7 + di;
                // Diagonal wave: delay based on row + col
                const waveDelay = 14 + (wi + di) * 1.5;

                // Booking bars slide in from left
                const barsDelay = waveDelay + 3;
                const barsProgress = interpolate(
                  frame,
                  [barsDelay, barsDelay + 12],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );

                // Staff dots bounce in individually
                const dotsBaseDelay = 30 + globalCellIndex * 0.4;

                // Is this the selected day (13)?
                const isDay13 = dayData.day === 13;
                const cellScale = isDay13 ? dayPressScale : 1;
                const isSelected = isDay13 && frame >= pressFrame;

                // Weekend styling
                const isWeekend = di >= 5;

                return (
                  <div
                    key={dayData.day}
                    style={{
                      width: CELL_W,
                      height: CELL_H,
                      padding: "3px 5px",
                      borderBottom: `1px solid ${theme.colors.border}`,
                      borderRight:
                        di < 6
                          ? `1px solid ${theme.colors.border}`
                          : undefined,
                      position: "relative",
                      backgroundColor: dayData.isToday
                        ? "#f0fdf9"
                        : isSelected
                          ? "#faf5ff"
                          : isWeekend
                            ? "#fafafa"
                            : "transparent",
                      transform: `scale(${cellScale})`,
                      transformOrigin: "center center",
                      zIndex: isDay13 ? 5 : 1,
                    }}
                  >
                    {/* Today ring */}
                    {dayData.isToday && frame > 40 && (
                      <div
                        style={{
                          position: "absolute",
                          inset: 1,
                          borderRadius: 4,
                          border: `2px solid ${theme.colors.primary}`,
                          opacity: todayPulse,
                          pointerEvents: "none",
                        }}
                      />
                    )}

                    {/* Day number */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 2,
                      }}
                    >
                      {dayData.isToday ? (
                        <div
                          style={{
                            width: 20,
                            height: 20,
                            borderRadius: "50%",
                            backgroundColor: theme.colors.primary,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 11,
                            fontWeight: 700,
                            color: theme.colors.primaryForeground,
                          }}
                        >
                          {dayData.day}
                        </div>
                      ) : (
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 500,
                            color: isWeekend
                              ? theme.colors.mutedForeground
                              : theme.colors.foreground,
                          }}
                        >
                          {dayData.day}
                        </span>
                      )}
                      {/* Booking count badge */}
                      <span
                        style={{
                          fontSize: 8,
                          color: theme.colors.mutedForeground,
                          opacity: barsProgress,
                        }}
                      >
                        {dayData.bookings} bok.
                      </span>
                    </div>

                    {/* Booking bars — slide in from left */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      {dayData.bookingBars.slice(0, 3).map((bar, bi) => {
                        const barStagger = barsDelay + bi * 2;
                        const barWidth = interpolate(
                          frame,
                          [barStagger, barStagger + 10],
                          [0, bar.width],
                          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                        );
                        return (
                          <div
                            key={bi}
                            style={{
                              height: 4,
                              width: `${barWidth}%`,
                              borderRadius: 2,
                              backgroundColor: bar.color,
                              opacity: 0.7,
                            }}
                          />
                        );
                      })}
                      {dayData.bookingBars.length > 3 && barsProgress > 0.5 && (
                        <span
                          style={{
                            fontSize: 7,
                            color: theme.colors.mutedForeground,
                            opacity: interpolate(barsProgress, [0.5, 1], [0, 1], {
                              extrapolateLeft: "clamp",
                              extrapolateRight: "clamp",
                            }),
                          }}
                        >
                          +{dayData.bookingBars.length - 3} mer
                        </span>
                      )}
                    </div>

                    {/* Staff dots — bounce in individually */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: 3,
                        left: 5,
                        display: "flex",
                        gap: 3,
                      }}
                    >
                      {dayData.staffDots.map((color, si) => {
                        const dotDelay = dotsBaseDelay + si * 1.5;
                        const dotProgress = spring({
                          fps,
                          frame: Math.max(0, frame - dotDelay),
                          config: { damping: 8, mass: 0.2, stiffness: 200 },
                        });
                        return (
                          <div
                            key={si}
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              backgroundColor: color,
                              opacity: interpolate(dotProgress, [0, 0.3], [0, 1], {
                                extrapolateRight: "clamp",
                              }),
                              transform: `scale(${interpolate(dotProgress, [0, 0.5, 1], [0, 1.4, 1])}) translateY(${interpolate(dotProgress, [0, 0.3, 1], [6, -2, 0])}px)`,
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}

          {/* Animated cursor */}
          {showCursor && (
            <div
              style={{
                position: "absolute",
                left: cursorX + 18, // offset for padding
                top: cursorY + 38,
                width: 18,
                height: 18,
                opacity: cursorOpacity,
                zIndex: 30,
                pointerEvents: "none",
                filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
              }}
            >
              {/* Simple cursor arrow SVG */}
              <svg viewBox="0 0 24 24" width={18} height={18} fill="none">
                <path
                  d="M5 3L19 12L12 13L9 20L5 3Z"
                  fill="#1a1a2e"
                  stroke="#fff"
                  strokeWidth={1.5}
                />
              </svg>
            </div>
          )}

          {/* Popover on day 13 */}
          {frame >= popoverFrame && (
            <div
              style={{
                position: "absolute",
                left: 20 + targetCol * CELL_W + CELL_W + 4,
                top: 68 + targetRow * CELL_H,
                width: 190,
                padding: "10px 12px",
                borderRadius: 10,
                backgroundColor: theme.colors.card,
                border: `1px solid ${theme.colors.border}`,
                boxShadow: theme.shadow.xl,
                opacity: interpolate(popoverProgress, [0, 0.5], [0, 1], {
                  extrapolateRight: "clamp",
                }),
                transform: `scale(${interpolate(popoverProgress, [0, 0.5, 1], [0.85, 1.03, 1])}) translateX(${interpolate(popoverProgress, [0, 1], [-8, 0])}px)`,
                zIndex: 20,
              }}
            >
              {/* Popover arrow */}
              <div
                style={{
                  position: "absolute",
                  left: -6,
                  top: 16,
                  width: 12,
                  height: 12,
                  backgroundColor: theme.colors.card,
                  border: `1px solid ${theme.colors.border}`,
                  borderRight: "none",
                  borderTop: "none",
                  transform: "rotate(45deg)",
                }}
              />
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: theme.colors.foreground,
                  marginBottom: 6,
                }}
              >
                Fredag 13 feb
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: theme.colors.mutedForeground,
                  marginBottom: 8,
                }}
              >
                6 bokningar · 3 personal
              </div>

              {/* Staggered booking lines */}
              {POPOVER_BOOKINGS.map((b, i) => {
                const lineDelay = popoverFrame + 4 + i * 3;
                const lineProgress = spring({
                  fps,
                  frame: Math.max(0, frame - lineDelay),
                  config: { damping: 12, mass: 0.3, stiffness: 160 },
                });
                return (
                  <div
                    key={b.time}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "3px 0",
                      opacity: interpolate(lineProgress, [0, 0.4], [0, 1], {
                        extrapolateRight: "clamp",
                      }),
                      transform: `translateX(${interpolate(lineProgress, [0, 1], [12, 0])}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 4,
                        height: 4,
                        borderRadius: "50%",
                        backgroundColor: b.color,
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 600,
                        color: theme.colors.foreground,
                        width: 32,
                      }}
                    >
                      {b.time}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        color: theme.colors.foreground,
                      }}
                    >
                      {b.name}
                    </span>
                    <span
                      style={{
                        fontSize: 9,
                        color: theme.colors.mutedForeground,
                        marginLeft: "auto",
                      }}
                    >
                      {b.pers}
                    </span>
                  </div>
                );
              })}

              {/* Quick action buttons */}
              <div
                style={{
                  display: "flex",
                  gap: 6,
                  marginTop: 8,
                  paddingTop: 6,
                  borderTop: `1px solid ${theme.colors.border}`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    padding: "3px 8px",
                    borderRadius: 6,
                    backgroundColor: theme.colors.primary,
                    fontSize: 9,
                    fontWeight: 600,
                    color: theme.colors.primaryForeground,
                  }}
                >
                  <Plus size={10} />
                  Nytt pass
                </div>
                <div
                  style={{
                    padding: "3px 8px",
                    borderRadius: 6,
                    backgroundColor: theme.colors.muted,
                    fontSize: 9,
                    color: theme.colors.mutedForeground,
                  }}
                >
                  Visa dag
                </div>
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
