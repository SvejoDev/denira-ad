export const theme = {
  colors: {
    primary: "#0fffa1",
    primaryDark: "#0ad088",
    primaryForeground: "#0a3324",
    background: "#fafafa",
    foreground: "#1a1a2e",
    card: "#ffffff",
    muted: "#f3f3f5",
    mutedForeground: "#6b6b7b",
    border: "#e2e2e8",
    success: "#16a34a",
    destructive: "#dc2626",
    warning: "#f59e0b",
  },
  fonts: {
    sans: "Inter, system-ui, sans-serif",
    serif: "Playfair Display, Georgia, serif",
  },
  radius: 10,
  shadow: {
    sm: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  },
} as const;
