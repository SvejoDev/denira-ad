import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { User, GripVertical } from "lucide-react";
import { theme } from "../theme";
import { SceneLabel } from "../components/SceneLabel";

/**
 * Scene 5: Staff Scheduling (150 frames = 5 seconds)
 * Week view mockup with colored shift blocks and drag-and-drop animation.
 *
 * Timeline:
 * 0-20:   Week view slides in
 * 20-40:  Existing schedule blocks appear (staggered)
 * 40-50:  Staff chip in sidebar highlights
 * 50-85:  Staff chip animates ("drags") to a time slot
 * 85-100: New shift block appears in the dropped location
 * 100-135: Hold
 * 135-150: Fade out
 */

const STAFF_COLORS = [
  "#4ade80", // green
  "#60a5fa", // blue
  "#f97316", // orange
  "#a78bfa", // purple
  "#f472b6", // pink
  "#facc15", // yellow
];

const DAYS = ["Mån 14", "Tis 15", "Ons 16", "Tor 17", "Fre 18", "Lör 19", "Sön 20"];
const HOURS = ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];

interface ShiftBlock {
  staffName: string;
  color: string;
  dayIndex: number;
  startHour: number; // index in HOURS
  durationHours: number;
}

const EXISTING_SHIFTS: ShiftBlock[] = [
  { staffName: "Nils D.", color: STAFF_COLORS[0], dayIndex: 0, startHour: 1, durationHours: 4 },
  { staffName: "Nils D.", color: STAFF_COLORS[0], dayIndex: 1, startHour: 1, durationHours: 4 },
  { staffName: "Nils D.", color: STAFF_COLORS[0], dayIndex: 2, startHour: 2, durationHours: 3 },
  { staffName: "Johan S.", color: STAFF_COLORS[1], dayIndex: 0, startHour: 2, durationHours: 5 },
  { staffName: "Johan S.", color: STAFF_COLORS[1], dayIndex: 3, startHour: 1, durationHours: 5 },
  { staffName: "Johan S.", color: STAFF_COLORS[1], dayIndex: 4, startHour: 1, durationHours: 5 },
  { staffName: "Lisa A.", color: STAFF_COLORS[2], dayIndex: 1, startHour: 3, durationHours: 4 },
  { staffName: "Lisa A.", color: STAFF_COLORS[2], dayIndex: 2, startHour: 1, durationHours: 4 },
  { staffName: "Lisa A.", color: STAFF_COLORS[2], dayIndex: 5, startHour: 1, durationHours: 4 },
  { staffName: "Erik M.", color: STAFF_COLORS[3], dayIndex: 3, startHour: 3, durationHours: 4 },
  { staffName: "Erik M.", color: STAFF_COLORS[3], dayIndex: 4, startHour: 3, durationHours: 4 },
];

const STAFF_LIST = [
  { name: "Nils Dunmarsson", color: STAFF_COLORS[0] },
  { name: "Johan Svensson", color: STAFF_COLORS[1] },
  { name: "Lisa Andersson", color: STAFF_COLORS[2] },
  { name: "Erik Magnusson", color: STAFF_COLORS[3] },
];

const CELL_HEIGHT = 36;
const CELL_WIDTH = 105;

export const Scene5_StaffScheduling: React.FC<{
  fontSans: string;
}> = ({ fontSans }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Grid entrance
  const gridProgress = spring({
    fps,
    frame,
    config: { damping: 14, mass: 0.7 },
  });
  const gridOpacity = interpolate(gridProgress, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });
  const gridY = interpolate(gridProgress, [0, 1], [50, 0]);

  // Drag animation: staff chip moves from sidebar to grid
  const dragStartFrame = 50;
  const dragEndFrame = 82;
  const isDragging = frame >= dragStartFrame && frame <= dragEndFrame;
  const dragProgress = interpolate(frame, [dragStartFrame, dragEndFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Drag path: from sidebar (Lisa A. chip) to Thursday 10:00 slot
  // Sidebar position ~ left: 30, top at Lisa row
  // Target grid position ~ dayIndex: 5, startHour: 2 (Thursday, 09:00)
  const dragStartX = 60;
  const dragStartY = 260;
  const dragEndX = 590; // ~Saturday column
  const dragEndY = 178; // ~09:00 row

  const dragX = interpolate(dragProgress, [0, 0.3, 0.7, 1], [dragStartX, dragStartX + 50, dragEndX - 30, dragEndX]);
  const dragY = interpolate(dragProgress, [0, 0.3, 0.7, 1], [dragStartY, dragStartY - 20, dragEndY + 10, dragEndY]);

  // New shift appears after drag
  const newShiftFrame = 85;
  const newShiftProgress = spring({
    fps,
    frame: Math.max(0, frame - newShiftFrame),
    config: { damping: 12, mass: 0.4 },
  });

  // Fade out
  const fadeOut = interpolate(frame, [135, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Sidebar highlight on Lisa before drag
  const lisaHighlight = interpolate(frame, [40, 48, 50, 55], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.background }}>
      <SceneLabel
        text="Personalplanering"
        subtitle="Schemalägg med dra och släpp"
        fontSans={fontSans}
        enterFrame={3}
        exitFrame={130}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: gridOpacity * fadeOut,
          transform: `translateY(${gridY}px)`,
          paddingTop: 30,
        }}
      >
        {/* Main container */}
        <div
          style={{
            display: "flex",
            gap: 0,
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: theme.shadow.xl,
            border: `1px solid ${theme.colors.border}`,
            backgroundColor: theme.colors.card,
            position: "relative",
          }}
        >
          {/* Staff sidebar */}
          <div
            style={{
              width: 160,
              borderRight: `1px solid ${theme.colors.border}`,
              padding: "12px 10px",
              fontFamily: fontSans,
              backgroundColor: theme.colors.card,
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: theme.colors.mutedForeground,
                textTransform: "uppercase",
                letterSpacing: 0.5,
                marginBottom: 10,
                padding: "0 4px",
              }}
            >
              Personal
            </div>

            {STAFF_LIST.map((staff, i) => {
              const isLisa = i === 2;
              return (
                <div
                  key={staff.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "7px 8px",
                    borderRadius: 8,
                    marginBottom: 4,
                    backgroundColor: isLisa
                      ? `rgba(249, 115, 22, ${lisaHighlight * 0.15})`
                      : "transparent",
                    border: isLisa && lisaHighlight > 0.5
                      ? `1px dashed ${staff.color}`
                      : "1px solid transparent",
                    cursor: "grab",
                  }}
                >
                  <GripVertical size={12} color={theme.colors.mutedForeground} />
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: staff.color,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color: theme.colors.foreground,
                    }}
                  >
                    {staff.name}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Week grid */}
          <div style={{ position: "relative" }}>
            {/* Day headers */}
            <div style={{ display: "flex" }}>
              <div style={{ width: 52 }} /> {/* Time column spacer */}
              {DAYS.map((day) => (
                <div
                  key={day}
                  style={{
                    width: CELL_WIDTH,
                    padding: "10px 0",
                    textAlign: "center",
                    fontSize: 11,
                    fontWeight: 600,
                    color: theme.colors.foreground,
                    fontFamily: fontSans,
                    borderBottom: `1px solid ${theme.colors.border}`,
                    borderLeft: `1px solid ${theme.colors.border}`,
                  }}
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Time rows */}
            {HOURS.map((hour, hi) => (
              <div key={hour} style={{ display: "flex" }}>
                <div
                  style={{
                    width: 52,
                    padding: "0 8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    fontSize: 10,
                    color: theme.colors.mutedForeground,
                    fontFamily: fontSans,
                    height: CELL_HEIGHT,
                    borderBottom: `1px solid ${theme.colors.border}`,
                  }}
                >
                  {hour}
                </div>
                {DAYS.map((_, di) => (
                  <div
                    key={di}
                    style={{
                      width: CELL_WIDTH,
                      height: CELL_HEIGHT,
                      borderBottom: `1px solid ${theme.colors.border}`,
                      borderLeft: `1px solid ${theme.colors.border}`,
                      position: "relative",
                    }}
                  />
                ))}
              </div>
            ))}

            {/* Shift blocks overlay */}
            {EXISTING_SHIFTS.map((shift, i) => {
              const shiftDelay = 20 + i * 2;
              const shiftProgress = spring({
                fps,
                frame: Math.max(0, frame - shiftDelay),
                config: { damping: 14, mass: 0.4 },
              });

              const left = 52 + shift.dayIndex * CELL_WIDTH + 3;
              const top = CELL_HEIGHT + 1 + shift.startHour * CELL_HEIGHT + 2;
              const height = shift.durationHours * CELL_HEIGHT - 4;

              return (
                <div
                  key={`${shift.staffName}-${shift.dayIndex}`}
                  style={{
                    position: "absolute",
                    left,
                    top,
                    width: CELL_WIDTH - 6,
                    height,
                    borderRadius: 6,
                    backgroundColor: shift.color,
                    opacity: interpolate(shiftProgress, [0, 0.5], [0, 0.85], {
                      extrapolateRight: "clamp",
                    }),
                    transform: `scaleY(${interpolate(shiftProgress, [0, 1], [0.3, 1])})`,
                    transformOrigin: "top",
                    display: "flex",
                    alignItems: "flex-start",
                    padding: "4px 6px",
                    fontSize: 10,
                    fontWeight: 600,
                    color: "#fff",
                    fontFamily: fontSans,
                    textShadow: "0 1px 2px rgba(0,0,0,0.2)",
                  }}
                >
                  {shift.staffName}
                </div>
              );
            })}

            {/* New shift block after drag (Lisa on Saturday 09:00-13:00) */}
            {frame >= newShiftFrame && (
              <div
                style={{
                  position: "absolute",
                  left: 52 + 5 * CELL_WIDTH + 3,
                  top: CELL_HEIGHT + 1 + 2 * CELL_HEIGHT + 2,
                  width: CELL_WIDTH - 6,
                  height: 3 * CELL_HEIGHT - 4,
                  borderRadius: 6,
                  backgroundColor: STAFF_COLORS[2],
                  opacity: interpolate(newShiftProgress, [0, 0.5], [0, 0.85], {
                    extrapolateRight: "clamp",
                  }),
                  transform: `scale(${interpolate(newShiftProgress, [0, 0.5, 1], [0.8, 1.05, 1])})`,
                  display: "flex",
                  alignItems: "flex-start",
                  padding: "4px 6px",
                  fontSize: 10,
                  fontWeight: 600,
                  color: "#fff",
                  fontFamily: fontSans,
                  textShadow: "0 1px 2px rgba(0,0,0,0.2)",
                  boxShadow: `0 0 0 2px ${STAFF_COLORS[2]}, 0 4px 12px rgba(0,0,0,0.15)`,
                }}
              >
                Lisa A.
              </div>
            )}
          </div>

          {/* Floating drag ghost */}
          {isDragging && (
            <div
              style={{
                position: "absolute",
                left: dragX,
                top: dragY,
                padding: "6px 14px",
                borderRadius: 8,
                backgroundColor: STAFF_COLORS[2],
                color: "#fff",
                fontSize: 12,
                fontWeight: 600,
                fontFamily: fontSans,
                boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                zIndex: 100,
                pointerEvents: "none",
                transform: "translate(-50%, -50%)",
                opacity: interpolate(
                  dragProgress,
                  [0, 0.05, 0.95, 1],
                  [0, 1, 1, 0],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                ),
              }}
            >
              Lisa Andersson
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
