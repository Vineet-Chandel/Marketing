import React from "react";
import { useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { THEME } from "../theme";
import { NeoCard } from "../components/NeoCard";
import { Confetti } from "../components/Confetti";
import { SceneProps } from "../types";
import { Trophy, Flame, ChevronUp, Sparkles, GraduationCap, School, Award, Zap, Users } from "lucide-react";

export const Scene7Leaderboards: React.FC<SceneProps> = ({ isVertical = false }) => {
  const frame = useCurrentFrame();
  const relFrame = frame;
  const { fps } = useVideoConfig();

  // Active tab selection animation: All India -> College -> Inter-College
  const tabIndex = relFrame < 40 ? 0 : relFrame < 130 ? 1 : 2;

  // Rank climb countdown from 842 down to 37
  const rankNum = Math.round(
    interpolate(relFrame, [15, 75], [842, 37], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Rank up banner pop
  const rankUpSpring = spring({
    frame: Math.max(0, relFrame - 75),
    fps,
    config: { damping: 9, mass: 0.7, stiffness: 160 },
  });

  const cardSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 11, mass: 0.8, stiffness: 130 },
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
        RANK #37 UNLOCKED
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
            <span>★ CAMPUS LEADERBOARDS</span>
            <span>★ PSIT KANPUR CAMPUS HUB</span>
            <span>★ LIVE RANK CLIMB: +805 SPOTS</span>
            <span>★ TOP 1% PERCENTILE IN REGION</span>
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
            <span>⚡ ALL INDIA GLOBAL RANKING</span>
            <span>⚡ INTER-COLLEGE BATTLEGROUND</span>
            <span>⚡ UNLEASH YOUR BRAGGING RIGHTS</span>
            <span>⚡ CLAIM YOUR CARD AT THEORBIX.WORLD</span>
          </div>
        ))}
      </div>

      {/* Confetti burst on rank up */}
      <Confetti count={70} startFrame={75} />

      {/* Floating Corner Badges in Landscape */}
      {!isVertical && (
        <>
          <div
            style={{
              position: "absolute",
              top: 100,
              left: 50,
              backgroundColor: THEME.colors.yellow,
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
            <Trophy size={18} />
            <span>CAMPUS RANK #37 / 2,400</span>
          </div>

          <div
            style={{
              position: "absolute",
              top: 100,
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
              transform: "rotate(3deg)",
            }}
          >
            <Sparkles size={18} />
            <span>CLIMB: #842 → #37 (+805 RANKS)</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 60,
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
              transform: "rotate(2deg)",
            }}
          >
            <Users size={18} />
            <span>2,400 STUDENTS COMPETING</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 60,
              right: 50,
              backgroundColor: "#FFF",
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
              transform: "rotate(-2deg)",
            }}
          >
            <Award size={18} />
            <span>VERIFIED AISHE: C-46844</span>
          </div>
        </>
      )}

      {/* Main Leaderboard Arena Container */}
      <div
        style={{
          transform: `scale(${cardSpring})`,
          width: isVertical ? "92%" : "88%",
          maxWidth: 1580,
          zIndex: 30,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {/* Navigation Tabs Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 14,
          }}
        >
          {["GLOBAL (ALL INDIA)", "🏆 COLLEGE LEADERBOARD", "INTER-COLLEGE LEAGUE"].map((tabName, idx) => {
            const isActive = idx === tabIndex;
            return (
              <div
                key={tabName}
                style={{
                  backgroundColor: isActive ? THEME.colors.yellow : THEME.colors.white,
                  border: THEME.borders.standard,
                  borderRadius: THEME.radii.pill,
                  padding: isVertical ? "8px 14px" : "10px 28px",
                  fontWeight: 900,
                  fontSize: isVertical ? "0.85rem" : "1.15rem",
                  boxShadow: isActive ? THEME.shadows.cardSmall : "2px 2px 0 #000",
                  transform: isActive ? "scale(1.05)" : "scale(1)",
                  transition: "all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  color: "#000",
                  letterSpacing: "0.5px",
                }}
              >
                {tabName}
              </div>
            );
          })}
        </div>

        {/* Main Leaderboard Card */}
        <NeoCard
          bg={THEME.colors.white}
          shadow={THEME.shadows.cardLarge}
          style={{
            padding: isVertical ? "20px 18px" : "28px 36px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            border: "4px solid #000",
          }}
        >
          {/* College Header Row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: THEME.borders.standard,
              paddingBottom: 14,
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <School size={26} color={THEME.colors.red} />
                <h3 style={{ margin: 0, fontSize: isVertical ? "1.35rem" : "2.2rem", fontWeight: 900 }}>
                  Pranveer Singh Institute of Technology (PSIT)
                </h3>
              </div>
              <div style={{ fontSize: "0.95rem", fontWeight: 800, color: THEME.colors.textMuted, marginTop: 4 }}>
                AISHE: C-46844 • Kanpur, UP • Official Campus Hub • 2,400 Students Registered
              </div>
            </div>

            {/* Live Rank Metric Badge */}
            <div
              style={{
                backgroundColor: THEME.colors.black,
                color: THEME.colors.green,
                padding: isVertical ? "8px 14px" : "10px 24px",
                borderRadius: 12,
                border: "2px solid #000",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: isVertical ? "1.6rem" : "2.6rem",
                fontWeight: 900,
                fontFamily: "'Archivo Black', sans-serif",
                boxShadow: "3px 3px 0 #000",
              }}
            >
              <ChevronUp size={isVertical ? 24 : 32} color={THEME.colors.green} strokeWidth={3} />
              <span>#{rankNum}</span>
            </div>
          </div>

          {/* Roster List of Top Students */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {/* Rank 1 */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: "#F9F9F9",
                border: "2px solid #000",
                borderRadius: 10,
                padding: "10px 18px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontWeight: 900, fontSize: "1.3rem", width: 40 }}>#1</span>
                <div>
                  <div style={{ fontWeight: 900, fontSize: "1.1rem" }}>Aarav Sharma</div>
                  <div style={{ fontSize: "0.85rem", fontWeight: 800, color: THEME.colors.textMuted }}>
                    1,420 Solved • 6 Star CodeChef • Top 0.1%
                  </div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 900, fontSize: "1.4rem" }}>9,210</div>
                <div style={{ fontSize: "0.75rem", fontWeight: 800, color: THEME.colors.green }}>SCORE</div>
              </div>
            </div>

            {/* Rank 2 */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: "#F9F9F9",
                border: "2px solid #000",
                borderRadius: 10,
                padding: "10px 18px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontWeight: 900, fontSize: "1.3rem", width: 40 }}>#2</span>
                <div>
                  <div style={{ fontWeight: 900, fontSize: "1.1rem" }}>Priya Verma</div>
                  <div style={{ fontSize: "0.85rem", fontWeight: 800, color: THEME.colors.textMuted }}>
                    LeetCode Guardian • 2,800 GitHub Commits
                  </div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 900, fontSize: "1.4rem" }}>8,840</div>
                <div style={{ fontSize: "0.75rem", fontWeight: 800, color: THEME.colors.green }}>SCORE</div>
              </div>
            </div>

            {/* Current User Row: #37 (Glowing Green, animated climb) */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: THEME.colors.green,
                border: "3px solid #000",
                borderRadius: 12,
                padding: "14px 20px",
                boxShadow: "4px 4px 0 #000",
                transform: "scale(1.02)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    backgroundColor: "#000",
                    color: THEME.colors.yellow,
                    fontWeight: 900,
                    fontSize: "1.4rem",
                    padding: "4px 12px",
                    borderRadius: 8,
                    border: "2px solid #000",
                  }}
                >
                  #{rankNum}
                </div>
                <div>
                  <div style={{ fontWeight: 900, fontSize: isVertical ? "1.2rem" : "1.4rem", color: "#000" }}>
                    YOU (@Vineet-Chandel)
                  </div>
                  <div style={{ fontSize: "0.95rem", fontWeight: 800, color: "#111", display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <Flame size={16} /> 373-Day Streak
                    </span>
                    <span>•</span>
                    <span>5,499 Submissions</span>
                    <span>•</span>
                    <span style={{ backgroundColor: "#000", color: "#FFF", padding: "1px 6px", borderRadius: 4, fontSize: "0.75rem" }}>
                      TOP 1% IN COLLEGE
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 900, fontSize: isVertical ? "1.8rem" : "2.2rem", color: "#000", lineHeight: 1 }}>
                  7,420
                </div>
                <div style={{ fontSize: "0.8rem", fontWeight: 900, color: "#000" }}>VERIFIED SCORE</div>
              </div>
            </div>
          </div>
        </NeoCard>

        {/* Rank Up Celebration Banner */}
        {relFrame >= 75 && (
          <div
            style={{
              transform: `scale(${rankUpSpring}) rotate(-1deg)`,
              alignSelf: "center",
              backgroundColor: THEME.colors.yellow,
              border: "3px solid #000",
              boxShadow: "5px 5px 0 #000",
              borderRadius: 30,
              padding: "10px 32px",
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontWeight: 900,
              fontSize: isVertical ? "1rem" : "1.35rem",
              color: "#000",
              letterSpacing: "0.5px",
            }}
          >
            <Sparkles size={24} color="#000" />
            <span>🎉 RANK UP! YOUR COLLEGE BRAGGING RIGHTS UNLOCKED</span>
            <Sparkles size={24} color="#000" />
          </div>
        )}
      </div>
    </div>
  );
};
