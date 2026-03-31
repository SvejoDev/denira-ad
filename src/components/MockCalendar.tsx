import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { theme } from "../theme";

const DAYS = ["Mån", "Tis", "Ons", "Tor", "Fre", "Lör", "Sön"];

// July 2026 starts on Wednesday (index 2)
const JULY_2026_START = 2;
const JULY_2026_DAYS = 31;

export const MockCalendar: React.FC<{
  selectedDay: number;
  highlightFrame: number; // local frame when the selection animates
  cellSize?: number;
}> = ({ selectedDay, highlightFrame, cellSize = 36 }) => {
  const frame = useCurrentFrame();
  const highlightProgress = interpolate(
    frame,
    [highlightFrame, highlightFrame + 8],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const cells: (number | null)[] = [];
  for (let i = 0; i < JULY_2026_START; i++) cells.push(null);
  for (let d = 1; d <= JULY_2026_DAYS; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  // Only show 3 weeks for compactness in the ad
  const visibleWeeks = weeks.slice(1, 4);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {/* Month header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 4,
          padding: "0 4px",
        }}
      >
        <span style={{ fontSize: 11, color: theme.colors.mutedForeground }}>
          ‹
        </span>
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: theme.colors.foreground,
          }}
        >
          Juli 2026
        </span>
        <span style={{ fontSize: 11, color: theme.colors.mutedForeground }}>
          ›
        </span>
      </div>

      {/* Day headers */}
      <div style={{ display: "flex", gap: 2 }}>
        {DAYS.map((day) => (
          <div
            key={day}
            style={{
              width: cellSize,
              height: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 9,
              fontWeight: 500,
              color: theme.colors.mutedForeground,
            }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Weeks */}
      {visibleWeeks.map((week, wi) => (
        <div key={wi} style={{ display: "flex", gap: 2 }}>
          {week.map((day, di) => {
            const isSelected = day === selectedDay;
            const isPast = day !== null && day < 6;
            const showHighlight = isSelected && highlightProgress > 0;

            return (
              <div
                key={di}
                style={{
                  width: cellSize,
                  height: cellSize,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: isSelected ? 600 : 400,
                  borderRadius: theme.radius,
                  backgroundColor: showHighlight
                    ? theme.colors.primary
                    : "transparent",
                  color: showHighlight
                    ? theme.colors.primaryForeground
                    : isPast
                      ? theme.colors.border
                      : day
                        ? theme.colors.foreground
                        : "transparent",
                  transform: showHighlight
                    ? `scale(${interpolate(highlightProgress, [0, 0.5, 1], [1, 1.15, 1])})`
                    : undefined,
                  transition: "background-color 0.1s",
                }}
              >
                {day ?? ""}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
