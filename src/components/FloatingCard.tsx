import React from "react";
import { theme } from "../theme";

export const FloatingCard: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  padding?: number;
  shadow?: keyof typeof theme.shadow;
}> = ({ children, style, padding = 16, shadow = "lg" }) => {
  return (
    <div
      style={{
        backgroundColor: theme.colors.card,
        borderRadius: theme.radius,
        border: `1px solid ${theme.colors.border}`,
        boxShadow: theme.shadow[shadow],
        padding,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
