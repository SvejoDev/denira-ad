import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { Check, Users, Calendar, Clock } from "lucide-react";
import { theme } from "../theme";
import { MockCalendar } from "../components/MockCalendar";
import { MockTimeSlots } from "../components/MockTimeSlots";

/**
 * Progressive disclosure booking modal:
 * - Step 1 (Participants): Already completed, shown collapsed
 * - Step 2 (Date): Calendar animates in, date gets selected
 * - Step 3 (Time): Time slots appear, one gets selected
 */

const CompletedStep: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  delay: number;
}> = ({ icon, label, value, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    fps,
    frame: Math.max(0, frame - delay),
    config: { damping: 14, mass: 0.5 },
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 12px",
        borderRadius: theme.radius,
        backgroundColor: "#f0fdf9",
        border: `1px solid #d1fae5`,
        opacity: interpolate(progress, [0, 0.5], [0, 1], {
          extrapolateRight: "clamp",
        }),
        transform: `translateY(${interpolate(progress, [0, 1], [15, 0])}px)`,
      }}
    >
      <div
        style={{
          width: 24,
          height: 24,
          borderRadius: 999,
          backgroundColor: theme.colors.primary,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Check size={14} color={theme.colors.primaryForeground} />
      </div>
      <div style={{ flex: 1 }}>
        <span
          style={{
            fontSize: 12,
            color: theme.colors.mutedForeground,
          }}
        >
          {label}
        </span>
        <span style={{ fontSize: 12, color: theme.colors.foreground, marginLeft: 6, fontWeight: 500 }}>
          {value}
        </span>
      </div>
      <span style={{ fontSize: 10, color: theme.colors.mutedForeground }}>
        Ändra
      </span>
    </div>
  );
};

const ActiveStep: React.FC<{
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  delay: number;
}> = ({ icon, label, children, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    fps,
    frame: Math.max(0, frame - delay),
    config: { damping: 12, mass: 0.6 },
  });

  return (
    <div
      style={{
        padding: 12,
        borderRadius: theme.radius,
        backgroundColor: theme.colors.card,
        border: `1px solid ${theme.colors.border}`,
        opacity: interpolate(progress, [0, 0.4], [0, 1], {
          extrapolateRight: "clamp",
        }),
        transform: `translateY(${interpolate(progress, [0, 1], [20, 0])}px)`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 10,
        }}
      >
        {icon}
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: theme.colors.foreground,
          }}
        >
          {label}
        </span>
      </div>
      {children}
    </div>
  );
};

export const WidgetBookingModal: React.FC<{
  /** Frame offsets within Scene2 for each animation step */
  calendarAppearFrame: number;
  dateSelectFrame: number;
  timeAppearFrame: number;
  timeSelectFrame: number;
  fontSans: string;
}> = ({
  calendarAppearFrame,
  dateSelectFrame,
  timeAppearFrame,
  timeSelectFrame,
  fontSans,
}) => {
  const frame = useCurrentFrame();

  // Show time step only after date is selected
  const showTimeStep = frame >= timeAppearFrame;
  // Show date step completed after time appears
  const dateCompleted = frame >= timeAppearFrame;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        fontFamily: fontSans,
      }}
    >
      {/* Header */}
      <div
        style={{
          fontSize: 15,
          fontWeight: 700,
          color: theme.colors.foreground,
          marginBottom: 4,
        }}
      >
        Kanottur i skärgården
      </div>

      {/* Step 1: Participants (always completed) */}
      <CompletedStep
        icon={<Users size={14} />}
        label="Deltagare"
        value="2 Vuxen"
        delay={0}
      />

      {/* Step 2: Date */}
      {dateCompleted ? (
        <CompletedStep
          icon={<Calendar size={14} />}
          label="Datum"
          value="15 juli 2026"
          delay={timeAppearFrame}
        />
      ) : (
        <ActiveStep
          icon={<Calendar size={16} color={theme.colors.primary} />}
          label="Välj datum"
          delay={calendarAppearFrame}
        >
          <MockCalendar
            selectedDay={15}
            highlightFrame={dateSelectFrame}
          />
        </ActiveStep>
      )}

      {/* Step 3: Time */}
      {showTimeStep && (
        <ActiveStep
          icon={<Clock size={16} color={theme.colors.primary} />}
          label="Välj tid"
          delay={timeAppearFrame}
        >
          <MockTimeSlots
            selectedTime="10:30"
            highlightFrame={timeSelectFrame}
          />
        </ActiveStep>
      )}
    </div>
  );
};
