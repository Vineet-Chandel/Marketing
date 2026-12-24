import React from "react";
import { GlossyOrb, prog, easeOut, easeInOut } from "../components/Effects";

interface Props {
  t: number;
}

const VALUE_ITEMS = [
  "16-platform sync",
  "Orbix Score V2",
  "Real-time insights",
  "AISHE verified",
  "Spam-proof ranking",
  "AST resume audit",
  "GitHub 3-way merge",
  "Team collaboration",
  "Instant analytics",
  "Orbits recognition",
  "Dynamic event forms",
  "Live QR check-in",
  "Vector certificates",
  "SHA-256 verified",
  "Campus leaderboards",
  "Hackathon rounds",
  "Role-based access",
  "Developer card",
  "Club credibility",
  "One-click setup",
  "Smooth experience",
  "Unified ecosystem",
];

/**
 * Scene 9 (35.54s - 42.04s):
 * - 35.54s-36.22s: 3D purple glossy orb drops & compresses on white
 * - 36.22s-37.75s: Concentric purple/peach ripples radiate behind "Build" -> "Build Beyond Limits"
 * - 37.75s-39.95s: "Connect  Sync  Rank  Host  Grow" across pulsing core -> collapses
 * - 39.95s-42.04s: Fast upward vertical rolling picker of 22 Orbix features
 */
export const Scene09LightSphereList: React.FC<Props> = ({ t }) => {
  const isWheel = t >= 39.94;
  const isFiveWords = t >= 37.72 && t < 39.94;
  const isRipples = t >= 36.18;

  // Initial orb drop (35.54 - 36.22)
  const orbShrink = easeInOut(prog(t, 35.56, 36.18));
  const orbScale = 1.65 - orbShrink * 0.9;

  // "Build" -> "Build Beyond Limits" (36.18 - 37.72)
  const rippleIn = easeOut(prog(t, 36.18, 36.78));
  const buildZoomOut = easeInOut(prog(t, 36.82, 37.35));
  const beyondReveal = easeOut(prog(t, 36.96, 37.45));
  const fiveCollapse = easeInOut(prog(t, 39.55, 39.94));

  // Five-word horizontal expansion (37.72 - 39.94)
  const fiveSpread = easeOut(prog(t, 37.72, 38.30));

  // Vertical Wheel (39.94 - 42.04)
  const wheelProg = prog(t, 39.94, 42.02);
  const wheelCenterIdx = wheelProg * (VALUE_ITEMS.length - 4) + 1.2;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Montserrat', sans-serif",
      }}
    >
      {!isWheel ? (
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
          }}
        >
          {/* Expanding Concentric Core Rings (active from 36.18s to 39.94s) */}
          {isRipples && (
            <>
              {[
                { size: 1460, bg: "radial-gradient(circle, rgba(167,139,250,0.28) 0%, rgba(196,181,253,0.18) 55%, rgba(255,255,255,0) 76%)" },
                { size: 920, bg: "radial-gradient(circle, rgba(139,92,246,0.34) 0%, rgba(244,180,196,0.24) 65%, rgba(255,255,255,0) 100%)" },
                { size: 520, bg: "radial-gradient(circle, rgba(109,40,217,0.52) 0%, rgba(236,160,180,0.38) 68%, rgba(255,255,255,0) 100%)" },
              ].map((ring, idx) => (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    width: ring.size,
                    height: ring.size,
                    borderRadius: "50%",
                    background: ring.bg,
                    transform: `scale(${rippleIn * (1 - fiveCollapse * 0.85) * (1 + Math.sin(t * 2 + idx) * 0.03)})`,
                    opacity: rippleIn * (1 - fiveCollapse),
                  }}
                />
              ))}
            </>
          )}

          {/* Central Glossy Purple Sphere */}
          <GlossyOrb
            size={isRipples ? 260 : 340}
            style={{
              position: "absolute",
              transform: `scale(${isRipples ? (0.85 + 0.15 * rippleIn) * (1 - fiveCollapse * 0.6) : orbScale})`,
              opacity: isRipples ? 0.92 * (1 - fiveCollapse) : 1,
            }}
          />

          {/* 36.18s - 37.72s: "Build" -> "Build Beyond Limits" */}
          {isRipples && !isFiveWords && (
            <div
              style={{
                position: "relative",
                zIndex: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 132 - 42 * buildZoomOut,
                color: "#FFFFFF",
                letterSpacing: "-0.025em",
                textShadow: "0 4px 28px rgba(45,16,120,0.55), 0 2px 10px rgba(30,10,80,0.38)",
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ color: buildZoomOut > 0.3 ? "#1E1B4B" : "#FFFFFF" }}>Build</span>
              {beyondReveal > 0.01 && (
                <span
                  style={{
                    marginLeft: 26,
                    opacity: beyondReveal,
                    filter: `blur(${(1 - beyondReveal) * 14}px)`,
                    display: "inline-flex",
                    gap: 26,
                  }}
                >
                  <span style={{ color: "#FFFFFF" }}>Beyond</span>
                  <span style={{ color: "#1E1B4B" }}>Limits</span>
                </span>
              )}
            </div>
          )}

          {/* 37.72s - 39.94s: "Connect  Sync  Rank  Host  Grow" */}
          {isFiveWords && (
            <div
              style={{
                position: "relative",
                zIndex: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 44 * fiveSpread,
                opacity: 1 - fiveCollapse,
                transform: `scale(${1 - fiveCollapse * 0.35})`,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ fontSize: 64, color: "#0F172A", opacity: fiveSpread }}>
                Connect
              </span>
              <span style={{ fontSize: 64, color: "#0F172A", opacity: fiveSpread }}>
                Sync
              </span>
              <span
                style={{
                  fontSize: 72,
                  color: "#FFFFFF",
                  padding: "0 18px",
                  textShadow: "0 4px 20px rgba(45,10,120,0.35)",
                }}
              >
                Rank
              </span>
              <span style={{ fontSize: 64, color: "#94A3B8", opacity: fiveSpread }}>
                Host
              </span>
              <span style={{ fontSize: 64, color: "#94A3B8", opacity: fiveSpread }}>
                Grow
              </span>
            </div>
          )}
        </div>
      ) : (
        /* 39.94s - 42.04s: Fast Vertical Scrolling Picker Wheel */
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {VALUE_ITEMS.map((item, idx) => {
            const diff = idx - wheelCenterIdx;
            if (Math.abs(diff) > 4.2) return null;
            const y = diff * 118;
            const absD = Math.abs(diff);
            const isCenter = absD < 0.45;
            const opacity = Math.max(0, 1 - absD * 0.33);
            const scale = isCenter ? 1.06 : Math.max(0.76, 0.96 - absD * 0.08);

            return (
              <div
                key={item}
                style={{
                  position: "absolute",
                  transform: `translateY(${y}px) scale(${scale})`,
                  opacity,
                  fontSize: isCenter ? 84 : 62,
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                  color: isCenter
                    ? "#5B2EFF"
                    : absD < 1.3
                    ? "#94A3B8"
                    : "#CBD5E1",
                  whiteSpace: "nowrap",
                }}
              >
                {item}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
