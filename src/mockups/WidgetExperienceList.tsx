import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Plus } from "lucide-react";
import { theme } from "../theme";

interface Experience {
  name: string;
  description: string;
  price: string;
  color: string; // placeholder image color
}

const EXPERIENCES: Experience[] = [
  {
    name: "Kanottur i skärgården",
    description: "Paddla genom vackra vikar och öar",
    price: "Från 450 kr",
    color: "#3b82f6", // blue - water
  },
  {
    name: "Guidad vandring",
    description: "Upptäck naturen med en erfaren guide",
    price: "Från 299 kr",
    color: "#22c55e", // green - nature
  },
  {
    name: "Vinprovning",
    description: "Smaka lokala viner i vacker miljö",
    price: "Från 350 kr",
    color: "#a855f7", // purple - wine
  },
];

const ExperienceCard: React.FC<{
  exp: Experience;
  isHighlighted: boolean;
  tapProgress: number;
}> = ({ exp, isHighlighted, tapProgress }) => {
  const scale = isHighlighted
    ? interpolate(tapProgress, [0, 0.3, 0.7, 1], [1, 0.97, 0.97, 1])
    : 1;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: 10,
        borderRadius: theme.radius,
        backgroundColor: theme.colors.card,
        border: `1px solid ${isHighlighted && tapProgress > 0 ? theme.colors.primary : theme.colors.border}`,
        boxShadow: isHighlighted ? theme.shadow.md : theme.shadow.sm,
        transform: `scale(${scale})`,
      }}
    >
      {/* Placeholder image */}
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 8,
          backgroundColor: exp.color,
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0.85,
        }}
      >
        <span style={{ fontSize: 20 }}>
          {exp.color === "#3b82f6" ? "🛶" : exp.color === "#22c55e" ? "🥾" : "🍷"}
        </span>
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: theme.colors.foreground,
            marginBottom: 2,
          }}
        >
          {exp.name}
        </div>
        <div
          style={{
            fontSize: 11,
            color: theme.colors.mutedForeground,
            marginBottom: 3,
          }}
        >
          {exp.description}
        </div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: theme.colors.primary,
          }}
        >
          {exp.price}
        </div>
      </div>

      {/* Add button */}
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 999,
          backgroundColor: isHighlighted && tapProgress > 0.3
            ? theme.colors.primary
            : theme.colors.muted,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Plus
          size={16}
          color={
            isHighlighted && tapProgress > 0.3
              ? theme.colors.primaryForeground
              : theme.colors.mutedForeground
          }
        />
      </div>
    </div>
  );
};

export const WidgetExperienceList: React.FC<{
  tapFrame: number; // frame when kayak card is tapped
  fontSans: string;
}> = ({ tapFrame, fontSans }) => {
  const frame = useCurrentFrame();
  const tapProgress = interpolate(
    frame,
    [tapFrame, tapFrame + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        fontFamily: fontSans,
      }}
    >
      {/* Category pills */}
      <div style={{ display: "flex", gap: 6, marginBottom: 4 }}>
        {["Alla", "Vatten", "Vandring", "Mat & Dryck"].map((cat, i) => (
          <div
            key={cat}
            style={{
              padding: "4px 12px",
              borderRadius: 999,
              fontSize: 11,
              fontWeight: i === 0 ? 600 : 400,
              backgroundColor: i === 0 ? theme.colors.primary : theme.colors.muted,
              color: i === 0 ? theme.colors.primaryForeground : theme.colors.mutedForeground,
            }}
          >
            {cat}
          </div>
        ))}
      </div>

      {/* Experience cards */}
      {EXPERIENCES.map((exp, i) => (
        <ExperienceCard
          key={exp.name}
          exp={exp}
          isHighlighted={i === 0}
          tapProgress={tapProgress}
        />
      ))}
    </div>
  );
};
