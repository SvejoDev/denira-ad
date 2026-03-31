import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { theme } from "../theme";
import { SceneLabel } from "../components/SceneLabel";
import { AdminSidebar } from "../mockups/AdminSidebar";
import { StatusBadge } from "../components/StatusBadge";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Bell,
  X,
  CheckSquare,
  Square,
  MessageCircle,
} from "lucide-react";

/**
 * Scene 4: Admin Dashboard — fully animated mockup (150 frames = 5s)
 *
 * Much richer animations:
 * 0-15:   Layout slides in from right with perspective tilt
 * 8-12:   Sidebar items stagger in
 * 15-30:  Date nav card slides in, header fades
 * 18-42:  Booking rows cascade in one-by-one with stagger
 * 30-50:  Status badges pop in with spring bounce
 * 42-55:  Start checkboxes get "checked" one by one with green checkmark
 * 50-65:  Notification toast slides in from top-right with bell shake
 * 65-80:  New booking row slides in from bottom with green flash + glow
 * 75-100: Metric cards stagger in, numbers count up with easing
 * 80-90:  Count badge in header animates from old to new number
 * 100-135: Hold — subtle breathing glow on metrics
 * 135-150: Scale down + fade out
 */

interface BookingRow {
  name: string;
  time: string;
  experience: string;
  experienceColor: string;
  participants: string;
  products: string;
  staff: string;
  payment: "Betald" | "Obetald";
  paymentVariant: "success" | "destructive";
  status: "Bekräftad" | "Pågående" | "Avslutad";
  statusVariant: "default" | "muted" | "success";
  started: boolean;
  ended: boolean;
  hasComment?: boolean;
}

const BOOKINGS: BookingRow[] = [
  {
    name: "Katja Lundberg",
    time: "09:00 – 12:00",
    experience: "Behaglig färd i Rönne å",
    experienceColor: "#3b82f6",
    participants: "5 pers",
    products: "6× Kanadensare",
    staff: "Nils D.",
    payment: "Betald",
    paymentVariant: "success",
    status: "Avslutad",
    statusVariant: "muted",
    started: true,
    ended: true,
  },
  {
    name: "Oliver Svensson",
    time: "09:30 – 14:30",
    experience: "Behaglig färd i Rönne å",
    experienceColor: "#3b82f6",
    participants: "7 pers",
    products: "4× Kanadensare, 4× Kajak",
    staff: "Johan S.",
    payment: "Betald",
    paymentVariant: "success",
    status: "Pågående",
    statusVariant: "default",
    started: true,
    ended: false,
    hasComment: true,
  },
  {
    name: "Elin Karlsson",
    time: "10:00 – 15:00",
    experience: "Guidad vandring",
    experienceColor: "#22c55e",
    participants: "6 pers",
    products: "–",
    staff: "Lisa A.",
    payment: "Betald",
    paymentVariant: "success",
    status: "Bekräftad",
    statusVariant: "success",
    started: false,
    ended: false,
  },
  {
    name: "Karl Persson",
    time: "11:30 – 14:30",
    experience: "Kanottur i skärgården",
    experienceColor: "#0ea5e9",
    participants: "5 pers",
    products: "4× Kajak, 1× Kanadensare",
    staff: "Nils D.",
    payment: "Betald",
    paymentVariant: "success",
    status: "Bekräftad",
    statusVariant: "success",
    started: false,
    ended: false,
  },
  {
    name: "Erik Andreasson",
    time: "13:00 – 15:00",
    experience: "Vinprovning",
    experienceColor: "#a855f7",
    participants: "3 pers",
    products: "–",
    staff: "–",
    payment: "Obetald",
    paymentVariant: "destructive",
    status: "Bekräftad",
    statusVariant: "success",
    started: false,
    ended: false,
  },
];

const NEW_BOOKING: BookingRow = {
  name: "Anna Lindqvist",
  time: "10:30 – 13:30",
  experience: "Kanottur i skärgården",
  experienceColor: "#0ea5e9",
  participants: "2 pers",
  products: "2× Kanot",
  staff: "–",
  payment: "Betald",
  paymentVariant: "success",
  status: "Bekräftad",
  statusVariant: "success",
  started: false,
  ended: false,
};

const COLUMNS = [
  { label: "Start", width: 36 },
  { label: "Slut", width: 36 },
  { label: "Namn", width: 115 },
  { label: "Tid", width: 95 },
  { label: "Upplevelse", width: 145 },
  { label: "Produkter", width: 115 },
  { label: "Personal", width: 60 },
  { label: "Betalning", width: 72 },
  { label: "Status", width: 80 },
];

const AnimatedCheckbox: React.FC<{
  checked: boolean;
  checkFrame: number;
}> = ({ checked, checkFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!checked) {
    return <Square size={14} color={theme.colors.border} strokeWidth={1.5} />;
  }

  const progress = spring({
    fps,
    frame: Math.max(0, frame - checkFrame),
    config: { damping: 10, mass: 0.3, stiffness: 200 },
  });

  const showCheck = frame >= checkFrame;

  if (!showCheck) {
    return <Square size={14} color={theme.colors.border} strokeWidth={1.5} />;
  }

  return (
    <div
      style={{
        transform: `scale(${interpolate(progress, [0, 0.5, 1], [0.6, 1.2, 1])})`,
        opacity: interpolate(progress, [0, 0.3], [0, 1], {
          extrapolateRight: "clamp",
        }),
      }}
    >
      <CheckSquare size={14} color={theme.colors.success} strokeWidth={2} />
    </div>
  );
};

const AnimatedNumber: React.FC<{
  value: number;
  startFrame: number;
  prefix?: string;
  suffix?: string;
}> = ({ value, startFrame, prefix = "", suffix = "" }) => {
  const frame = useCurrentFrame();
  // Eased count-up
  const raw = interpolate(frame, [startFrame, startFrame + 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Ease out cubic
  const eased = 1 - Math.pow(1 - raw, 3);
  const current = Math.round(value * eased);
  return (
    <span>
      {prefix}
      {current.toLocaleString("sv-SE")}
      {suffix}
    </span>
  );
};

export const Scene4_Admin: React.FC<{
  fontSans: string;
}> = ({ fontSans }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Layout entrance with perspective
  const layoutProgress = spring({
    fps,
    frame,
    config: { damping: 14, mass: 0.7 },
  });
  const layoutX = interpolate(layoutProgress, [0, 1], [300, 0]);
  const layoutOpacity = interpolate(layoutProgress, [0, 0.2], [0, 1], {
    extrapolateRight: "clamp",
  });
  const layoutRotateY = interpolate(layoutProgress, [0, 1], [-4, 0]);

  // Notification toast
  const toastEnter = 50;
  const toastProgress = spring({
    fps,
    frame: Math.max(0, frame - toastEnter),
    config: { damping: 12, mass: 0.4, stiffness: 120 },
  });
  const toastDismiss = interpolate(frame, [88, 98], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bell shake on toast
  const bellShake =
    frame >= toastEnter && frame < toastEnter + 20
      ? Math.sin((frame - toastEnter) * 1.5) *
        interpolate(frame, [toastEnter, toastEnter + 20], [8, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // New row
  const newRowFrame = 65;
  const showNewRow = frame >= newRowFrame;
  const newRowProgress = spring({
    fps,
    frame: Math.max(0, frame - newRowFrame),
    config: { damping: 14, mass: 0.5 },
  });
  const flashOpacity = interpolate(
    frame,
    [newRowFrame + 3, newRowFrame + 10, newRowFrame + 35],
    [0, 0.35, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  // Glow effect
  const glowOpacity = interpolate(
    frame,
    [newRowFrame + 3, newRowFrame + 15, newRowFrame + 45],
    [0, 0.6, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Metric cards
  const metricsFrame = 75;

  // Breathing glow on metrics during hold
  const breathe =
    frame > 100 && frame < 135
      ? Math.sin((frame - 100) * 0.12) * 0.03 + 1
      : 1;

  // Exit: scale down + fade
  const exitProgress = interpolate(frame, [135, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitScale = interpolate(exitProgress, [0, 1], [1, 0.92]);
  const exitOpacity = interpolate(exitProgress, [0, 0.6, 1], [1, 0.6, 0]);

  const bookingCount = showNewRow ? 7 : 6;

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.background }}>
      <SceneLabel
        text="Bokningshantering"
        subtitle="Full överblick av dagens bokningar"
        fontSans={fontSans}
        enterFrame={5}
        exitFrame={130}
      />

      <AbsoluteFill
        style={{
          opacity: layoutOpacity * exitOpacity,
          transform: `translateX(${layoutX}px) perspective(2000px) rotateY(${layoutRotateY}deg) scale(${exitScale})`,
          paddingTop: 30,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 50,
            right: 50,
            bottom: 24,
            borderRadius: 16,
            overflow: "hidden",
            backgroundColor: theme.colors.background,
            boxShadow: theme.shadow.xl,
            border: `1px solid ${theme.colors.border}`,
            display: "flex",
            fontFamily: fontSans,
          }}
        >
          {/* Sidebar */}
          <AdminSidebar fontSans={fontSans} />

          {/* Main content */}
          <div
            style={{
              flex: 1,
              padding: "16px 20px",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {/* Header */}
            <div style={{ marginBottom: 10 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <h1
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: theme.colors.foreground,
                    margin: 0,
                  }}
                >
                  Manifest
                </h1>
                {/* Live indicator */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    padding: "2px 8px",
                    borderRadius: 999,
                    backgroundColor: "#dcfce7",
                    border: "1px solid #bbf7d0",
                  }}
                >
                  <div
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      backgroundColor: theme.colors.success,
                      // Pulse animation via opacity
                      opacity: interpolate(
                        Math.sin(frame * 0.15),
                        [-1, 1],
                        [0.5, 1]
                      ),
                    }}
                  />
                  <span
                    style={{
                      fontSize: 9,
                      fontWeight: 600,
                      color: "#166534",
                    }}
                  >
                    Live
                  </span>
                </div>
              </div>
              <p
                style={{
                  fontSize: 11,
                  color: theme.colors.mutedForeground,
                  margin: "2px 0 0",
                }}
              >
                Dagens bokningar och incheckning
              </p>
            </div>

            {/* Date nav */}
            {(() => {
              const dateProgress = spring({
                fps,
                frame: Math.max(0, frame - 12),
                config: { damping: 14, mass: 0.5 },
              });
              return (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 10,
                    padding: "6px 12px",
                    backgroundColor: theme.colors.card,
                    borderRadius: theme.radius,
                    border: `1px solid ${theme.colors.border}`,
                    boxShadow: theme.shadow.sm,
                    opacity: interpolate(dateProgress, [0, 0.5], [0, 1], {
                      extrapolateRight: "clamp",
                    }),
                    transform: `translateY(${interpolate(dateProgress, [0, 1], [10, 0])}px)`,
                  }}
                >
                  <ChevronLeft
                    size={14}
                    color={theme.colors.mutedForeground}
                  />
                  <Calendar size={12} color={theme.colors.mutedForeground} />
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: theme.colors.foreground,
                    }}
                  >
                    Idag, 11 februari 2026
                  </span>
                  <ChevronRight
                    size={14}
                    color={theme.colors.mutedForeground}
                  />
                  <div
                    style={{
                      marginLeft: 4,
                      padding: "2px 8px",
                      borderRadius: 6,
                      backgroundColor: theme.colors.muted,
                      fontSize: 10,
                      color: theme.colors.mutedForeground,
                      fontWeight: 500,
                    }}
                  >
                    Idag
                  </div>
                </div>
              );
            })()}

            {/* Staff pills */}
            {(() => {
              const staffProgress = spring({
                fps,
                frame: Math.max(0, frame - 15),
                config: { damping: 14, mass: 0.4 },
              });
              const STAFF_PILLS = [
                { name: "Nils D.", time: "08:00–16:00", color: "#4ade80" },
                { name: "Johan S.", time: "09:00–17:00", color: "#60a5fa" },
                { name: "Lisa A.", time: "10:00–15:00", color: "#f97316" },
              ];
              return (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginBottom: 10,
                    opacity: interpolate(staffProgress, [0, 0.5], [0, 1], {
                      extrapolateRight: "clamp",
                    }),
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 600,
                      color: theme.colors.mutedForeground,
                    }}
                  >
                    Personal
                  </span>
                  {STAFF_PILLS.map((s, i) => {
                    const pillProgress = spring({
                      fps,
                      frame: Math.max(0, frame - (17 + i * 3)),
                      config: { damping: 12, mass: 0.3, stiffness: 150 },
                    });
                    return (
                      <div
                        key={s.name}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 5,
                          padding: "3px 8px",
                          borderRadius: 6,
                          backgroundColor: theme.colors.card,
                          border: `1px solid ${theme.colors.border}`,
                          fontSize: 10,
                          opacity: interpolate(pillProgress, [0, 0.4], [0, 1], {
                            extrapolateRight: "clamp",
                          }),
                          transform: `translateX(${interpolate(pillProgress, [0, 1], [15, 0])}px) scale(${interpolate(pillProgress, [0, 0.5, 1], [0.8, 1.05, 1])})`,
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
                            fontWeight: 600,
                            color: theme.colors.foreground,
                          }}
                        >
                          {s.name}
                        </span>
                        <span style={{ color: theme.colors.mutedForeground }}>
                          {s.time}
                        </span>
                      </div>
                    );
                  })}
                </div>
              );
            })()}

            {/* Bookings table */}
            <div
              style={{
                backgroundColor: theme.colors.card,
                borderRadius: theme.radius,
                border: `1px solid ${theme.colors.border}`,
                boxShadow: theme.shadow.sm,
                overflow: "hidden",
                flex: 1,
              }}
            >
              {/* Table header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "8px 12px",
                  borderBottom: `1px solid ${theme.colors.border}`,
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: 6 }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: theme.colors.foreground,
                    }}
                  >
                    Bokningar
                  </span>
                  {/* Animated count badge */}
                  {(() => {
                    const countBounce =
                      showNewRow
                        ? spring({
                            fps,
                            frame: Math.max(0, frame - newRowFrame),
                            config: {
                              damping: 8,
                              mass: 0.3,
                              stiffness: 200,
                            },
                          })
                        : 0;
                    return (
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 18,
                          height: 18,
                          borderRadius: 999,
                          backgroundColor:
                            showNewRow && frame < newRowFrame + 20
                              ? theme.colors.primary
                              : theme.colors.muted,
                          fontSize: 10,
                          fontWeight: 600,
                          color:
                            showNewRow && frame < newRowFrame + 20
                              ? theme.colors.primaryForeground
                              : theme.colors.mutedForeground,
                          transform: `scale(${showNewRow ? interpolate(countBounce, [0, 0.5, 1], [1, 1.3, 1]) : 1})`,
                        }}
                      >
                        {bookingCount}
                      </span>
                    );
                  })()}
                </div>
              </div>

              {/* Column headers */}
              <div
                style={{
                  display: "flex",
                  padding: "5px 12px",
                  borderBottom: `1px solid ${theme.colors.border}`,
                  backgroundColor: theme.colors.muted,
                }}
              >
                {COLUMNS.map((col) => (
                  <div
                    key={col.label}
                    style={{
                      width: col.width,
                      fontSize: 9,
                      fontWeight: 500,
                      color: theme.colors.mutedForeground,
                      textTransform: "uppercase",
                      letterSpacing: 0.3,
                    }}
                  >
                    {col.label}
                  </div>
                ))}
              </div>

              {/* Rows — staggered cascade */}
              {BOOKINGS.map((booking, i) => {
                const rowDelay = 18 + i * 4;
                const rowProgress = spring({
                  fps,
                  frame: Math.max(0, frame - rowDelay),
                  config: { damping: 14, mass: 0.4 },
                });
                const badgeDelay = 30 + i * 3;
                const badgeProgress = spring({
                  fps,
                  frame: Math.max(0, frame - badgeDelay),
                  config: { damping: 10, mass: 0.3, stiffness: 150 },
                });

                // Checkboxes animate at staggered times
                const checkStartFrame = 42 + i * 3;

                return (
                  <div
                    key={booking.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      padding: "6px 12px",
                      borderBottom: `1px solid ${theme.colors.border}`,
                      fontSize: 10,
                      color: theme.colors.foreground,
                      opacity: interpolate(rowProgress, [0, 0.4], [0, 1], {
                        extrapolateRight: "clamp",
                      }),
                      transform: `translateX(${interpolate(rowProgress, [0, 1], [40, 0])}px)`,
                    }}
                  >
                    {/* Start checkbox */}
                    <div
                      style={{
                        width: COLUMNS[0].width,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <AnimatedCheckbox
                        checked={booking.started}
                        checkFrame={checkStartFrame}
                      />
                    </div>
                    {/* End checkbox */}
                    <div
                      style={{
                        width: COLUMNS[1].width,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <AnimatedCheckbox
                        checked={booking.ended}
                        checkFrame={checkStartFrame + 2}
                      />
                    </div>
                    {/* Name */}
                    <div
                      style={{
                        width: COLUMNS[2].width,
                        fontWeight: 500,
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      {booking.name}
                      {booking.hasComment && (
                        <MessageCircle
                          size={10}
                          color={theme.colors.mutedForeground}
                        />
                      )}
                    </div>
                    {/* Time */}
                    <div
                      style={{
                        width: COLUMNS[3].width,
                        color: theme.colors.mutedForeground,
                        fontSize: 10,
                      }}
                    >
                      {booking.time}
                    </div>
                    {/* Experience with color dot */}
                    <div
                      style={{
                        width: COLUMNS[4].width,
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <div
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          backgroundColor: booking.experienceColor,
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ fontSize: 10 }}>
                        {booking.experience}
                      </span>
                      <span
                        style={{
                          fontSize: 9,
                          color: theme.colors.mutedForeground,
                        }}
                      >
                        {booking.participants}
                      </span>
                    </div>
                    {/* Products */}
                    <div
                      style={{
                        width: COLUMNS[5].width,
                        color: theme.colors.mutedForeground,
                        fontSize: 10,
                      }}
                    >
                      {booking.products}
                    </div>
                    {/* Staff */}
                    <div
                      style={{
                        width: COLUMNS[6].width,
                        fontSize: 10,
                        color: theme.colors.foreground,
                        fontWeight: 500,
                      }}
                    >
                      {booking.staff}
                    </div>
                    {/* Payment badge */}
                    <div
                      style={{
                        width: COLUMNS[7].width,
                        transform: `scale(${interpolate(badgeProgress, [0, 1], [0, 1])})`,
                        opacity: interpolate(badgeProgress, [0, 0.5], [0, 1], {
                          extrapolateRight: "clamp",
                        }),
                      }}
                    >
                      <StatusBadge
                        label={booking.payment}
                        variant={booking.paymentVariant}
                        fontSize={9}
                      />
                    </div>
                    {/* Status badge */}
                    <div
                      style={{
                        width: COLUMNS[8].width,
                        transform: `scale(${interpolate(badgeProgress, [0, 1], [0, 1])})`,
                        opacity: interpolate(badgeProgress, [0, 0.5], [0, 1], {
                          extrapolateRight: "clamp",
                        }),
                      }}
                    >
                      <StatusBadge
                        label={booking.status}
                        variant={booking.statusVariant}
                        fontSize={9}
                      />
                    </div>
                  </div>
                );
              })}

              {/* New booking row with glow */}
              {showNewRow && (
                <div
                  style={{
                    position: "relative",
                    overflow: "visible",
                  }}
                >
                  {/* Glow behind row */}
                  <div
                    style={{
                      position: "absolute",
                      inset: -2,
                      borderRadius: 6,
                      boxShadow: `0 0 20px rgba(15, 255, 161, ${glowOpacity})`,
                      pointerEvents: "none",
                    }}
                  />
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      padding: "6px 12px",
                      borderBottom: `1px solid ${theme.colors.border}`,
                      fontSize: 10,
                      color: theme.colors.foreground,
                      opacity: interpolate(newRowProgress, [0, 0.4], [0, 1], {
                        extrapolateRight: "clamp",
                      }),
                      transform: `translateY(${interpolate(newRowProgress, [0, 1], [20, 0])}px)`,
                      backgroundColor: `rgba(15, 255, 161, ${flashOpacity})`,
                      borderRadius: 4,
                    }}
                  >
                    <div
                      style={{
                        width: COLUMNS[0].width,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Square
                        size={14}
                        color={theme.colors.border}
                        strokeWidth={1.5}
                      />
                    </div>
                    <div
                      style={{
                        width: COLUMNS[1].width,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Square
                        size={14}
                        color={theme.colors.border}
                        strokeWidth={1.5}
                      />
                    </div>
                    <div
                      style={{
                        width: COLUMNS[2].width,
                        fontWeight: 600,
                      }}
                    >
                      {NEW_BOOKING.name}
                    </div>
                    <div
                      style={{
                        width: COLUMNS[3].width,
                        color: theme.colors.mutedForeground,
                        fontSize: 10,
                      }}
                    >
                      {NEW_BOOKING.time}
                    </div>
                    <div
                      style={{
                        width: COLUMNS[4].width,
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <div
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          backgroundColor: NEW_BOOKING.experienceColor,
                          flexShrink: 0,
                        }}
                      />
                      <span>{NEW_BOOKING.experience}</span>
                      <span
                        style={{
                          fontSize: 9,
                          color: theme.colors.mutedForeground,
                        }}
                      >
                        {NEW_BOOKING.participants}
                      </span>
                    </div>
                    <div
                      style={{
                        width: COLUMNS[5].width,
                        color: theme.colors.mutedForeground,
                        fontSize: 10,
                      }}
                    >
                      {NEW_BOOKING.products}
                    </div>
                    <div
                      style={{
                        width: COLUMNS[6].width,
                        fontSize: 10,
                        color: theme.colors.mutedForeground,
                      }}
                    >
                      {NEW_BOOKING.staff}
                    </div>
                    <div style={{ width: COLUMNS[7].width }}>
                      <StatusBadge
                        label={NEW_BOOKING.payment}
                        variant={NEW_BOOKING.paymentVariant}
                        fontSize={9}
                      />
                    </div>
                    <div style={{ width: COLUMNS[8].width }}>
                      <StatusBadge
                        label={NEW_BOOKING.status}
                        variant={NEW_BOOKING.statusVariant}
                        fontSize={9}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Metric cards with breathing glow */}
            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              {[
                {
                  label: "Bokningar denna dag",
                  value: bookingCount,
                  suffix: "",
                  icon: "📋",
                },
                {
                  label: "Kommande bokningar",
                  value: 23,
                  suffix: "",
                  icon: "📅",
                },
                {
                  label: "Försäljning denna dag",
                  value: showNewRow ? 18088 : 17188,
                  suffix: " kr",
                  icon: "💰",
                },
              ].map((metric, i) => {
                const mDelay = metricsFrame + i * 6;
                const mProgress = spring({
                  fps,
                  frame: Math.max(0, frame - mDelay),
                  config: { damping: 14, mass: 0.5 },
                });
                return (
                  <div
                    key={metric.label}
                    style={{
                      flex: 1,
                      padding: "10px 12px",
                      borderRadius: theme.radius,
                      backgroundColor: theme.colors.card,
                      border: `1px solid ${theme.colors.border}`,
                      boxShadow: theme.shadow.sm,
                      opacity: interpolate(mProgress, [0, 0.4], [0, 1], {
                        extrapolateRight: "clamp",
                      }),
                      transform: `translateY(${interpolate(mProgress, [0, 1], [20, 0])}px) scale(${breathe})`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 9,
                          color: theme.colors.mutedForeground,
                          marginBottom: 2,
                        }}
                      >
                        {metric.label}
                      </div>
                      <span style={{ fontSize: 12 }}>{metric.icon}</span>
                    </div>
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 700,
                        color: theme.colors.foreground,
                      }}
                    >
                      <AnimatedNumber
                        value={metric.value}
                        startFrame={mDelay}
                        suffix={metric.suffix}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Notification toast with bell shake */}
            {frame >= toastEnter && (
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 14px",
                  borderRadius: theme.radius,
                  backgroundColor: theme.colors.card,
                  border: `1px solid ${theme.colors.primary}`,
                  boxShadow: `0 4px 20px rgba(15, 255, 161, 0.2), ${theme.shadow.lg}`,
                  opacity:
                    interpolate(toastProgress, [0, 0.5], [0, 1], {
                      extrapolateRight: "clamp",
                    }) * toastDismiss,
                  transform: `translateY(${interpolate(toastProgress, [0, 1], [-30, 0])}px) scale(${interpolate(toastProgress, [0, 0.5, 1], [0.9, 1.03, 1])})`,
                  zIndex: 50,
                }}
              >
                <div
                  style={{
                    transform: `rotate(${bellShake}deg)`,
                    transformOrigin: "top center",
                  }}
                >
                  <Bell size={16} color={theme.colors.primary} />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: theme.colors.foreground,
                    }}
                  >
                    Ny bokning!
                  </div>
                  <div
                    style={{
                      fontSize: 9,
                      color: theme.colors.mutedForeground,
                    }}
                  >
                    Anna Lindqvist · Kanottur i skärgården
                  </div>
                </div>
                <X size={12} color={theme.colors.mutedForeground} />
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
