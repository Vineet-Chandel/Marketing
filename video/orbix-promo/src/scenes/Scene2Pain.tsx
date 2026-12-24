import React from "react";
import { useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { THEME } from "../theme";
import { NeoCard } from "../components/NeoCard";
import { SceneProps } from "../types";
import { HelpCircle, MousePointer, AlertCircle, Search, Clock, FileQuestion, UserCheck } from "lucide-react";

const CHAOTIC_PROFILES = [
  { name: "LeetCode: 740 Solved", color: "#FFA116", stamp: "WHICH PROFILE?", x: -440, y: -70, rot: -7 },
  { name: "GitHub: 3,180 Commits", color: "#24292E", stamp: "NOT SYNCED", x: 440, y: -80, rot: 8 },
  { name: "Codeforces: 1540 (Div 2)", color: "#2196F3", stamp: "UNVERIFIED", x: -460, y: 150, rot: 6 },
  { name: "CodeChef: 4 Star (1890)", color: "#5B4638", stamp: "NO CONTEXT", x: 450, y: 140, rot: -8 },
  { name: "GeeksforGeeks: 1,200 pts", color: "#2F8D46", stamp: "SEPARATE LOGIN", x: 0, y: 240, rot: -2 },
];

export const Scene2Pain: React.FC<SceneProps> = ({ isVertical = false }) => {
  const frame = useCurrentFrame();
  const relFrame = frame;
  const { fps } = useVideoConfig();

  // Speech bubble pop
  const bubbleScale = spring({
    frame: relFrame,
    fps,
    config: { damping: 11, mass: 0.7, stiffness: 130 },
  });

  // Question mark card pop
  const qMarkScale = spring({
    frame: Math.max(0, relFrame - 20),
    fps,
    config: { damping: 9, mass: 0.8, stiffness: 150 },
  });

  const tickerOffset = (relFrame * 3) % 800;

  // Cursor panic fumbling
  const cursorX = interpolate(
    relFrame,
    [10, 30, 50, 75, 100, 130],
    [-200, 250, -180, 280, -50, 10],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorY = interpolate(
    relFrame,
    [10, 30, 50, 75, 100, 130],
    [50, 180, 220, 40, 190, 80],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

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
          transform: "translate(-50%, -50%) rotate(5deg)",
          fontSize: isVertical ? "6.5rem" : "12rem",
          fontWeight: 900,
          color: "rgba(0,0,0,0.03)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          fontFamily: "'Archivo Black', sans-serif",
          letterSpacing: "4px",
          userSelect: "none",
        }}
      >
        WHERE DO YOU RANK?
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
            <span>❓ RECRUITER ASKS: "SHOW ME YOUR PROFILES"</span>
            <span>⚠️ 16 DIFFERENT URLS</span>
            <span>⚠️ NO COMPOSITE RANK</span>
            <span>⚠️ NOBODY CAN SEE IT ALL AT ONCE</span>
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
          backgroundColor: THEME.colors.red,
          borderTop: "3px solid #000",
          display: "flex",
          alignItems: "center",
          gap: 36,
          fontWeight: 900,
          fontSize: isVertical ? "1.05rem" : "0.85rem",
          color: "#FFF",
          letterSpacing: "1px",
          textTransform: "uppercase",
          zIndex: 40,
        }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 24, flexShrink: 0 }}>
            <span>⚡ FUMBLING BETWEEN TABS</span>
            <span>⚡ COPY-PASTING 5 RESUME LINKS</span>
            <span>⚡ CONTEST TIMERS MISSED</span>
            <span>⚡ NEED A UNIFIED CARD</span>
          </div>
        ))}
      </div>

      {/* Recruiter Speech Bubble Card */}
      <div
        style={{
          position: "absolute",
          top: isVertical ? 80 : 56,
          transform: `scale(${bubbleScale}) rotate(-1.5deg)`,
          zIndex: 35,
          maxWidth: isVertical ? "92%" : "80%",
        }}
      >
        <NeoCard
          bg={THEME.colors.white}
          shadow={THEME.shadows.cardLarge}
          style={{
            padding: isVertical ? "14px 20px" : "18px 40px",
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <span style={{ fontSize: isVertical ? "2.2rem" : "3rem" }}>💼</span>
          <div>
            <div
              style={{
                fontSize: isVertical ? "0.95rem" : "1.1rem",
                fontWeight: 900,
                color: THEME.colors.red,
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              Recruiter / Tech Lead
            </div>
            <div
              style={{
                fontSize: isVertical ? "1.5rem" : "2.4rem",
                fontWeight: 900,
                color: THEME.colors.black,
                lineHeight: 1.15,
                margin: "4px 0 0 0",
              }}
            >
              “Show me your profile.”
            </div>
          </div>
        </NeoCard>
      </div>

      {/* Floating Frustration Stickers */}
      {!isVertical && (
        <>
          <div
            style={{
              position: "absolute",
              top: 130,
              left: 50,
              backgroundColor: THEME.colors.red,
              color: "#FFF",
              border: "3px solid #000",
              boxShadow: "4px 4px 0 #000",
              borderRadius: 20,
              padding: "8px 18px",
              fontWeight: 900,
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
              transform: "rotate(-4deg)",
            }}
          >
            <Clock size={18} />
            <span>5 MINUTES EXPLAINING 16 TABS</span>
          </div>

          <div
            style={{
              position: "absolute",
              top: 130,
              right: 50,
              backgroundColor: THEME.colors.yellow,
              color: "#000",
              border: "3px solid #000",
              boxShadow: "4px 4px 0 #000",
              borderRadius: 20,
              padding: "8px 18px",
              fontWeight: 900,
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
              transform: "rotate(3deg)",
            }}
          >
            <AlertCircle size={18} />
            <span>NO ONE CAN SEE IT ALL AT ONCE</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 60,
              left: 50,
              backgroundColor: "#FFF",
              color: "#000",
              border: "3px solid #000",
              boxShadow: "4px 4px 0 #000",
              borderRadius: 20,
              padding: "8px 18px",
              fontWeight: 900,
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
              transform: "rotate(2deg)",
            }}
          >
            <FileQuestion size={18} />
            <span>WHERE ARE YOUR REAL STATS?</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 60,
              right: 50,
              backgroundColor: THEME.colors.green,
              color: "#000",
              border: "3px solid #000",
              boxShadow: "4px 4px 0 #000",
              borderRadius: 20,
              padding: "8px 18px",
              fontWeight: 900,
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
              transform: "rotate(-3deg)",
            }}
          >
            <UserCheck size={18} />
            <span>UNVERIFIED CODEFORCES RATING</span>
          </div>
        </>
      )}

      {/* Chaotic Floating Profile Cards in Peripheral Space */}
      {!isVertical &&
        CHAOTIC_PROFILES.map((p, idx) => {
          const cardSpring = spring({
            frame: Math.max(0, relFrame - idx * 8),
            fps,
            config: { damping: 10, mass: 0.6, stiffness: 140 },
          });

          return (
            <div
              key={p.name}
              style={{
                position: "absolute",
                transform: `translate(${p.x}px, ${p.y}px) rotate(${p.rot}deg) scale(${cardSpring})`,
                backgroundColor: "#FFF",
                border: "3px solid #000",
                boxShadow: "5px 5px 0 #000",
                borderRadius: 14,
                padding: "12px 20px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                zIndex: 25,
              }}
            >
              <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: p.color, border: "2px solid #000" }} />
              <span style={{ fontWeight: 900, fontSize: "1.05rem", color: "#000" }}>{p.name}</span>
              <span
                style={{
                  backgroundColor: THEME.colors.red,
                  color: "#FFF",
                  fontSize: "0.75rem",
                  fontWeight: 900,
                  padding: "2px 8px",
                  borderRadius: 4,
                  border: "1.5px solid #000",
                }}
              >
                {p.stamp}
              </span>
            </div>
          );
        })}

      {/* Central "WHERE DO YOU ACTUALLY RANK?" Big Dilemma Card */}
      <div
        style={{
          transform: `scale(${qMarkScale}) rotate(${Math.sin(relFrame * 0.1) * 2}deg)`,
          zIndex: 30,
          marginTop: isVertical ? 20 : 30,
          maxWidth: isVertical ? "92%" : "680px",
        }}
      >
        <NeoCard
          bg={THEME.colors.red}
          shadow={THEME.shadows.cardLarge}
          style={{
            padding: isVertical ? "24px 20px" : "32px 48px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            border: "4px solid #000",
          }}
        >
          <div
            style={{
              backgroundColor: "#FFF",
              border: "3px solid #000",
              borderRadius: "50%",
              width: isVertical ? 60 : 76,
              height: isVertical ? 60 : 76,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "3px 3px 0 #000",
            }}
          >
            <HelpCircle size={isVertical ? 38 : 48} color={THEME.colors.red} strokeWidth={2.5} />
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: isVertical ? "2.2rem" : "3.4rem",
              fontWeight: 900,
              color: THEME.colors.white,
              lineHeight: 1.1,
              letterSpacing: "-0.5px",
              textTransform: "uppercase",
            }}
          >
            Where do you actually rank?
          </h2>

          <div
            style={{
              backgroundColor: THEME.colors.yellow,
              color: "#000",
              padding: "6px 20px",
              borderRadius: 30,
              border: "2px solid #000",
              fontWeight: 900,
              fontSize: isVertical ? "0.95rem" : "1.1rem",
              boxShadow: "2px 2px 0 #000",
            }}
          >
            ⚡ Nobody can see all your proof of work at once.
          </div>
        </NeoCard>
      </div>

      {/* Panicking Cursor */}
      <div
        style={{
          position: "absolute",
          transform: `translate(${cursorX}px, ${cursorY}px)`,
          zIndex: 45,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            backgroundColor: THEME.colors.yellow,
            border: "2px solid #000",
            borderRadius: "50%",
            padding: 6,
            boxShadow: "3px 3px 0 #000",
          }}
        >
          <MousePointer size={isVertical ? 28 : 36} color="#000" fill={THEME.colors.yellow} />
        </div>
      </div>
    </div>
  );
};
