import React from "react";
import { THEME } from "../theme";

interface StickerProps {
  text: string;
  bg?: string;
  color?: string;
  rotate?: number;
  scale?: number;
  style?: React.CSSProperties;
}

export const Sticker: React.FC<StickerProps> = ({
  text,
  bg = THEME.colors.yellow,
  color = THEME.colors.black,
  rotate = -3,
  scale = 1,
  style = {},
}) => {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "8px 18px",
        backgroundColor: bg,
        color,
        border: THEME.borders.standard,
        boxShadow: THEME.shadows.cardSmall,
        borderRadius: THEME.radii.full,
        fontWeight: 800,
        fontSize: "1.1rem",
        letterSpacing: "0.5px",
        transform: `rotate(${rotate}deg) scale(${scale})`,
        textTransform: "uppercase",
        userSelect: "none",
        ...style,
      }}
    >
      {text}
    </div>
  );
};
