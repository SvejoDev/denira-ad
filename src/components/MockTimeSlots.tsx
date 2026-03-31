import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { theme } from "../theme";

const TIMES = ["09:00", "10:30", "12:00", "13:30", "15:00"];

export const MockTimeSlots: React.FC<{
  selectedTime: string;
  highlightFrame: number;
}> = ({ selectedTime, highlightFrame }) => {
  const frame = useCurrentFrame();
  const highlightProgress = interpolate(
    frame,
    [highlightFrame, highlightFrame + 8],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {TIMES.map((time) => {
        const isSelected = time === selectedTime;
        const showHighlight = isSelected && highlightProgress > 0;
        return (
          <div
            key={time}
            style={{
              padding: "6px 14px",
              borderRadius: theme.radius,
              fontSize: 13,
              fontWeight: isSelected ? 600 : 400,
              backgroundColor: showHighlight
                ? theme.colors.primary
                : theme.colors.muted,
              color: showHighlight
                ? theme.colors.primaryForeground
                : theme.colors.foreground,
              border: `1px solid ${showHighlight ? theme.colors.primary : theme.colors.border}`,
              transform: showHighlight
                ? `scale(${interpolate(highlightProgress, [0, 0.5, 1], [1, 1.1, 1])})`
                : undefined,
            }}
          >
            {time}
          </div>
        );
      })}
    </div>
  );
};
