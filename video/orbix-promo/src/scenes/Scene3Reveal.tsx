import React from "react";
import { useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { THEME } from "../theme";
import { NeoCard } from "../components/NeoCard";
import { Confetti } from "../components/Confetti";
import { SceneProps } from "../types";
import { Globe, Sparkles, ShieldCheck, Zap, Layers, Trophy } from "lucide-react";

export const Scene3Reveal: React.FC<SceneProps> = ({ isVertical = false }) => {
  const frame = useCurrentFrame();
  const relFrame = frame;
  const { fps } = useVideoConfig();

  // Implosion of old tabs
  const implode = interpolate(relFrame, [0, 18], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Shockwave radial pulse
  const shockwave = interpolate(relFrame, [16, 42], [0, 3.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shockwaveOpacity = interpolate(relFrame, [16, 42], [0.85, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Logo slam spring
  const logoSlam = spring({
    frame: Math.max(0, relFrame - 15),
    fps,
    config: { damping: 9, mass: 0.85, stiffness: 160 },
  });

  // URL pill spring
  const urlSpring = spring({
    frame: Math.max(0, relFrame - 30),
    fps,
    config: { damping: 11, mass: 0.7, stiffness: 140 },
  });

  const tickerOffset = (relFrame * 3) % 800;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#FFFDF0",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        fontFamily: "'Space Grotesk', 'Archivo Black', sans-serif",
      }}
    >
      {/* 1. Retro Grid Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.07) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(0,0,0,0.07) 1.5px, transparent 1.5px)",
          backgroundSize: isVertical ? "48px 48px" : "40px 40px",
        }}
      />

      {/* Decorative Large Watermark */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%) rotate(-4deg)",
          fontSize: isVertical ? "7rem" : "13rem",
          fontWeight: 900,
          color: "rgba(0,0,0,0.035)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          fontFamily: "'Archivo Black', sans-serif",
          letterSpacing: "6px",
          userSelect: "none",
        }}
      >
        MEET ORBIX
      </div>

      {/* 2. Top Marquee Ribbon */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: -tickerOffset,
          width: "250%",
          height: isVertical ? 48 : 38,
          backgroundColor: THEME.colors.yellow,
          borderBottom: "3px solid #000",
          display: "flex",
          alignItems: "center",
          gap: 36,
          fontWeight: 900,
          fontSize: isVertical ? "1.05rem" : "0.85rem",
          color: "#000",
          letterSpacing: "1px",
          textTransform: "uppercase",
          zIndex: 40,
        }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 24, flexShrink: 0 }}>
            <span>✦ MEET ORBIX</span>
            <span>✦ ONE IDENTITY FOR ALL YOUR CODE</span>
            <span>✦ 16 CODING PLATFORMS UNIFIED</span>
            <span>✦ SPAM-PROOF PROOF OF WORK</span>
          </div>
        ))}
      </div>

      {/* 3. Bottom Marquee Ribbon */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: -tickerOffset,
          width: "250%",
          height: isVertical ? 48 : 38,
          backgroundColor: THEME.colors.green,
          borderTop: "3px solid #000",
          display: "flex",
          alignItems: "center",
          gap: 36,
          fontWeight: 900,
          fontSize: isVertical ? "1.05rem" : "0.85rem",
          color: "#000",
          letterSpacing: "1px",
          textTransform: "uppercase",
          zIndex: 40,
        }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 24, flexShrink: 0 }}>
            <span>⚡ THEORBIX.WORLD</span>
            <span>⚡ CLAIM YOUR DEVELOPER CARD</span>
            <span>⚡ COLLEGE LEADERBOARDS</span>
            <span>⚡ MULTI-PLATFORM STREAKS</span>
          </div>
        ))}
      </div>

      {/* Spotlight Radial Energy */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,229,102,0.5) 0%, rgba(162,255,134,0.2) 50%, transparent 70%)",
          transform: `scale(${logoSlam})`,
          pointerEvents: "none",
        }}
      />

      {/* Radial Shockwave Ring on Slam */}
      {relFrame >= 16 && (
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            borderRadius: "50%",
            border: "8px solid #000",
            transform: `scale(${shockwave})`,
            opacity: shockwaveOpacity,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Confetti Explosion */}
      <Confetti count={80} startFrame={18} />

      {/* Sucked-in tabs implosion */}
      {implode > 0 && (
        <div
          style={{
            position: "absolute",
            width: 280,
            height: 280,
            transform: `scale(${implode})`,
            opacity: implode,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 20,
          }}
        >
          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: "50%",
              backgroundColor: "#000",
              boxShadow: "0 0 60px rgba(0,0,0,0.8)",
            }}
          />
        </div>
      )}

      {/* Floating Corner Badges in Landscape */}
      {!isVertical && (
        <>
          <div
            style={{
              position: "absolute",
              top: 100,
              left: 60,
              backgroundColor: THEME.colors.green,
              border: "3px solid #000",
              boxShadow: "5px 5px 0 #000",
              borderRadius: 24,
              padding: "10px 20px",
              fontWeight: 900,
              fontSize: "1rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
              transform: "rotate(-4deg)",
            }}
          >
            <Layers size={20} color="#000" />
            <span>16 PLATFORMS → 1 CARD</span>
          </div>

          <div
            style={{
              position: "absolute",
              top: 100,
              right: 60,
              backgroundColor: THEME.colors.red,
              color: "#FFF",
              border: "3px solid #000",
              boxShadow: "5px 5px 0 #000",
              borderRadius: 24,
              padding: "10px 20px",
              fontWeight: 900,
              fontSize: "1rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
              transform: "rotate(3deg)",
            }}
          >
            <ShieldCheck size={20} color="#FFF" />
            <span>SPAM-PROOF ALGORITHM</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 60,
              left: 60,
              backgroundColor: THEME.colors.yellow,
              border: "3px solid #000",
              boxShadow: "5px 5px 0 #000",
              borderRadius: 24,
              padding: "10px 20px",
              fontWeight: 900,
              fontSize: "1rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
              transform: "rotate(3deg)",
            }}
          >
            <Zap size={20} color="#000" />
            <span>SCORE 0 TO 10,000</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 60,
              right: 60,
              backgroundColor: "#FFF",
              border: "3px solid #000",
              boxShadow: "5px 5px 0 #000",
              borderRadius: 24,
              padding: "10px 20px",
              fontWeight: 900,
              fontSize: "1rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
              transform: "rotate(-3deg)",
            }}
          >
            <Trophy size={20} color="#000" />
            <span>COLLEGE LEADERBOARDS</span>
          </div>
        </>
      )}

      {/* Main Big Neo-Brutalist Reveal Card */}
      <div
        style={{
          transform: `scale(${logoSlam})`,
          zIndex: 30,
          width: isVertical ? "92%" : "72%",
          maxWidth: 960,
          textAlign: "center",
        }}
      >
        <NeoCard
          bg={THEME.colors.yellow}
          shadow={THEME.shadows.cardLarge}
          style={{
            padding: isVertical ? "28px 20px" : "38px 48px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            border: "4px solid #000",
          }}
        >
          {/* Sub-pill */}
          <div
            style={{
              backgroundColor: THEME.colors.green,
              color: THEME.colors.black,
              border: "2px solid #000",
              boxShadow: "3px 3px 0 #000",
              borderRadius: 20,
              padding: "6px 20px",
              fontWeight: 900,
              fontSize: isVertical ? "0.95rem" : "1.2rem",
              textTransform: "uppercase",
              letterSpacing: "1px",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Sparkles size={18} color="#000" />
            <span>Unified Developer Identity</span>
          </div>

          {/* Logo Title Row */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width={isVertical ? 56 : 76} height={isVertical ? 56 : 76} viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="46" fill="#000000" />
              <circle cx="50" cy="50" r="41" fill="#FFE566" />
              <path d="M50 8 L54 46 L92 50 L54 54 L50 92 L46 54 L8 50 L46 46 Z" fill="#000000" />
              <circle cx="50" cy="50" r="12" fill="#FF6B6B" stroke="#000" strokeWidth="3" />
            </svg>

            <h1
              style={{
                margin: 0,
                fontSize: isVertical ? "3.2rem" : "5.4rem",
                fontWeight: 900,
                letterSpacing: "-1px",
                color: THEME.colors.black,
                fontFamily: "'Archivo Black', sans-serif",
                lineHeight: 1,
              }}
            >
              MEET ORBIX
            </h1>
          </div>

          <div
            style={{
              fontSize: isVertical ? "1.3rem" : "2rem",
              fontWeight: 900,
              color: THEME.colors.black,
              lineHeight: 1.2,
            }}
          >
            One verified identity for all your code.
          </div>

          {/* Feature Badges Grid inside card */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isVertical ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
              gap: 10,
              width: "100%",
              marginTop: 4,
            }}
          >
            <div
              style={{
                backgroundColor: "#FFF",
                border: "2px solid #000",
                borderRadius: 8,
                padding: "8px",
                fontSize: "0.85rem",
                fontWeight: 900,
              }}
            >
              ✓ 16+ Platforms
            </div>
            <div
              style={{
                backgroundColor: "#FFF",
                border: "2px solid #000",
                borderRadius: 8,
                padding: "8px",
                fontSize: "0.85rem",
                fontWeight: 900,
              }}
            >
              ✓ Score (0-10,000)
            </div>
            <div
              style={{
                backgroundColor: "#FFF",
                border: "2px solid #000",
                borderRadius: 8,
                padding: "8px",
                fontSize: "0.85rem",
                fontWeight: 900,
              }}
            >
              ✓ Campus Leaderboard
            </div>
            <div
              style={{
                backgroundColor: "#FFF",
                border: "2px solid #000",
                borderRadius: 8,
                padding: "8px",
                fontSize: "0.85rem",
                fontWeight: 900,
              }}
            >
              ✓ Live QR Passes
            </div>
          </div>
        </NeoCard>
      </div>

      {/* URL Pill Slam */}
      <div
        style={{
          transform: `scale(${urlSpring})`,
          marginTop: 20,
          zIndex: 35,
        }}
      >
        <div
          style={{
            backgroundColor: THEME.colors.white,
            border: THEME.borders.standard,
            borderRadius: THEME.radii.full,
            padding: isVertical ? "12px 28px" : "14px 38px",
            boxShadow: THEME.shadows.cardSmall,
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontWeight: 900,
            fontSize: isVertical ? "1.3rem" : "1.85rem",
            color: THEME.colors.black,
            fontFamily: "'Space Mono', monospace",
          }}
        >
          <Globe size={isVertical ? 24 : 32} color={THEME.colors.black} />
          <span>theorbix.world</span>
        </div>
      </div>
    </div>
  );
};
