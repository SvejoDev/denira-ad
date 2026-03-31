import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";
import { Gift, Percent, Check, Copy } from "lucide-react";
import { theme } from "../theme";
import { BrandBackground } from "../components/BrandBackground";
import { SceneLabel } from "../components/SceneLabel";
import { FloatingCard } from "../components/FloatingCard";
import { StatusBadge } from "../components/StatusBadge";

/**
 * Scene 3: Vouchers (120 frames = 4 seconds)
 *
 * Left side: Customer buying a gift card (widget mockup)
 * Right side: Admin seeing gift cards + discount codes
 *
 * Timeline:
 * 0-20:   Scene fades in, label appears
 * 10-35:  Left panel (customer gift card) slides in
 * 25-45:  Right panel (admin voucher list) slides in
 * 45-60:  Gift card "purchased" animation - checkmark
 * 60-80:  Discount code row highlights
 * 80-105: Hold
 * 105-120: Fade out
 */

const GiftCardMockup: React.FC<{ fontSans: string }> = ({ fontSans }) => {
  const frame = useCurrentFrame();

  // Purchase animation at frame 45
  const purchased = frame >= 45;
  const checkProgress = interpolate(frame, [45, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 320,
        padding: 20,
        borderRadius: theme.radius,
        backgroundColor: theme.colors.card,
        border: `1px solid ${theme.colors.border}`,
        boxShadow: theme.shadow.lg,
        fontFamily: fontSans,
      }}
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 500,
          color: theme.colors.mutedForeground,
          textTransform: "uppercase",
          letterSpacing: 0.5,
          marginBottom: 12,
        }}
      >
        Kundens vy
      </div>

      {/* Gift card visual */}
      <div
        style={{
          background: `linear-gradient(135deg, ${theme.colors.primary} 0%, #0ad088 100%)`,
          borderRadius: 12,
          padding: 20,
          marginBottom: 16,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circle */}
        <div
          style={{
            position: "absolute",
            top: -20,
            right: -20,
            width: 80,
            height: 80,
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.15)",
          }}
        />
        <Gift size={24} color={theme.colors.primaryForeground} />
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: theme.colors.primaryForeground,
            marginTop: 12,
          }}
        >
          Presentkort
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: theme.colors.primaryForeground,
            marginTop: 4,
          }}
        >
          500 kr
        </div>
        <div
          style={{
            fontSize: 11,
            color: "rgba(10, 51, 36, 0.7)",
            marginTop: 6,
          }}
        >
          Giltigt i 12 månader
        </div>
      </div>

      {/* Purchase state */}
      {purchased ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            padding: "10px 20px",
            borderRadius: theme.radius,
            backgroundColor: "#dcfce7",
            border: "1px solid #bbf7d0",
            fontSize: 14,
            fontWeight: 600,
            color: "#166534",
            opacity: checkProgress,
            transform: `scale(${interpolate(checkProgress, [0, 0.7, 1], [0.8, 1.05, 1])})`,
          }}
        >
          <Check size={18} />
          Köpt! Kod skickad via e-post
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            padding: "10px 20px",
            borderRadius: theme.radius,
            backgroundColor: theme.colors.primary,
            color: theme.colors.primaryForeground,
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          Köp presentkort
        </div>
      )}
    </div>
  );
};

const AdminVouchersMockup: React.FC<{ fontSans: string }> = ({ fontSans }) => {
  const frame = useCurrentFrame();

  // Discount code highlight
  const highlightOpacity = interpolate(
    frame,
    [60, 66, 80, 90],
    [0, 0.2, 0.2, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const giftCards = [
    { code: "ABCD-1234-EFGH", value: "500 kr", status: "Aktiv", used: false },
    { code: "WXYZ-5678-QRST", value: "300 kr", status: "Använd", used: true },
    { code: "MNOP-9012-IJKL", value: "1 000 kr", status: "Aktiv", used: false },
  ];

  const discountCodes = [
    {
      code: "SOMMAR25",
      type: "25%",
      uses: "12/50",
      active: true,
    },
    {
      code: "PADDLA100",
      type: "100 kr",
      uses: "8/20",
      active: true,
    },
    {
      code: "VINTER10",
      type: "10%",
      uses: "50/50",
      active: false,
    },
  ];

  return (
    <div
      style={{
        width: 440,
        borderRadius: theme.radius,
        backgroundColor: theme.colors.card,
        border: `1px solid ${theme.colors.border}`,
        boxShadow: theme.shadow.lg,
        fontFamily: fontSans,
        overflow: "hidden",
      }}
    >
      {/* Tabs */}
      <div
        style={{
          display: "flex",
          borderBottom: `1px solid ${theme.colors.border}`,
        }}
      >
        {["Presentkort", "Rabattkoder"].map((tab, i) => (
          <div
            key={tab}
            style={{
              flex: 1,
              padding: "12px 16px",
              textAlign: "center",
              fontSize: 13,
              fontWeight: i === 0 ? 600 : 400,
              color:
                i === 0
                  ? theme.colors.foreground
                  : theme.colors.mutedForeground,
              borderBottom:
                i === 0
                  ? `2px solid ${theme.colors.primary}`
                  : "2px solid transparent",
            }}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Gift cards list */}
      <div style={{ padding: "12px 16px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: theme.colors.foreground,
            }}
          >
            Presentkort
          </span>
          <span
            style={{
              fontSize: 11,
              color: theme.colors.mutedForeground,
            }}
          >
            3 st
          </span>
        </div>

        {giftCards.map((gc, i) => (
          <div
            key={gc.code}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 10px",
              borderRadius: 8,
              backgroundColor: i === 0 ? "#f0fdf9" : "transparent",
              marginBottom: 4,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Gift
                size={14}
                color={
                  gc.used
                    ? theme.colors.mutedForeground
                    : theme.colors.primary
                }
              />
              <span
                style={{
                  fontSize: 12,
                  fontFamily: "monospace",
                  color: gc.used
                    ? theme.colors.mutedForeground
                    : theme.colors.foreground,
                }}
              >
                {gc.code}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: theme.colors.foreground,
                }}
              >
                {gc.value}
              </span>
              <StatusBadge
                label={gc.status}
                variant={gc.used ? "muted" : "success"}
                fontSize={10}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div
        style={{
          height: 1,
          backgroundColor: theme.colors.border,
          margin: "0 16px",
        }}
      />

      {/* Discount codes */}
      <div style={{ padding: "12px 16px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: theme.colors.foreground,
            }}
          >
            Rabattkoder
          </span>
        </div>

        {discountCodes.map((dc, i) => (
          <div
            key={dc.code}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 10px",
              borderRadius: 8,
              backgroundColor:
                i === 0
                  ? `rgba(15, 255, 161, ${highlightOpacity})`
                  : "transparent",
              marginBottom: 4,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Percent
                size={14}
                color={
                  dc.active
                    ? theme.colors.foreground
                    : theme.colors.mutedForeground
                }
              />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: dc.active
                    ? theme.colors.foreground
                    : theme.colors.mutedForeground,
                }}
              >
                {dc.code}
              </span>
              <span
                style={{
                  fontSize: 11,
                  color: theme.colors.mutedForeground,
                }}
              >
                {dc.type}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{ fontSize: 11, color: theme.colors.mutedForeground }}
              >
                {dc.uses}
              </span>
              <StatusBadge
                label={dc.active ? "Aktiv" : "Inaktiv"}
                variant={dc.active ? "success" : "muted"}
                fontSize={10}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Scene3_Vouchers: React.FC<{
  fontSans: string;
}> = ({ fontSans }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Left panel entrance
  const leftProgress = spring({
    fps,
    frame: Math.max(0, frame - 10),
    config: { damping: 14, mass: 0.6 },
  });
  const leftX = interpolate(leftProgress, [0, 1], [-80, 0]);
  const leftOpacity = interpolate(leftProgress, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Right panel entrance
  const rightProgress = spring({
    fps,
    frame: Math.max(0, frame - 25),
    config: { damping: 14, mass: 0.6 },
  });
  const rightX = interpolate(rightProgress, [0, 1], [80, 0]);
  const rightOpacity = interpolate(rightProgress, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Fade out
  const fadeOut = interpolate(frame, [105, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BrandBackground variant="gradient" fadeInDuration={10} />

      <SceneLabel
        text="Presentkort & rabattkoder"
        subtitle="Sälj presentkort och skapa rabatter"
        fontSans={fontSans}
        enterFrame={3}
        exitFrame={105}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
          opacity: fadeOut,
          paddingTop: 40,
        }}
      >
        {/* Left: Customer gift card */}
        <div
          style={{
            opacity: leftOpacity,
            transform: `translateX(${leftX}px)`,
          }}
        >
          <GiftCardMockup fontSans={fontSans} />
        </div>

        {/* Arrow */}
        <div
          style={{
            fontSize: 24,
            color: theme.colors.mutedForeground,
            opacity: interpolate(frame, [35, 45], [0, 0.6], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          →
        </div>

        {/* Right: Admin voucher management */}
        <div
          style={{
            opacity: rightOpacity,
            transform: `translateX(${rightX}px)`,
          }}
        >
          <AdminVouchersMockup fontSans={fontSans} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
