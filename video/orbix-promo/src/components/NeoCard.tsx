import React from "react";
import { THEME } from "../theme";

interface NeoCardProps {
  children: React.ReactNode;
  bg?: string;
  shadow?: string;
  border?: string;
  rotate?: number;
  radius?: number;
  style?: React.CSSProperties;
  className?: string;
}

export const NeoCard: React.FC<NeoCardProps> = ({
  children,
  bg = THEME.colors.white,
  shadow = THEME.shadows.card,
  border = THEME.borders.standard,
  rotate = 0,
  radius = THEME.radii.md,
  style = {},
}) => {
  return (
    <div
      style={{
        backgroundColor: bg,
        border,
        boxShadow: shadow,
        borderRadius: radius,
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
