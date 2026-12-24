import React from "react";
import { useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { THEME } from "../theme";
import { NeoCard } from "../components/NeoCard";
import { SceneProps } from "../types";
import { AlertTriangle, Layers, Laptop, ExternalLink, Cpu, FileCode2 } from "lucide-react";

const TABS = [
  { name: "LeetCode", color: "#FFA116", stats: "740 Solved", rank: "Knight 1850" },
  { name: "GitHub", color: "#24292E", stats: "3,180 Commits", rank: "42 Repos" },
  { name: "Codeforces", color: "#2196F3", stats: "Specialist 1540", rank: "Div 2" },
  { name: "CodeChef", color: "#5B4638", stats: "4 Star (1890)", rank: "Global #410" },
  { name: "GeeksforGeeks", color: "#2F8D46", stats: "Institute Rank #2", rank: "1,200 pts" },
  { name: "HackerRank", color: "#00EA64", stats: "6★ Problem Solving", rank: "Gold Badge" },
  { name: "AtCoder", color: "#222222", stats: "Regular Contest", rank: "Rating 1280" },
  { name: "Kaggle", color: "#20BEFF", stats: "Notebook Expert", rank: "Top 5%" },
  { name: "CSES", color: "#2E4053", stats: "150 Solved", rank: "Problem Set" },
  { name: "Code360", color: "#F4743B", stats: "Daily Streak", rank: "Ninja 180" },
  { name: "Medium", color: "#000000", stats: "8 Tech Articles", rank: "5.2k reads" },
  { name: "Substack", color: "#FF6719", stats: "Engineering Blog", rank: "Newsletter" },
  { name: "TopCoder", color: "#00A9E0", stats: "SRM 840", rank: "Div 1" },
  { name: "InterviewBit", color: "#0F75BC", stats: "Level 7", rank: "230 Solved" },
  { name: "HackerEarth", color: "#323754", stats: "Hackathon Winner", rank: "Finalist" },
  { name: "SPOJ", color: "#00B4D8", stats: "Classical 85", rank: "Top 2%" },
];

export const Scene1Hook: React.FC<SceneProps> = ({ isVertical = false }) => {
  const frame = useCurrentFrame();
  const relFrame = frame;
  const { fps } = useVideoConfig();

  // Headline slam animation
  const titleSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 12, mass: 0.8, stiffness: 120 },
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
      {/* 1. High-Contrast Retro Grid Background */}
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
          transform: "translate(-50%, -50%) rotate(-8deg)",
          fontSize: isVertical ? "6rem" : "12rem",
          fontWeight: 900,
          color: "rgba(0,0,0,0.03)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          fontFamily: "'Archivo Black', sans-serif",
          letterSpacing: "4px",
          userSelect: "none",
        }}
      >
        16 SCATTERED TABS
      </div>

      {/* 2. Top Marquee Ribbon */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: -tickerOffset,
          width: "250%",
          height: isVertical ? 48 : 38,
          backgroundColor: THEME.colors.red,
          borderBottom: "3px solid #000",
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
            <span>⚠️ TAB OVERLOAD DETECTED</span>
            <span>⚠️ 16 PROFILES SCATTERED</span>
            <span>⚠️ NO UNIFIED SCORE</span>
            <span>⚠️ WHERE IS YOUR ACTUAL PROOF OF WORK?</span>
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
          backgroundColor: THEME.colors.yellow,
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
            <span>⚡ LEETCODE • GITHUB • CODEFORCES • CODECHEF</span>
            <span>⚡ GEEKSFORGEEKS • HACKERRANK • ATCODER • KAGGLE</span>
            <span>⚡ CSES • CODE360 • INTERVIEWBIT • SPOJ</span>
          </div>
        ))}
      </div>

      {/* Main Headline Card */}
      <div
        style={{
          position: "absolute",
          top: isVertical ? 70 : 54,
          transform: `scale(${titleSpring}) rotate(-1.5deg)`,
          zIndex: 35,
          maxWidth: isVertical ? "92%" : "85%",
          textAlign: "center",
        }}
      >
        <NeoCard
          bg={THEME.colors.yellow}
          shadow={THEME.shadows.cardLarge}
          style={{ padding: isVertical ? "14px 22px" : "16px 36px" }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: isVertical ? "1.85rem" : "2.8rem",
              fontWeight: 900,
              color: THEME.colors.black,
              textTransform: "uppercase",
              letterSpacing: "-0.5px",
              lineHeight: 1.15,
            }}
          >
            Your proof of work is in{" "}
            <span
              style={{
                backgroundColor: THEME.colors.red,
                color: THEME.colors.white,
                padding: "2px 14px",
                borderRadius: 8,
                border: "3px solid #000",
                display: "inline-block",
                boxShadow: "3px 3px 0 #000",
              }}
            >
              16 different tabs.
            </span>
          </h1>
        </NeoCard>
      </div>

      {/* Floating Alert Badges in Corners */}
      {!isVertical && (
        <>
          <div
            style={{
              position: "absolute",
              top: 130,
              left: 45,
              backgroundColor: THEME.colors.red,
              color: "#FFF",
              border: "3px solid #000",
              boxShadow: "4px 4px 0 #000",
              borderRadius: 24,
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
            <AlertTriangle size={18} />
            <span>BROWSER MEMORY: 94%</span>
          </div>

          <div
            style={{
              position: "absolute",
              top: 130,
              right: 45,
              backgroundColor: "#FFF",
              color: "#000",
              border: "3px solid #000",
              boxShadow: "4px 4px 0 #000",
              borderRadius: 24,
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
            <Layers size={18} />
            <span>16 PROFILES SCATTERED</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 60,
              left: 50,
              backgroundColor: THEME.colors.green,
              color: "#000",
              border: "3px solid #000",
              boxShadow: "4px 4px 0 #000",
              borderRadius: 24,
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
            <FileCode2 size={18} />
            <span>NO UNIFIED SCORE OR RANK</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 60,
              right: 50,
              backgroundColor: THEME.colors.yellow,
              color: "#000",
              border: "3px solid #000",
              boxShadow: "4px 4px 0 #000",
              borderRadius: 24,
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
            <Cpu size={18} />
            <span>CONTEXT SWITCHING FATIGUE</span>
          </div>
        </>
      )}

      {/* Rich Grid of 16 Stacking & Shaking Browser Tabs */}
      <div
        style={{
          width: isVertical ? "92%" : "84%",
          maxWidth: 1480,
          display: "grid",
          gridTemplateColumns: isVertical ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
          gap: isVertical ? 12 : 16,
          marginTop: isVertical ? 50 : 70,
          zIndex: 30,
        }}
      >
        {TABS.map((tab, idx) => {
          const tabEnter = spring({
            frame: Math.max(0, relFrame - idx * 2),
            fps,
            config: { damping: 10, mass: 0.6, stiffness: 150 },
          });

          // Jitter / shake when tabs pile up
          const shakeX = Math.sin((relFrame + idx * 10) * 0.4) * (relFrame > 40 ? 3.5 : 0);
          const shakeY = Math.cos((relFrame + idx * 8) * 0.4) * (relFrame > 40 ? 3.5 : 0);
          const rot = ((idx % 5) - 2) * 1.5;

          return (
            <div
              key={tab.name}
              style={{
                transform: `scale(${tabEnter}) translate(${shakeX}px, ${shakeY}px) rotate(${rot}deg)`,
                backgroundColor: "#FFFFFF",
                border: "3px solid #000000",
                boxShadow: "5px 5px 0px #000000",
                borderRadius: 12,
                padding: isVertical ? "10px 12px" : "12px 16px",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              {/* Tab Header bar */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      backgroundColor: tab.color,
                      border: "2px solid #000",
                    }}
                  />
                  <span style={{ fontWeight: 900, fontSize: isVertical ? "0.95rem" : "1.1rem", color: "#000" }}>
                    {tab.name}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 900,
                    backgroundColor: "#F0F0F0",
                    border: "1.5px solid #000",
                    padding: "2px 6px",
                    borderRadius: 4,
                  }}
                >
                  TAB #{idx + 1}
                </span>
              </div>

              {/* Tab Content stats */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: isVertical ? "0.8rem" : "0.9rem",
                  fontWeight: 800,
                  color: "#333",
                  backgroundColor: "#F9F9F9",
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1.5px solid #E0E0E0",
                }}
              >
                <span>{tab.stats}</span>
                <span style={{ color: THEME.colors.red, fontWeight: 900 }}>{tab.rank}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
