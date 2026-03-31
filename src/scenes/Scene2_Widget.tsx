import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Check, CreditCard, ShoppingCart, Sparkles } from "lucide-react";
import { AnimatedCursor } from "../components/AnimatedCursor";
import { BrandBackground } from "../components/BrandBackground";
import { SceneLabel } from "../components/SceneLabel";
import { WidgetBookingModal } from "../mockups/WidgetBookingModal";
import { WidgetExperienceList } from "../mockups/WidgetExperienceList";
import { theme } from "../theme";

const MerchantPage: React.FC<{ fontSans: string }> = ({ fontSans }) => {
  return (
    <div
      style={{
        width: 1180,
        height: 680,
        borderRadius: 28,
        overflow: "hidden",
        background:
          "linear-gradient(150deg, rgba(17,50,39,0.98) 0%, rgba(25,87,64,0.98) 45%, rgba(250,252,250,0.98) 45.3%, rgba(250,252,250,0.98) 100%)",
        boxShadow: "0 30px 80px rgba(7, 23, 18, 0.18)",
        fontFamily: fontSans,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 15% 20%, rgba(15,255,161,0.2) 0%, transparent 26%), radial-gradient(circle at 78% 26%, rgba(96,165,250,0.16) 0%, transparent 22%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 44,
          top: 42,
          color: "#f7fff9",
        }}
      >
        <div style={{ fontSize: 14, letterSpacing: 1.8, textTransform: "uppercase", color: "rgba(247,255,249,0.68)" }}>
          Archipelago Retreats
        </div>
        <div style={{ fontSize: 62, lineHeight: 1, letterSpacing: -2.4, fontWeight: 760, marginTop: 18 }}>
          Boka på hemsidan
          <br />
          utan extra steg.
        </div>
        <div style={{ fontSize: 18, lineHeight: 1.55, maxWidth: 360, color: "rgba(247,255,249,0.74)", marginTop: 18 }}>
          Kunden väljer upplevelse, tid och betalning direkt i er widget.
        </div>

        <div
          style={{
            marginTop: 28,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            height: 52,
            padding: "0 22px",
            borderRadius: 18,
            backgroundColor: theme.colors.primary,
            color: theme.colors.primaryForeground,
            fontSize: 14,
            fontWeight: 760,
          }}
        >
          Boka upplevelse
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 42,
          top: 108,
          width: 390,
          padding: 18,
          borderRadius: 24,
          backgroundColor: "rgba(255,255,255,0.76)",
          backdropFilter: "blur(18px)",
          border: `1px solid ${theme.colors.border}`,
          boxShadow: theme.shadow.lg,
        }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
          {[
            { label: "Bokningar idag", value: "24" },
            { label: "Presentkort", value: "Aktivt" },
            { label: "Språk", value: "SV / EN" },
            { label: "Checkout", value: "Kort · Swish" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                padding: "12px 14px",
                borderRadius: 16,
                backgroundColor: item.value === "24" ? "#f0fdf9" : theme.colors.card,
                border: `1px solid ${item.value === "24" ? theme.colors.primary : theme.colors.border}`,
              }}
            >
              <div style={{ fontSize: 11, color: theme.colors.mutedForeground }}>{item.label}</div>
              <div style={{ fontSize: 18, fontWeight: 760, color: theme.colors.foreground, marginTop: 4 }}>
                {item.value}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            height: 190,
            borderRadius: 20,
            background:
              "linear-gradient(160deg, rgba(59,130,246,0.34) 0%, rgba(34,197,94,0.24) 100%)",
            display: "flex",
            alignItems: "flex-end",
            padding: 16,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              padding: "8px 12px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.84)",
              fontSize: 12,
              fontWeight: 700,
              color: theme.colors.foreground,
            }}
          >
            Kajak & fika i solnedgång
          </div>
        </div>
      </div>
    </div>
  );
};

const CheckoutCard: React.FC<{ fontSans: string; confirmed: boolean }> = ({
  fontSans,
  confirmed,
}) => {
  return (
    <div
      style={{
        width: 420,
        borderRadius: 24,
        backgroundColor: theme.colors.card,
        border: `1px solid ${theme.colors.border}`,
        boxShadow: theme.shadow.lg,
        padding: 20,
        fontFamily: fontSans,
      }}
    >
      <div style={{ fontSize: 18, fontWeight: 760, color: theme.colors.foreground, marginBottom: 10 }}>
        Checkout
      </div>
      <div
        style={{
          padding: 14,
          borderRadius: 16,
          backgroundColor: "#f0fdf9",
          border: "1px solid #d1fae5",
          marginBottom: 12,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700, color: theme.colors.foreground }}>
          <span>Kajaktur · 2 vuxna</span>
          <span>1 390 kr</span>
        </div>
        <div style={{ fontSize: 12, color: theme.colors.mutedForeground, marginTop: 6 }}>
          15 juli 2026 · 10:30
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
        {["Anna Lindström", "anna@archipelago.se", "070-123 45 67"].map((field) => (
          <div
            key={field}
            style={{
              height: 42,
              borderRadius: 12,
              border: `1px solid ${theme.colors.border}`,
              padding: "0 12px",
              display: "flex",
              alignItems: "center",
              fontSize: 13,
              color: theme.colors.foreground,
            }}
          >
            {field}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 14 }}>
        {[
          { label: "Kortbetalning", active: true, icon: <CreditCard size={16} color={theme.colors.foreground} /> },
          { label: "Swish", active: false, icon: <Sparkles size={16} color={theme.colors.mutedForeground} /> },
        ].map((method) => (
          <div
            key={method.label}
            style={{
              height: 46,
              borderRadius: 14,
              border: `1px solid ${method.active ? theme.colors.primary : theme.colors.border}`,
              backgroundColor: method.active ? "#f0fdf9" : theme.colors.card,
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "0 12px",
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                border: `2px solid ${method.active ? theme.colors.primary : theme.colors.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {method.active ? (
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: theme.colors.primary,
                  }}
                />
              ) : null}
            </div>
            {method.icon}
            <span style={{ fontSize: 13, fontWeight: 600, color: theme.colors.foreground }}>
              {method.label}
            </span>
          </div>
        ))}
      </div>

      <div
        style={{
          height: 50,
          borderRadius: 16,
          backgroundColor: confirmed ? theme.colors.success : theme.colors.primary,
          color: confirmed ? "#fff" : theme.colors.primaryForeground,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          fontSize: 14,
          fontWeight: 760,
        }}
      >
        {confirmed ? (
          <>
            <Check size={18} />
            Bokningen är klar
          </>
        ) : (
          "Betala 1 390 kr"
        )}
      </div>
    </div>
  );
};

export const Scene2_Widget: React.FC<{ fontSans: string }> = ({ fontSans }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const websiteProgress = spring({
    fps,
    frame,
    config: { damping: 15, mass: 0.7 },
  });
  const widgetProgress = spring({
    fps,
    frame: Math.max(0, frame - 48),
    config: { damping: 14, mass: 0.65 },
  });
  const checkoutProgress = spring({
    fps,
    frame: Math.max(0, frame - 164),
    config: { damping: 14, mass: 0.65 },
  });

  const showModal = frame >= 96;
  const showCheckout = frame >= 164;
  const confirmed = frame >= 206;
  const clickWebsite = interpolate(frame, [30, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clickExperience = interpolate(frame, [82, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clickCheckout = interpolate(frame, [200, 208], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [220, 240], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BrandBackground variant="light" fadeInDuration={8} />
      {frame < 48 ? (
        <SceneLabel
          text="Widget på hemsidan"
          subtitle="Kunden startar bokningen där trafiken redan finns"
          fontSans={fontSans}
          enterFrame={4}
          exitFrame={38}
        />
      ) : frame < 164 ? (
        <SceneLabel
          text="Bokningsflöde"
          subtitle="Välj upplevelse, datum och tid på några sekunder"
          fontSans={fontSans}
          enterFrame={54}
          exitFrame={154}
        />
      ) : (
        <SceneLabel
          text="Checkout"
          subtitle="Smidig betalning utan att lämna flödet"
          fontSans={fontSans}
          enterFrame={170}
          exitFrame={214}
        />
      )}

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 34,
          opacity: fadeOut,
        }}
      >
        <div
          style={{
            opacity:
              interpolate(websiteProgress, [0, 0.35], [0, 1], {
                extrapolateRight: "clamp",
              }) *
              interpolate(frame, [0, 80], [1, 0.45], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }) *
              fadeOut,
            transform: `translateY(${interpolate(websiteProgress, [0, 1], [28, 0])}px) scale(${interpolate(
              frame,
              [48, 80],
              [1, 0.94],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            )})`,
            filter: `blur(${interpolate(frame, [48, 80], [0, 4], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px)`,
          }}
        >
          <MerchantPage fontSans={fontSans} />
        </div>

        <div
          style={{
            position: "absolute",
            left: 765,
            top: 156,
            transform: `translateY(${interpolate(widgetProgress, [0, 1], [420, 0])}px)`,
            opacity: interpolate(widgetProgress, [0, 0.3], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              width: 410,
              borderRadius: 28,
              backgroundColor: "rgba(255,255,255,0.96)",
              border: `1px solid ${theme.colors.border}`,
              boxShadow: theme.shadow.xl,
              padding: 20,
              overflow: "hidden",
            }}
          >
            {!showModal ? (
              <WidgetExperienceList tapFrame={82} fontSans={fontSans} />
            ) : (
              <WidgetBookingModal
                calendarAppearFrame={98}
                dateSelectFrame={114}
                timeAppearFrame={124}
                timeSelectFrame={140}
                fontSans={fontSans}
              />
            )}

            <div
              style={{
                marginTop: 14,
                height: 48,
                borderRadius: 16,
                backgroundColor: frame >= 150 ? theme.colors.primary : theme.colors.muted,
                color: frame >= 150 ? theme.colors.primaryForeground : theme.colors.mutedForeground,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                fontSize: 14,
                fontWeight: 760,
              }}
            >
              <ShoppingCart size={16} />
              {frame >= 150 ? "Gå till checkout" : "Lägg i kundvagn"}
            </div>
          </div>
        </div>

        {showCheckout ? (
          <div
            style={{
              position: "absolute",
              right: 180,
              top: 176,
              transform: `translateX(${interpolate(checkoutProgress, [0, 1], [460, 0])}px)`,
              opacity: interpolate(checkoutProgress, [0, 0.35], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            <CheckoutCard fontSans={fontSans} confirmed={confirmed} />
          </div>
        ) : null}

        <AnimatedCursor
          x={372}
          y={384}
          click={clickWebsite}
          opacity={frame >= 24 && frame < 50 ? 1 : 0}
        />
        <AnimatedCursor
          x={1126}
          y={296}
          click={clickExperience}
          opacity={frame >= 74 && frame < 106 ? 1 : 0}
        />
        <AnimatedCursor
          x={1560}
          y={716}
          click={clickCheckout}
          opacity={frame >= 192 ? 1 : 0}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
