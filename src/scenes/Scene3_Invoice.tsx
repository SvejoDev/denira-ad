import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Building2, Check, Circle, CreditCard, FileText, ReceiptText } from "lucide-react";
import { AnimatedCursor } from "../components/AnimatedCursor";
import { BrandBackground } from "../components/BrandBackground";
import { SceneLabel } from "../components/SceneLabel";
import { StatusBadge } from "../components/StatusBadge";
import { theme } from "../theme";

const RowField: React.FC<{ label: string; value: string; subtle?: boolean }> = ({
  label,
  value,
  subtle = false,
}) => (
  <div
    style={{
      padding: "10px 12px",
      borderRadius: 12,
      border: `1px solid ${theme.colors.border}`,
      backgroundColor: subtle ? theme.colors.muted : theme.colors.card,
      display: "flex",
      flexDirection: "column",
      gap: 4,
    }}
  >
    <span style={{ fontSize: 11, color: theme.colors.mutedForeground }}>{label}</span>
    <span style={{ fontSize: 13, fontWeight: 600, color: theme.colors.foreground }}>{value}</span>
  </div>
);

export const Scene3_Invoice: React.FC<{ fontSans: string }> = ({ fontSans }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftProgress = spring({
    fps,
    frame,
    config: { damping: 15, mass: 0.7 },
  });
  const rightProgress = spring({
    fps,
    frame: Math.max(0, frame - 10),
    config: { damping: 15, mass: 0.7 },
  });
  const invoiceSelected = frame >= 44;
  const markedPaid = frame >= 112;
  const clickInvoice = interpolate(frame, [38, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clickPaid = interpolate(frame, [108, 116], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [158, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <BrandBackground variant="light" fadeInDuration={10} />
      <SceneLabel
        text="Faktura"
        subtitle="Låt kunder boka nu och betala enligt ert flöde"
        fontSans={fontSans}
        enterFrame={4}
        exitFrame={152}
      />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          opacity: fadeOut,
          fontFamily: fontSans,
          paddingTop: 30,
        }}
      >
        <div style={{ display: "flex", gap: 26 }}>
          <div
            style={{
              width: 600,
              borderRadius: 24,
              backgroundColor: theme.colors.card,
              border: `1px solid ${theme.colors.border}`,
              boxShadow: theme.shadow.xl,
              padding: 24,
              opacity: interpolate(leftProgress, [0, 0.3], [0, 1], {
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(leftProgress, [0, 1], [24, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
              <div>
                <div style={{ fontSize: 22, fontWeight: 750, color: theme.colors.foreground }}>
                  Checkout
                </div>
                <div style={{ fontSize: 13, color: theme.colors.mutedForeground, marginTop: 4 }}>
                  Företagskund väljer faktura vid bokning
                </div>
              </div>
              <StatusBadge label="2 platser" variant="default" />
            </div>

            <div
              style={{
                padding: 16,
                borderRadius: 18,
                backgroundColor: "#f0fdf9",
                border: "1px solid #d1fae5",
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 14, color: theme.colors.foreground, fontWeight: 700 }}>
                Kajaktur med guide
              </div>
              <div style={{ fontSize: 12, color: theme.colors.mutedForeground, marginTop: 6 }}>
                15 juli 2026 · 10:30 · 6 deltagare
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
                <span style={{ fontSize: 12, color: theme.colors.mutedForeground }}>Totalt</span>
                <span style={{ fontSize: 24, fontWeight: 750, color: theme.colors.foreground }}>
                  6 900 kr
                </span>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
              <RowField label="Kontaktperson" value="Sofia Lindström" />
              <RowField label="E-post" value="sofia@hotelarchipelago.se" />
              <RowField label="Företag" value="Hotel Archipelago AB" subtle={invoiceSelected} />
              <RowField label="Org.nr" value="559123-4567" subtle={invoiceSelected} />
            </div>

            <div style={{ fontSize: 13, fontWeight: 700, color: theme.colors.foreground, marginBottom: 10 }}>
              Betalningsmetod
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                {
                  icon: <CreditCard size={18} color={theme.colors.mutedForeground} />,
                  label: "Kortbetalning",
                  active: !invoiceSelected,
                },
                {
                  icon: <FileText size={18} color={invoiceSelected ? theme.colors.warning : theme.colors.mutedForeground} />,
                  label: "Faktura 30 dagar",
                  active: invoiceSelected,
                },
              ].map((option, index) => (
                <div
                  key={option.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 14px",
                    borderRadius: 16,
                    border: `1px solid ${option.active ? theme.colors.primary : theme.colors.border}`,
                    backgroundColor: option.active ? "#f0fdf9" : theme.colors.card,
                    transform:
                      index === 1 && option.active
                        ? `scale(${interpolate(clickInvoice, [0, 0.4, 1], [1, 0.98, 1])})`
                        : undefined,
                  }}
                >
                  {option.active ? (
                    <Check size={16} color={theme.colors.primary} />
                  ) : (
                    <Circle size={16} color={theme.colors.border} />
                  )}
                  {option.icon}
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: option.active ? 650 : 500,
                      color: option.active ? theme.colors.foreground : theme.colors.mutedForeground,
                    }}
                  >
                    {option.label}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 18,
                height: 52,
                borderRadius: 16,
                backgroundColor: invoiceSelected ? theme.colors.warning : theme.colors.primary,
                color: invoiceSelected ? "#ffffff" : theme.colors.primaryForeground,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                fontWeight: 750,
              }}
            >
              {invoiceSelected ? "Skapa bokning med faktura" : "Betala nu"}
            </div>
          </div>

          <div
            style={{
              width: 500,
              borderRadius: 24,
              backgroundColor: theme.colors.card,
              border: `1px solid ${theme.colors.border}`,
              boxShadow: theme.shadow.xl,
              padding: 24,
              opacity: interpolate(rightProgress, [0, 0.3], [0, 1], {
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(rightProgress, [0, 1], [24, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
              <div>
                <div style={{ fontSize: 22, fontWeight: 750, color: theme.colors.foreground }}>
                  Orderdetalj
                </div>
                <div style={{ fontSize: 13, color: theme.colors.mutedForeground, marginTop: 4 }}>
                  Bokningen kommer in som obetald faktura
                </div>
              </div>
              <StatusBadge
                label={markedPaid ? "Betald" : "Obetald faktura"}
                variant={markedPaid ? "success" : "warning"}
              />
            </div>

            <div
              style={{
                padding: 18,
                borderRadius: 18,
                backgroundColor: theme.colors.muted,
                marginBottom: 14,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              <RowField label="Bokningsnr" value="2026071508472" subtle />
              <RowField label="Förfallodatum" value="2026-08-14" subtle />
              <RowField label="Företag" value="Hotel Archipelago AB" subtle />
              <RowField label="Belopp" value="6 900 kr" subtle />
            </div>

            <div
              style={{
                padding: 16,
                borderRadius: 18,
                border: `1px solid ${theme.colors.border}`,
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 10,
                }}
              >
                <ReceiptText size={18} color={theme.colors.warning} />
                <div style={{ fontSize: 14, fontWeight: 700, color: theme.colors.foreground }}>
                  Fakturainformation
                </div>
              </div>
              <div style={{ fontSize: 13, color: theme.colors.mutedForeground, lineHeight: 1.6 }}>
                Fakturareferens: Eventgrupp sommar
                <br />
                Skickas till: ekonomi@hotelarchipelago.se
                <br />
                Bokningen reserverar kapacitet direkt.
              </div>
            </div>

            <div
              style={{
                padding: 16,
                borderRadius: 18,
                backgroundColor: markedPaid ? "#dcfce7" : "#fff7ed",
                border: `1px solid ${markedPaid ? "#bbf7d0" : "#fed7aa"}`,
                marginBottom: 14,
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 700, color: theme.colors.foreground, marginBottom: 6 }}>
                Statusflöde
              </div>
              <div style={{ fontSize: 12, color: theme.colors.mutedForeground, lineHeight: 1.6 }}>
                {markedPaid
                  ? "Ekonomi har markerat fakturan som betald. Bokningen uppdateras direkt i orderhistoriken."
                  : "Administratören kan följa bokningen som obetald och markera betalning när fakturan kommit in."}
              </div>
            </div>

            <div
              style={{
                height: 50,
                borderRadius: 16,
                backgroundColor: markedPaid ? theme.colors.success : theme.colors.foreground,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                fontSize: 14,
                fontWeight: 750,
                transform: markedPaid
                  ? `scale(${interpolate(clickPaid, [0, 0.4, 1], [1, 0.97, 1])})`
                  : undefined,
              }}
            >
              {markedPaid ? (
                <>
                  <Check size={18} />
                  Markerad som betald
                </>
              ) : (
                <>
                  <Building2 size={18} />
                  Markera som betald
                </>
              )}
            </div>
          </div>
        </div>

        <AnimatedCursor
          x={514}
          y={633}
          click={clickInvoice}
          opacity={frame >= 30 && frame < 86 ? 1 : 0}
        />
        <AnimatedCursor
          x={1362}
          y={770}
          click={clickPaid}
          opacity={frame >= 100 ? 1 : 0}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
