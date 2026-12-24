import React from "react";
import { THEME } from "../theme";
import { Lock } from "lucide-react";

interface BrowserMockupProps {
  children?: React.ReactNode;
  url?: string;
  title?: string;
  style?: React.CSSProperties;
  width?: string | number;
  height?: string | number;
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  children,
  url = "theorbix.world",
  title = "Orbix — Unified Developer Identity",
  style = {},
  width = "100%",
  height = "100%",
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width,
        height,
        backgroundColor: THEME.colors.white,
        border: THEME.borders.heavy,
        boxShadow: THEME.shadows.cardLarge,
        borderRadius: THEME.radii.lg,
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Browser Chrome Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 18px",
          backgroundColor: THEME.colors.gray,
          borderBottom: THEME.borders.standard,
        }}
      >
        {/* Window Dots */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: THEME.colors.red,
              border: "2px solid #000",
            }}
          />
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: THEME.colors.yellow,
              border: "2px solid #000",
            }}
          />
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: THEME.colors.green,
              border: "2px solid #000",
            }}
          />
        </div>

        {/* URL Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 20px",
            backgroundColor: THEME.colors.white,
            border: THEME.borders.light,
            borderRadius: THEME.radii.full,
            fontSize: "0.95rem",
            fontWeight: 700,
            color: THEME.colors.black,
            maxWidth: "60%",
          }}
        >
          <Lock size={14} color="#000" />
          <span>https://{url}</span>
        </div>

        {/* Tab Title */}
        <div
          style={{
            fontSize: "0.85rem",
            fontWeight: 800,
            color: THEME.colors.textMuted,
            maxWidth: 160,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </div>
      </div>

      {/* Viewport Content */}
      <div
        style={{
          position: "relative",
          flex: 1,
          width: "100%",
          height: "100%",
          overflow: "hidden",
          backgroundColor: THEME.colors.bg,
        }}
      >
        {children || (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "100%",
              backgroundColor: "#FFF8D6",
              fontWeight: 900,
              fontSize: "1.8rem",
              letterSpacing: "1px",
              border: "3px dashed #000",
            }}
          >
            REPLACE WITH FOOTAGE
          </div>
        )}
      </div>
    </div>
  );
};
