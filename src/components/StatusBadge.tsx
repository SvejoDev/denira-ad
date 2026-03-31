import React from "react";
import { theme } from "../theme";

type BadgeVariant = "success" | "warning" | "default" | "destructive" | "muted";

const variantStyles: Record<
  BadgeVariant,
  { bg: string; color: string; border: string }
> = {
  success: {
    bg: "#dcfce7",
    color: "#166534",
    border: "#bbf7d0",
  },
  warning: {
    bg: "#fef9c3",
    color: "#854d0e",
    border: "#fef08a",
  },
  default: {
    bg: "#f0fdf9",
    color: theme.colors.primaryForeground,
    border: theme.colors.primary,
  },
  destructive: {
    bg: "#fef2f2",
    color: "#991b1b",
    border: "#fecaca",
  },
  muted: {
    bg: theme.colors.muted,
    color: theme.colors.mutedForeground,
    border: theme.colors.border,
  },
};

export const StatusBadge: React.FC<{
  label: string;
  variant?: BadgeVariant;
  fontSize?: number;
}> = ({ label, variant = "default", fontSize = 12 }) => {
  const style = variantStyles[variant];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 10px",
        borderRadius: 999,
        fontSize,
        fontWeight: 500,
        backgroundColor: style.bg,
        color: style.color,
        border: `1px solid ${style.border}`,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
};
