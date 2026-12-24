import React from "react";
import { interpolate, Easing } from "remotion";

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const easeOut = (v: number) => Easing.out(Easing.cubic)(clamp01(v));
export const easeInOut = (v: number) => Easing.inOut(Easing.cubic)(clamp01(v));
export const easeQuartOut = (v: number) => Easing.out(Easing.poly(4))(clamp01(v));
export const easeBackOut = (v: number) => {
  const t = clamp01(v) - 1;
  const s = 1.70158;
  return t * t * ((s + 1) * t + s) + 1;
};

export const prog = (t: number, start: number, end: number) =>
  clamp01((t - start) / Math.max(0.0001, end - start));

export const interp = (
  t: number,
  input: [number, number],
  output: [number, number],
  easing = Easing.inOut(Easing.cubic)
) =>
  interpolate(t, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

export interface AuroraBgProps {
  t: number;
  variant?: "dark-dual" | "dark-purple" | "light-purple" | "dark-orange-purple";
  intensity?: number;
  orangeShift?: number;
}

export const AuroraBg: React.FC<AuroraBgProps> = ({
  t,
  variant = "dark-dual",
  intensity = 1,
  orangeShift = 0,
}) => {
  if (variant === "light-purple") {
    const waveX = Math.sin(t * 1.4) * 140;
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#FFFFFF",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: `calc(50% + ${waveX}px)`,
            bottom: -260,
            transform: "translateX(-50%)",
            width: 1700,
            height: 560,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(84,38,255,0.92) 0%, rgba(120,76,255,0.55) 44%, rgba(255,255,255,0) 74%)",
            filter: "blur(68px)",
            opacity: intensity,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: `calc(25% - ${waveX * 0.6}px)`,
            bottom: -220,
            width: 1100,
            height: 420,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(132,94,255,0.62) 0%, rgba(255,255,255,0) 72%)",
            filter: "blur(75px)",
            opacity: intensity,
          }}
        />
      </div>
    );
  }

  const driftA = Math.sin(t * 1.1) * 90;
  const driftB = Math.cos(t * 0.9) * 110;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#000000",
        overflow: "hidden",
      }}
    >
      {/* Electric Purple Bottom Blob */}
      <div
        style={{
          position: "absolute",
          left: `calc(58% + ${driftA}px)`,
          bottom: -180,
          transform: "translateX(-50%)",
          width: 1750,
          height: 680,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(108,42,255,0.98) 0%, rgba(84,26,235,0.68) 46%, rgba(0,0,0,0) 76%)",
          filter: "blur(72px)",
          opacity: intensity,
        }}
      />

      {/* Secondary Indigo/Violet Halo */}
      <div
        style={{
          position: "absolute",
          left: `calc(34% + ${driftB}px)`,
          bottom: -210,
          transform: "translateX(-50%)",
          width: 1350,
          height: 580,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(146,82,255,0.8) 0%, rgba(76,22,195,0.45) 50%, rgba(0,0,0,0) 76%)",
          filter: "blur(75px)",
          opacity: variant === "dark-purple" ? intensity * 0.95 : intensity * 0.82,
        }}
      />

      {/* Warm Orange-Crimson Blob */}
      {(variant === "dark-dual" || variant === "dark-orange-purple") && (
        <div
          style={{
            position: "absolute",
            left: variant === "dark-orange-purple" ? "16%" : `calc(24% + ${orangeShift}px)`,
            bottom: -190,
            transform: "translateX(-50%)",
            width: 1240,
            height: 540,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(255,82,58,0.92) 0%, rgba(224,48,80,0.58) 44%, rgba(0,0,0,0) 75%)",
            filter: "blur(74px)",
            opacity: intensity,
          }}
        />
      )}
    </div>
  );
};

export const SubtleGridOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.08 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      backgroundImage: `linear-gradient(to right, rgba(255,255,255,${opacity}) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,${opacity}) 1px, transparent 1px)`,
      backgroundSize: "120px 120px",
      pointerEvents: "none",
    }}
  />
);

export interface GlowBrowserFrameProps {
  children: React.ReactNode;
  width?: number;
  height?: number;
  borderRadius?: number;
  glowMix?: number; // 0 = purple/white, 1 = full purple-to-orange neon rim
  style?: React.CSSProperties;
}

/**
 * Replicates the signature rounded glowing neon orange/purple rim-lit browser frame.
 */
export const GlowBrowserFrame: React.FC<GlowBrowserFrameProps> = ({
  children,
  width = 1380,
  height = 860,
  borderRadius = 26,
  glowMix = 1,
  style = {},
}) => {
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius,
        ...style,
      }}
    >
      {/* Ambient Outer Neon Glow */}
      <div
        style={{
          position: "absolute",
          inset: -6,
          borderRadius: borderRadius + 6,
          background:
            glowMix > 0.5
              ? "linear-gradient(115deg, rgba(138,76,255,0.85) 0%, rgba(255,255,255,0.85) 38%, rgba(255,176,64,0.85) 70%, rgba(255,92,24,0.9) 100%)"
              : "linear-gradient(115deg, rgba(124,62,255,0.9) 0%, rgba(196,170,255,0.75) 55%, rgba(102,42,255,0.8) 100%)",
          filter: "blur(16px)",
          opacity: 0.72,
          pointerEvents: "none",
        }}
      />

      {/* Crisp Rim Gradient Border */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius,
          padding: 3,
          background:
            glowMix > 0.5
              ? "linear-gradient(115deg, #8B5CF6 0%, #FFFFFF 36%, #FDBA74 72%, #FF6B1A 100%)"
              : "linear-gradient(115deg, #7C3AED 0%, #E9D5FF 50%, #6D28D9 100%)",
          boxShadow: "0 28px 90px rgba(0,0,0,0.85)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: borderRadius - 3,
            overflow: "hidden",
            backgroundColor: "#0B0B10",
            position: "relative",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export interface GlossyOrbProps {
  size: number;
  highlightAngle?: number;
  style?: React.CSSProperties;
}

/**
 * 3D glossy lavender/purple sphere matching the 0:35 morph and 0:46 orbital finale.
 */
export const GlossyOrb: React.FC<GlossyOrbProps> = ({ size, style = {} }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background:
        "radial-gradient(circle at 32% 28%, #FFFFFF 0%, #E7DAFF 16%, #A67CFF 48%, #5B24DB 82%, #290B73 100%)",
      boxShadow:
        "inset -10px -14px 28px rgba(32,0,98,0.6), inset 8px 10px 22px rgba(255,255,255,0.85), 0 0 36px rgba(132,78,255,0.65)",
      ...style,
    }}
  />
);
