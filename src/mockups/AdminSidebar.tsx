import React from "react";
import {
  LayoutList,
  CalendarDays,
  History,
  Sparkles,
  Tag,
  Package,
  Puzzle,
  Clock,
  DollarSign,
  Settings,
  Plus,
} from "lucide-react";
import { theme } from "../theme";
import { DeniraLogoIcon } from "../components/DeniraLogo";

interface MenuItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const MENU_ITEMS: MenuItem[] = [
  { icon: <LayoutList size={16} />, label: "Manifest", active: true },
  { icon: <CalendarDays size={16} />, label: "Kalender" },
  { icon: <History size={16} />, label: "Historik" },
];

const CONTENT_ITEMS: MenuItem[] = [
  { icon: <Sparkles size={16} />, label: "Upplevelser" },
  { icon: <Tag size={16} />, label: "Kategorier" },
  { icon: <Package size={16} />, label: "Produkter" },
  { icon: <Puzzle size={16} />, label: "Tillval" },
  { icon: <Clock size={16} />, label: "Varaktigheter" },
  { icon: <DollarSign size={16} />, label: "Priskategorier" },
];

export const AdminSidebar: React.FC<{
  fontSans: string;
}> = ({ fontSans }) => {
  return (
    <div
      style={{
        width: 220,
        height: "100%",
        backgroundColor: theme.colors.card,
        borderRight: `1px solid ${theme.colors.border}`,
        display: "flex",
        flexDirection: "column",
        fontFamily: fontSans,
        padding: "16px 12px",
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "4px 8px",
          marginBottom: 16,
        }}
      >
        <DeniraLogoIcon size={28} />
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: theme.colors.foreground,
            letterSpacing: -0.5,
          }}
        >
          Denira
        </span>
      </div>

      {/* New booking button */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          padding: "8px 16px",
          borderRadius: theme.radius,
          backgroundColor: theme.colors.primary,
          color: theme.colors.primaryForeground,
          fontSize: 13,
          fontWeight: 600,
          marginBottom: 16,
          cursor: "pointer",
        }}
      >
        <Plus size={15} />
        Ny bokning
      </div>

      {/* Main menu */}
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {MENU_ITEMS.map((item) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "7px 10px",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: item.active ? 600 : 400,
              color: item.active
                ? theme.colors.foreground
                : theme.colors.mutedForeground,
              backgroundColor: item.active
                ? theme.colors.muted
                : "transparent",
            }}
          >
            {item.icon}
            {item.label}
          </div>
        ))}
      </div>

      {/* Divider */}
      <div
        style={{
          height: 1,
          backgroundColor: theme.colors.border,
          margin: "12px 8px",
        }}
      />

      {/* Content items */}
      <div
        style={{
          fontSize: 10,
          fontWeight: 500,
          color: theme.colors.mutedForeground,
          padding: "0 10px",
          marginBottom: 6,
          textTransform: "uppercase",
          letterSpacing: 0.5,
        }}
      >
        Innehåll
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {CONTENT_ITEMS.map((item) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "6px 10px",
              borderRadius: 8,
              fontSize: 12,
              color: theme.colors.mutedForeground,
            }}
          >
            {item.icon}
            {item.label}
          </div>
        ))}
      </div>

      {/* Bottom settings */}
      <div style={{ marginTop: "auto" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "7px 10px",
            borderRadius: 8,
            fontSize: 13,
            color: theme.colors.mutedForeground,
          }}
        >
          <Settings size={16} />
          Inställningar
        </div>
      </div>
    </div>
  );
};
