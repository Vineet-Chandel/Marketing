import React from "react";
import { useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { THEME } from "../theme";
import { NeoCard } from "../components/NeoCard";
import { Confetti } from "../components/Confetti";
import { SceneProps } from "../types";
import { ArrowRight, Globe, Sparkles, Code2, GraduationCap, ShieldCheck, Zap, Trophy } from "lucide-react";

export const Scene9CTA: React.FC<SceneProps> = ({ isVertical = false }) => {
  const frame = useCurrentFrame();
  const relFrame = frame;
  const { fps } = useVideoConfig();

  // Bouncing entry for CTA
  const ctaSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 10, mass: 0.8, stiffness: 140 },
  });

  // Button pulsating bounce
  const btnPulse = Math.sin(relFrame * 0.2) * 0.05 + 1;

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
          fontSize: isVertical ? "6.5rem" : "13rem",
          fontWeight: 900,
          color: "rgba(0,0,0,0.035)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          fontFamily: "'Archivo Black', sans-serif",
          letterSpacing: "6px",
          userSelect: "none",
        }}
      >
        THEORBIX.WORLD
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
            <span>★ YOUR CODE DESERVES A SPOTLIGHT</span>
            <span>★ CLAIM YOUR ORBIX CARD FREE</span>
            <span>★ THEORBIX.WORLD</span>
            <span>★ CONNECT 16 PLATFORMS</span>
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
            <span>⚡ 100% FREE FOR STUDENT DEVELOPERS</span>
            <span>⚡ CLAIM YOUR CAMPUS RANK</span>
            <span>⚡ LIVE QR EVENT PASSES</span>
            <span>⚡ JOIN THEORBIX.WORLD TODAY</span>
          </div>
        ))}
      </div>

      {/* Confetti Explosion */}
      <Confetti count={80} startFrame={10} />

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
              padding: "10px 22px",
              fontWeight: 900,
              fontSize: "1rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
              transform: "rotate(-3deg)",
            }}
          >
            <GraduationCap size={20} color="#000" />
            <span>100% FREE FOR STUDENTS</span>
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
              padding: "10px 22px",
              fontWeight: 900,
              fontSize: "1rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
              transform: "rotate(3deg)",
            }}
          >
            <Zap size={20} color="#FFF" />
            <span>1-CLICK 16 PLATFORM SYNC</span>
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
              padding: "10px 22px",
              fontWeight: 900,
              fontSize: "1rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
              transform: "rotate(3deg)",
            }}
          >
            <ShieldCheck size={20} color="#000" />
            <span>SPAM-PROOF & VERIFIED</span>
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
              padding: "10px 22px",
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
            <span>CLAIM BRAGGING RIGHTS</span>
          </div>
        </>
      )}

      {/* Main Big Finale Card */}
      <div
        style={{
          transform: `scale(${ctaSpring})`,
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
            padding: isVertical ? "28px 20px" : "40px 48px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
            border: "4px solid #000",
          }}
        >
          {/* Logo Badge */}
          <div
            style={{
              backgroundColor: "#000",
              borderRadius: "50%",
              width: isVertical ? 64 : 80,
              height: isVertical ? 64 : 80,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "3px solid #000",
              boxShadow: "4px 4px 0 #FFF",
            }}
          >
            <Code2 size={isVertical ? 36 : 46} color="#FFE566" />
          </div>

          {/* Headline */}
          <h1
            style={{
              margin: 0,
              fontSize: isVertical ? "2.3rem" : "3.8rem",
              fontWeight: 900,
              color: THEME.colors.black,
              textTransform: "uppercase",
              letterSpacing: "-1px",
              lineHeight: 1.1,
              fontFamily: "'Archivo Black', sans-serif",
            }}
          >
            Your code deserves a spotlight.
          </h1>

          <div
            style={{
              fontSize: isVertical ? "1.1rem" : "1.4rem",
              fontWeight: 800,
              color: THEME.colors.black,
              maxWidth: 640,
              lineHeight: 1.3,
            }}
          >
            Connect 16 platforms. Claim your rank. Get your verified card.
          </div>

          {/* Bouncy Giant Action Button */}
          <div
            style={{
              transform: `scale(${btnPulse})`,
              backgroundColor: THEME.colors.green,
              border: "4px solid #000",
              boxShadow: "6px 6px 0px #000000",
              borderRadius: THEME.radii.pill,
              padding: isVertical ? "16px 32px" : "20px 48px",
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              fontWeight: 900,
              fontSize: isVertical ? "1.3rem" : "1.9rem",
              color: THEME.colors.black,
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              cursor: "pointer",
              marginTop: 6,
            }}
          >
            <span>Get your card, free</span>
            <ArrowRight size={isVertical ? 26 : 32} strokeWidth={3} />
          </div>

          {/* URL Card */}
          <div
            style={{
              backgroundColor: THEME.colors.white,
              border: THEME.borders.standard,
              borderRadius: THEME.radii.full,
              padding: isVertical ? "10px 24px" : "12px 34px",
              boxShadow: "3px 3px 0 #000",
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontWeight: 900,
              fontSize: isVertical ? "1.2rem" : "1.6rem",
              color: THEME.colors.black,
              fontFamily: "'Space Mono', monospace",
            }}
          >
            <Globe size={isVertical ? 22 : 28} color={THEME.colors.black} />
            <span>theorbix.world</span>
          </div>

          {/* Footnote */}
          <div
            style={{
              fontSize: "0.8rem",
              fontWeight: 800,
              color: THEME.colors.textMuted,
            }}
          >
            *Demo data shown. Personal developer accounts only.
          </div>
        </NeoCard>
      </div>
    </div>
  );
};
