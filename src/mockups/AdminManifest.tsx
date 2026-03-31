import React from "react";
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { theme } from "../theme";
import { StatusBadge } from "../components/StatusBadge";

interface BookingRow {
  name: string;
  time: string;
  experience: string;
  participants: string;
  products: string;
  payment: "Betald" | "Obetald" | "Faktura";
  status: "Bekräftad" | "Pågående";
  isNew?: boolean;
}

const EXISTING_BOOKINGS: BookingRow[] = [
  {
    name: "Erik Johansson",
    time: "09:00 – 12:00",
    experience: "Guidad vandring",
    participants: "4 pers",
    products: "–",
    payment: "Betald",
    status: "Pågående",
  },
  {
    name: "Maria Svensson",
    time: "10:00 – 14:00",
    experience: "Kanottur i skärgården",
    participants: "3 pers",
    products: "3× Kanot",
    payment: "Betald",
    status: "Bekräftad",
  },
];

const NEW_BOOKING: BookingRow = {
  name: "Anna Lindqvist",
  time: "10:30 – 13:30",
  experience: "Kanottur i skärgården",
  participants: "2 pers",
  products: "2× Kanot",
  payment: "Betald",
  status: "Bekräftad",
  isNew: true,
};

const COLUMNS = [
  { label: "Namn", width: 140 },
  { label: "Tid", width: 110 },
  { label: "Upplevelse", width: 160 },
  { label: "Produkter", width: 100 },
  { label: "Betalning", width: 90 },
  { label: "Status", width: 90 },
];

const TableRow: React.FC<{
  booking: BookingRow;
  isNew?: boolean;
  newRowFrame: number;
}> = ({ booking, isNew, newRowFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let rowOpacity = 1;
  let rowTranslateY = 0;
  let bgFlash = "transparent";

  if (isNew) {
    const progress = spring({
      fps,
      frame: Math.max(0, frame - newRowFrame),
      config: { damping: 14, mass: 0.5 },
    });
    rowOpacity = interpolate(progress, [0, 0.4], [0, 1], {
      extrapolateRight: "clamp",
    });
    rowTranslateY = interpolate(progress, [0, 1], [20, 0]);

    // Green flash that fades
    const flashOpacity = interpolate(
      frame,
      [newRowFrame + 5, newRowFrame + 12, newRowFrame + 35],
      [0, 0.25, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    bgFlash = `rgba(15, 255, 161, ${flashOpacity})`;
  }

  const paymentVariant =
    booking.payment === "Betald"
      ? "success"
      : booking.payment === "Faktura"
        ? "warning"
        : ("destructive" as const);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "10px 12px",
        borderBottom: `1px solid ${theme.colors.border}`,
        fontSize: 12,
        color: theme.colors.foreground,
        opacity: rowOpacity,
        transform: `translateY(${rowTranslateY}px)`,
        backgroundColor: bgFlash,
        borderRadius: isNew ? 6 : 0,
      }}
    >
      <div style={{ width: COLUMNS[0].width, fontWeight: 500 }}>
        {booking.name}
      </div>
      <div
        style={{
          width: COLUMNS[1].width,
          color: theme.colors.mutedForeground,
        }}
      >
        {booking.time}
      </div>
      <div style={{ width: COLUMNS[2].width }}>
        <span>{booking.experience}</span>
        <span
          style={{
            marginLeft: 6,
            fontSize: 11,
            color: theme.colors.mutedForeground,
          }}
        >
          {booking.participants}
        </span>
      </div>
      <div
        style={{
          width: COLUMNS[3].width,
          color: theme.colors.mutedForeground,
        }}
      >
        {booking.products}
      </div>
      <div style={{ width: COLUMNS[4].width }}>
        <StatusBadge label={booking.payment} variant={paymentVariant} />
      </div>
      <div style={{ width: COLUMNS[5].width }}>
        <StatusBadge
          label={booking.status}
          variant={booking.status === "Pågående" ? "default" : "muted"}
        />
      </div>
    </div>
  );
};

export const AdminManifest: React.FC<{
  newRowFrame: number;
  metricsFrame: number;
  fontSans: string;
}> = ({ newRowFrame, metricsFrame, fontSans }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const showNewRow = frame >= newRowFrame;

  // Metrics animation
  const metrics = [
    { label: "Bokningar denna dag", value: showNewRow ? "4" : "3" },
    { label: "Kommande bokningar", value: "12" },
    { label: "Försäljning denna dag", value: showNewRow ? "4 350 kr" : "3 450 kr" },
  ];

  return (
    <div
      style={{
        flex: 1,
        padding: "24px 28px",
        fontFamily: fontSans,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <h1
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: theme.colors.foreground,
            margin: 0,
          }}
        >
          Manifest
        </h1>
        <p
          style={{
            fontSize: 13,
            color: theme.colors.mutedForeground,
            margin: "4px 0 0",
          }}
        >
          Dagens bokningar och incheckning
        </p>
      </div>

      {/* Date navigation */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 20,
          padding: "10px 16px",
          backgroundColor: theme.colors.card,
          borderRadius: theme.radius,
          border: `1px solid ${theme.colors.border}`,
          boxShadow: theme.shadow.sm,
        }}
      >
        <ChevronLeft size={18} color={theme.colors.mutedForeground} />
        <Calendar size={16} color={theme.colors.mutedForeground} />
        <span
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: theme.colors.foreground,
          }}
        >
          Idag, 15 juli 2026
        </span>
        <ChevronRight size={18} color={theme.colors.mutedForeground} />
        <div
          style={{
            marginLeft: 8,
            padding: "4px 12px",
            borderRadius: 6,
            backgroundColor: theme.colors.muted,
            fontSize: 12,
            color: theme.colors.mutedForeground,
            fontWeight: 500,
          }}
        >
          Idag
        </div>
      </div>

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
            padding: "12px 16px",
            borderBottom: `1px solid ${theme.colors.border}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: theme.colors.foreground,
              }}
            >
              Bokningar
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 22,
                height: 22,
                borderRadius: 999,
                backgroundColor: theme.colors.muted,
                fontSize: 11,
                fontWeight: 600,
                color: theme.colors.mutedForeground,
              }}
            >
              {showNewRow ? "4" : "3"}
            </span>
          </div>
        </div>

        {/* Column headers */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "8px 12px",
            borderBottom: `1px solid ${theme.colors.border}`,
            backgroundColor: theme.colors.muted,
          }}
        >
          {COLUMNS.map((col) => (
            <div
              key={col.label}
              style={{
                width: col.width,
                fontSize: 11,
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

        {/* Existing rows */}
        {EXISTING_BOOKINGS.map((booking) => (
          <TableRow
            key={booking.name}
            booking={booking}
            newRowFrame={newRowFrame}
          />
        ))}

        {/* New booking row */}
        {showNewRow && (
          <TableRow
            booking={NEW_BOOKING}
            isNew
            newRowFrame={newRowFrame}
          />
        )}
      </div>

      {/* Metric cards */}
      <div
        style={{
          display: "flex",
          gap: 16,
          marginTop: 16,
        }}
      >
        {metrics.map((metric, i) => {
          const metricProgress = spring({
            fps,
            frame: Math.max(0, frame - (metricsFrame + i * 6)),
            config: { damping: 14, mass: 0.5 },
          });
          return (
            <div
              key={metric.label}
              style={{
                flex: 1,
                padding: "14px 16px",
                borderRadius: theme.radius,
                backgroundColor: theme.colors.card,
                border: `1px solid ${theme.colors.border}`,
                boxShadow: theme.shadow.sm,
                opacity: interpolate(metricProgress, [0, 0.4], [0, 1], {
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(metricProgress, [0, 1], [15, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: theme.colors.mutedForeground,
                  marginBottom: 4,
                }}
              >
                {metric.label}
              </div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: theme.colors.foreground,
                }}
              >
                {metric.value}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
