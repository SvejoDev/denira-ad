import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ArrowRight, CalendarDays, FileText, Sparkles, Users } from "lucide-react";
import { BrandBackground } from "../components/BrandBackground";
import { DeniraLogoIcon } from "../components/DeniraLogo";
import { FloatingCard } from "../components/FloatingCard";
import { theme } from "../theme";

const MerchantLanding: React.FC<{ fontSans: string }> = ({ fontSans }) => {
  return (
    <div
      style={{
        width: 980,
        height: 620,
        borderRadius: 28,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.14)",
        boxShadow: "0 32px 80px rgba(7, 23, 18, 0.24)",
        background:
          "linear-gradient(145deg, rgba(17,50,39,0.98) 0%, rgba(23,77,57,0.98) 48%, rgba(239,251,246,0.98) 48.1%, rgba(250,252,250,0.98) 100%)",
        position: "relative",
        fontFamily: fontSans,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 20% 20%, rgba(15,255,161,0.24) 0%, transparent 30%), radial-gradient(circle at 85% 30%, rgba(11,208,136,0.18) 0%, transparent 28%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 40,
          top: 34,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 14,
            backgroundColor: "rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <DeniraLogoIcon size={24} />
        </div>
        <div style={{ color: "#f8fff9", fontSize: 17, fontWeight: 650 }}>
          Archipelago Retreats
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 42,
          top: 42,
          display: "flex",
          gap: 24,
          color: "rgba(245,255,248,0.74)",
          fontSize: 13,
        }}
      >
        {["Upplevelser", "Presentkort", "Om oss", "Kontakt"].map((item) => (
          <div key={item}>{item}</div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 42,
          top: 118,
          width: 420,
          color: "#f7fff9",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 14px",
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.12)",
            fontSize: 12,
            marginBottom: 20,
          }}
        >
          <Sparkles size={14} color={theme.colors.primary} />
          Designad för upplevelseföretag
        </div>

        <h1
          style={{
            fontSize: 60,
            lineHeight: 1.02,
            letterSpacing: -2.6,
            margin: 0,
          }}
        >
          Sälj turer.
          <br />
          Hantera allt.
        </h1>

        <p
          style={{
            margin: "20px 0 0",
            fontSize: 18,
            lineHeight: 1.55,
            color: "rgba(245,255,248,0.72)",
            maxWidth: 360,
          }}
        >
          Bokning på hemsidan, faktura, personalplanering och rapporter i samma
          flöde.
        </p>

        <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
          <div
            style={{
              padding: "14px 18px",
              borderRadius: 16,
              backgroundColor: theme.colors.primary,
              color: theme.colors.primaryForeground,
              fontSize: 14,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 12px 28px rgba(15,255,161,0.2)",
            }}
          >
            Boka upplevelse
            <ArrowRight size={16} />
          </div>
          <div
            style={{
              padding: "14px 18px",
              borderRadius: 16,
              border: "1px solid rgba(255,255,255,0.14)",
              color: "rgba(245,255,248,0.76)",
              fontSize: 14,
            }}
          >
            Se upplägg
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 34,
          top: 108,
          width: 430,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 14,
        }}
      >
        {[
          { title: "Livebokningar", value: "24 idag", icon: <CalendarDays size={18} color={theme.colors.primary} />, dark: true },
          { title: "Faktura", value: "8 obetalda", icon: <FileText size={18} color={theme.colors.warning} /> },
          { title: "Personal", value: "6 på plats", icon: <Users size={18} color="#60a5fa" /> },
          { title: "AI-översätt", value: "SV → EN", icon: <Sparkles size={18} color="#a78bfa" /> },
        ].map((card, index) => (
          <div
            key={card.title}
            style={{
              minHeight: 146,
              borderRadius: 22,
              padding: 18,
              background: card.dark
                ? "linear-gradient(180deg, rgba(13,31,24,0.9) 0%, rgba(19,57,43,0.96) 100%)"
                : "rgba(255,255,255,0.82)",
              color: card.dark ? "#f7fff9" : theme.colors.foreground,
              border: card.dark
                ? "1px solid rgba(255,255,255,0.08)"
                : `1px solid ${theme.colors.border}`,
              boxShadow: "0 18px 45px rgba(15, 23, 42, 0.12)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 14,
                backgroundColor: card.dark ? "rgba(255,255,255,0.08)" : theme.colors.muted,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {card.icon}
            </div>
            <div>
              <div
                style={{
                  fontSize: 13,
                  color: card.dark ? "rgba(247,255,249,0.68)" : theme.colors.mutedForeground,
                  marginBottom: 6,
                }}
              >
                {card.title}
              </div>
              <div style={{ fontSize: 28, fontWeight: 750, letterSpacing: -1.2 }}>
                {card.value}
              </div>
            </div>
            {index === 0 ? (
              <div
                style={{
                  height: 6,
                  borderRadius: 999,
                  background:
                    "linear-gradient(90deg, rgba(15,255,161,0.15) 0%, rgba(15,255,161,0.8) 72%, rgba(255,255,255,0.3) 72%)",
                }}
              />
            ) : null}
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 42,
          bottom: 28,
          right: 42,
          display: "flex",
          gap: 12,
        }}
      >
        {["Widget på hemsidan", "Skapa upplevelser", "Fakturabetalning", "Rapporter i realtid"].map((chip) => (
          <div
            key={chip}
            style={{
              padding: "10px 14px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.68)",
              border: `1px solid ${theme.colors.border}`,
              fontSize: 12,
              color: theme.colors.foreground,
            }}
          >
            {chip}
          </div>
        ))}
      </div>
    </div>
  );
};

export const Scene1_Landing: React.FC<{
  fontSans: string;
  fontSerif: string;
}> = ({ fontSans, fontSerif }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({
    fps,
    frame,
    config: { damping: 16, mass: 0.7 },
  });
  const introOpacity = interpolate(intro, [0, 0.35], [0, 1], {
    extrapolateRight: "clamp",
  });
  const introY = interpolate(intro, [0, 1], [36, 0]);
  const frameScale = interpolate(intro, [0, 1], [0.96, 1], {
    extrapolateRight: "clamp",
  });

  const cardsReveal = interpolate(frame, [18, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const chipsReveal = interpolate(frame, [54, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [126, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BrandBackground variant="gradient" fadeInDuration={10} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(15,255,161,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15,255,161,0.04) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          opacity: 0.5,
        }}
      />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          opacity: introOpacity * fadeOut,
          transform: `translateY(${introY}px) scale(${frameScale})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 96,
            top: 72,
            width: 420,
            zIndex: 3,
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: 650,
              letterSpacing: 2,
              color: theme.colors.primaryDark,
              textTransform: "uppercase",
              fontFamily: fontSans,
              marginBottom: 18,
            }}
          >
            denira.io
          </div>
          <div
            style={{
              fontSize: 78,
              lineHeight: 0.95,
              letterSpacing: -3,
              color: theme.colors.foreground,
              fontFamily: fontSerif,
              marginBottom: 16,
            }}
          >
            Bokningar som
            <br />
            faktiskt flyter.
          </div>
          <div
            style={{
              fontSize: 20,
              lineHeight: 1.45,
              maxWidth: 360,
              color: theme.colors.mutedForeground,
              fontFamily: fontSans,
            }}
          >
            Bygg upplevelser, ta betalt med faktura eller kort, planera personal
            och följ rapporterna utan extra system.
          </div>
        </div>

        <div
          style={{
            opacity: cardsReveal,
            transform: `translateX(${interpolate(cardsReveal, [0, 1], [36, 0])}px)`,
          }}
        >
          <MerchantLanding fontSans={fontSans} />
        </div>

        <div
          style={{
            position: "absolute",
            left: 118,
            bottom: 78,
            display: "flex",
            gap: 14,
            opacity: chipsReveal * fadeOut,
            transform: `translateY(${interpolate(chipsReveal, [0, 1], [16, 0])}px)`,
          }}
        >
          {[
            "Från hemsida till kassa",
            "AI-översättningar",
            "Personal & rapporter",
          ].map((label) => (
            <FloatingCard
              key={label}
              padding={14}
              shadow="md"
              style={{
                borderRadius: 16,
                backgroundColor: "rgba(255,255,255,0.88)",
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: theme.colors.foreground,
                  fontFamily: fontSans,
                }}
              >
                {label}
              </div>
            </FloatingCard>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
