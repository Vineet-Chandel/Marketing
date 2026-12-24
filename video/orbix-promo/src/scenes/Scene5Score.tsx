import React from "react";
import { useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { THEME } from "../theme";
import { NeoCard } from "../components/NeoCard";
import { SceneProps } from "../types";
import { ShieldCheck, TrendingUp, Sparkles, Code2, Trophy, GitPullRequest, Laptop, Flame, BookOpen, Check } from "lucide-react";

const PILLARS = [
  { name: "Problem Solving", score: 92, color: THEME.colors.green, icon: Code2, desc: "5,499 Solved • LeetCode / GFG" },
  { name: "Contests & Rating", score: 85, color: THEME.colors.yellow, icon: Trophy, desc: "Codeforces 1540 • CodeChef 4★" },
  { name: "Open Source (PRs)", score: 78, color: THEME.colors.blue, icon: GitPullRequest, desc: "3,180 Commits • 42 Repos" },
  { name: "Projects & Production", score: 88, color: THEME.colors.purple, icon: Laptop, desc: "Full Stack • Live Deployments" },
  { name: "Consistency & Streaks", score: 95, color: THEME.colors.red, icon: Flame, desc: "373-Day Multi-Platform Streak" },
  { name: "Writing & Docs", score: 72, color: THEME.colors.green, icon: BookOpen, desc: "Medium / Substack Articles" },
];

export const Scene5Score: React.FC<SceneProps> = ({ isVertical = false }) => {
  const frame = useCurrentFrame();
  const relFrame = frame;
  const { fps } = useVideoConfig();

  // Score counter rolling from 0 to 7420
  const scoreVal = Math.round(
    interpolate(relFrame, [10, 85], [0, 7420], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const cardSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 11, mass: 0.8, stiffness: 130 },
  });

  // Liquid glass graph curve progress (0 to 1)
  const graphProgress = interpolate(relFrame, [15, 85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Generate SVG path for liquid glass curve
  const svgWidth = isVertical ? 320 : 440;
  const svgHeight = 110;
  const currentX = svgWidth * graphProgress;
  const currentY = svgHeight * 0.85 - svgHeight * 0.7 * Math.pow(graphProgress, 1.2);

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
        7,420 / 10,000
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
            <span>★ YOUR ORBIX SCORE (0-10,000)</span>
            <span>★ 100% DETERMINISTIC & SPAM-PROOF</span>
            <span>★ EVALUATED ACROSS 6 PILLARS</span>
            <span>★ CANNOT BE GRINDED OR GAMED</span>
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
            <span>⚡ PROBLEM SOLVING</span>
            <span>⚡ CONTESTS & RATING</span>
            <span>⚡ OPEN SOURCE</span>
            <span>⚡ PRODUCTION PROJECTS</span>
            <span>⚡ CONSISTENCY & STREAKS</span>
            <span>⚡ TECHNICAL WRITING</span>
          </div>
        ))}
      </div>

      {/* Floating Status Badges in Corners */}
      {!isVertical && (
        <>
          <div
            style={{
              position: "absolute",
              top: 100,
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
              transform: "rotate(-3deg)",
            }}
          >
            <ShieldCheck size={18} />
            <span>ANTI-CHEAT ANTI-BOT ALGORITHM</span>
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
            <span>TOP 1% PERCENTILE IN REGION</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 60,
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
              transform: "rotate(2deg)",
            }}
          >
            <TrendingUp size={18} />
            <span>6 INDEPENDENT CODING PILLARS</span>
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
            <Trophy size={18} />
            <span>PSIT KANPUR CAMPUS VERIFIED</span>
          </div>
        </>
      )}

      {/* Main Neo-Brutalist HUD Card (Spans across canvas) */}
      <div
        style={{
          transform: `scale(${cardSpring})`,
          width: isVertical ? "92%" : "90%",
          maxWidth: 1620,
          zIndex: 30,
        }}
      >
        <NeoCard
          bg={THEME.colors.white}
          shadow={THEME.shadows.cardLarge}
          style={{
            padding: isVertical ? "20px 18px" : "28px 36px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            border: "4px solid #000",
          }}
        >
          {/* Header Row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: THEME.borders.standard,
              paddingBottom: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  backgroundColor: THEME.colors.yellow,
                  border: THEME.borders.standard,
                  borderRadius: 10,
                  padding: "8px 12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "3px 3px 0 #000",
                }}
              >
                <TrendingUp size={28} color="#000" />
              </div>
              <div>
                <h2
                  style={{
                    margin: 0,
                    fontSize: isVertical ? "1.6rem" : "2.4rem",
                    fontWeight: 900,
                    letterSpacing: "-0.5px",
                    lineHeight: 1.1,
                  }}
                >
                  YOUR ORBIX SCORE
                </h2>
                <div style={{ fontSize: "0.9rem", fontWeight: 800, color: THEME.colors.textMuted }}>
                  Unified Deterministic Rating • 0 - 10,000 Points • Cross-Platform Normalized
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: THEME.colors.green,
                border: "2px solid #000",
                borderRadius: 20,
                padding: "6px 16px",
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontWeight: 900,
                fontSize: "0.85rem",
                boxShadow: "2px 2px 0 #000",
              }}
            >
              <ShieldCheck size={16} />
              <span>SPAM-PROOF</span>
            </div>
          </div>

          {/* Main Content Layout: Score + Curve on Left, 6 Pillars on Right */}
          <div
            style={{
              display: "flex",
              flexDirection: isVertical ? "column" : "row",
              gap: 28,
              alignItems: "stretch",
            }}
          >
            {/* Left: Giant Score Counter & Liquid Glass Curve */}
            <div
              style={{
                flex: isVertical ? "none" : "0 0 520px",
                backgroundColor: "#F9F9F9",
                border: "3px solid #000",
                borderRadius: 16,
                padding: isVertical ? "16px" : "24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
                boxShadow: "4px 4px 0 #000",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.9rem", fontWeight: 900, color: THEME.colors.textMuted }}>
                    LIVE AGGREGATE SCORE
                  </span>
                  <span
                    style={{
                      backgroundColor: THEME.colors.red,
                      color: "#FFF",
                      padding: "2px 8px",
                      borderRadius: 4,
                      fontSize: "0.75rem",
                      fontWeight: 900,
                    }}
                  >
                    TOP 1%
                  </span>
                </div>

                <div
                  style={{
                    fontSize: isVertical ? "4.2rem" : "5.6rem",
                    fontWeight: 900,
                    color: THEME.colors.black,
                    fontFamily: "'Archivo Black', sans-serif",
                    lineHeight: 1,
                    marginTop: 4,
                  }}
                >
                  {scoreVal.toLocaleString()}
                </div>
                <div style={{ fontSize: "0.95rem", fontWeight: 800, color: THEME.colors.textMuted, marginTop: 4 }}>
                  out of 10,000 maximum points
                </div>
              </div>

              {/* Liquid Glass HUD Curve */}
              <div
                style={{
                  backgroundColor: "#161B22",
                  border: "2px solid #000",
                  borderRadius: 12,
                  padding: "12px 14px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "#8B949E", marginBottom: 6 }}>
                  <span>TRAJECTORY CURVE</span>
                  <span style={{ color: THEME.colors.green, fontWeight: 900 }}>STEADY GROWTH</span>
                </div>
                <svg width="100%" height={svgHeight} viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
                  <path
                    d={`M 0 ${svgHeight * 0.85} Q ${svgWidth * 0.4} ${svgHeight * 0.7}, ${svgWidth * 0.7} ${svgHeight * 0.35} T ${svgWidth} ${svgHeight * 0.15}`}
                    fill="none"
                    stroke="#2D333B"
                    strokeWidth="3"
                  />
                  <path
                    d={`M 0 ${svgHeight * 0.85} Q ${svgWidth * 0.4} ${svgHeight * 0.7}, ${svgWidth * 0.7} ${svgHeight * 0.35} T ${svgWidth} ${svgHeight * 0.15}`}
                    fill="none"
                    stroke={THEME.colors.green}
                    strokeWidth="4"
                    strokeDasharray={svgWidth * 1.5}
                    strokeDashoffset={svgWidth * 1.5 * (1 - graphProgress)}
                  />
                  {graphProgress > 0.05 && (
                    <circle cx={currentX} cy={currentY} r="7" fill={THEME.colors.green} stroke="#000" strokeWidth="2" />
                  )}
                </svg>
              </div>
            </div>

            {/* Right: The 6 Pillar Bars */}
            <div
              style={{
                flex: "1 1 auto",
                display: "grid",
                gridTemplateColumns: isVertical ? "1fr" : "repeat(2, 1fr)",
                gap: 14,
              }}
            >
              {PILLARS.map((p, idx) => {
                const fillProgress = interpolate(relFrame, [20 + idx * 8, 55 + idx * 8], [0, p.score], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const IconComponent = p.icon;

                return (
                  <div
                    key={p.name}
                    style={{
                      backgroundColor: "#FFF",
                      border: "2.5px solid #000",
                      borderRadius: 12,
                      padding: "12px 16px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "3px 3px 0 #000",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <IconComponent size={18} color="#000" />
                        <span style={{ fontWeight: 900, fontSize: "0.95rem", color: "#000" }}>{p.name}</span>
                      </div>
                      <span style={{ fontWeight: 900, fontSize: "1.1rem", color: "#000" }}>
                        {Math.round(fillProgress)}%
                      </span>
                    </div>

                    <div style={{ fontSize: "0.75rem", fontWeight: 800, color: THEME.colors.textMuted, margin: "4px 0" }}>
                      {p.desc}
                    </div>

                    {/* Progress Bar Container */}
                    <div
                      style={{
                        width: "100%",
                        height: 14,
                        backgroundColor: "#EBEBEB",
                        border: "2px solid #000",
                        borderRadius: 8,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${fillProgress}%`,
                          height: "100%",
                          backgroundColor: p.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footnote */}
          <div
            style={{
              fontSize: "0.8rem",
              fontWeight: 800,
              color: THEME.colors.textMuted,
              textAlign: "center",
              borderTop: "1.5px solid #E0E0E0",
              paddingTop: 8,
            }}
          >
            *Demo data shown. Evaluated across 16+ platforms without grindable spam or fake repo stars.
          </div>
        </NeoCard>
      </div>
    </div>
  );
};
