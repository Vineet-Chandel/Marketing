import React from "react";
import { useCurrentFrame, spring, useVideoConfig, staticFile, Img } from "remotion";
import { THEME } from "../theme";
import { NeoCard } from "../components/NeoCard";
import { SceneProps } from "../types";
import { Check, Sparkles, Zap, ShieldCheck, Activity, Cpu } from "lucide-react";

const PLATFORMS = [
  { id: "leetcode", name: "LeetCode", bg: "#FFF4E6", stat: "2385 Peak", cat: "Algorithms" },
  { id: "codeforces", name: "Codeforces", bg: "#EBF5FB", stat: "2045 Rating", cat: "Div 1/2" },
  { id: "codechef", name: "CodeChef", bg: "#F5EEF8", stat: "6 Star Rated", cat: "Global #410" },
  { id: "github", name: "GitHub", bg: "#F2F4F4", stat: "373 Streak", cat: "3.1k Commits" },
  { id: "geeksforgeeks", name: "GeeksforGeeks", bg: "#E8F8F5", stat: "720 Solved", cat: "Campus #1" },
  { id: "hackerrank", name: "HackerRank", bg: "#E8F8F5", stat: "6★ Problem Solving", cat: "Gold Badge" },
  { id: "atcoder", name: "AtCoder", bg: "#F4F6F6", stat: "Contest Sync", cat: "Rating 1420" },
  { id: "code360", name: "Code360", bg: "#FEF9E7", stat: "290 Solved", cat: "Ninja 180" },
  { id: "interviewbit", name: "InterviewBit", bg: "#EAF2F8", stat: "230 Solved", cat: "Level 7" },
  { id: "topcoder", name: "TopCoder", bg: "#EBF5FB", stat: "SRM Live", cat: "Div 1" },
  { id: "hackerearth", name: "HackerEarth", bg: "#F5EEF8", stat: "Hackathons", cat: "Top 3%" },
  { id: "cses", name: "CSES", bg: "#EAECEE", stat: "150 Solved", cat: "Problem Set" },
  { id: "spoj", name: "SPOJ", bg: "#E8F6F3", stat: "Classical 85", cat: "Global Rank" },
  { id: "kaggle", name: "Kaggle", bg: "#EBF5FB", stat: "Competitions", cat: "Notebook Exp" },
  { id: "medium", name: "Medium", bg: "#F2F4F4", stat: "Tech Blogs", cat: "8 Articles" },
  { id: "substack", name: "Substack", bg: "#FEF5E7", stat: "Engineering", cat: "Newsletter" },
];

export const Scene4Platforms: React.FC<SceneProps> = ({ isVertical = false }) => {
  const frame = useCurrentFrame();
  const relFrame = frame;
  const { fps } = useVideoConfig();

  // Header spring
  const headerSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 12, mass: 0.8, stiffness: 130 },
  });

  // Orbit angle (smooth rotation)
  const orbitAngle = (relFrame / 30) * 0.8;

  // Phase transition: from Orbit (frames 0-110) to Connected Grid (frames 110-300)
  const isGridPhase = relFrame >= 110;
  const gridRelFrame = Math.max(0, relFrame - 110);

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
          transform: "translate(-50%, -50%) rotate(-5deg)",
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
        16 PLATFORMS SYNC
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
            <span>⚡ 16+ CODING PLATFORMS</span>
            <span>⚡ 1-CLICK VERIFICATION</span>
            <span>⚡ ZERO PASSWORD SHARING</span>
            <span>⚡ REAL-TIME AUTOMATIC SYNC</span>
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
            <span>★ LEETCODE • CODEFORCES • CODECHEF • GITHUB</span>
            <span>★ GEEKSFORGEEKS • HACKERRANK • ATCODER • CODE360</span>
            <span>★ CSES • INTERVIEWBIT • TOPCODER • KAGGLE</span>
          </div>
        ))}
      </div>

      {/* Main Headline */}
      <div
        style={{
          position: "absolute",
          top: isVertical ? 68 : 50,
          transform: `scale(${headerSpring})`,
          zIndex: 35,
          maxWidth: isVertical ? "92%" : "80%",
          textAlign: "center",
        }}
      >
        <NeoCard
          bg={THEME.colors.yellow}
          shadow={THEME.shadows.cardLarge}
          style={{ padding: isVertical ? "12px 24px" : "14px 44px" }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: isVertical ? "1.75rem" : "2.6rem",
              fontWeight: 900,
              color: THEME.colors.black,
              textTransform: "uppercase",
              letterSpacing: "-0.5px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <span>16+ Platforms. 1 Click Each.</span>
            <Sparkles size={isVertical ? 22 : 28} color="#000" />
          </h2>
        </NeoCard>
      </div>

      {/* Floating Status Badges in Corners */}
      {!isVertical && (
        <>
          <div
            style={{
              position: "absolute",
              top: 110,
              left: 50,
              backgroundColor: THEME.colors.green,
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
            <Activity size={18} />
            <span>SYNC ENGINE: 16/16 READY</span>
          </div>

          <div
            style={{
              position: "absolute",
              top: 110,
              right: 50,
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
              transform: "rotate(3deg)",
            }}
          >
            <ShieldCheck size={18} />
            <span>SPAM-PROOF VERIFICATION</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 56,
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
            <Zap size={18} />
            <span>ZERO API RATE LIMITS</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 56,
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
            <Cpu size={18} />
            <span>INSTANT WEBHOOK SYNC</span>
          </div>
        </>
      )}

      {/* Orbit vs Grid Presentation */}
      {!isGridPhase ? (
        /* ORBIT REVOLUTION AROUND ORBIX SYNC CORE */
        <div
          style={{
            position: "relative",
            width: isVertical ? 420 : 900,
            height: isVertical ? 420 : 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 30,
            marginTop: isVertical ? 40 : 40,
          }}
        >
          {/* Central Core */}
          <div style={{ transform: `scale(${headerSpring})`, zIndex: 10 }}>
            <NeoCard
              bg={THEME.colors.yellow}
              shadow={THEME.shadows.cardLarge}
              style={{
                width: isVertical ? 150 : 220,
                height: isVertical ? 150 : 220,
                borderRadius: "50%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                border: "4px solid #000",
                boxShadow: "8px 8px 0 #000",
                textAlign: "center",
                padding: 10,
              }}
            >
              <svg width={isVertical ? 44 : 64} height={isVertical ? 44 : 64} viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="44" fill="#000" />
                <path d="M50 10 L55 45 L90 50 L55 55 L50 90 L45 55 L10 50 L45 45 Z" fill="#FFE566" />
                <circle cx="50" cy="50" r="10" fill="#FF6B6B" />
              </svg>
              <span
                style={{
                  fontWeight: 900,
                  fontSize: isVertical ? "0.85rem" : "1.1rem",
                  marginTop: 6,
                  fontFamily: "'Archivo Black', sans-serif",
                }}
              >
                ORBIX CORE
              </span>
              <span style={{ fontSize: "0.75rem", fontWeight: 800, color: THEME.colors.green }}>● SYNC ACTIVE</span>
            </NeoCard>
          </div>

          {/* 16 Orbiting Platforms */}
          {PLATFORMS.map((p, idx) => {
            const angle = orbitAngle + (idx * 2 * Math.PI) / PLATFORMS.length;
            const rx = isVertical ? 170 : 380;
            const ry = isVertical ? 170 : 210;
            const x = Math.cos(angle) * rx;
            const y = Math.sin(angle) * ry;
            const z = Math.sin(angle);
            const scale = 0.8 + (z + 1) * 0.22;
            const zIdx = Math.round((z + 1) * 20);

            return (
              <div
                key={p.id}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`,
                  zIndex: zIdx,
                }}
              >
                <div
                  style={{
                    backgroundColor: p.bg,
                    border: "3px solid #000",
                    boxShadow: "4px 4px 0 #000",
                    borderRadius: 14,
                    padding: isVertical ? "6px 10px" : "10px 18px",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    whiteSpace: "nowrap",
                  }}
                >
                  <Img
                    src={staticFile(`icons/${p.id}.svg`)}
                    style={{ width: isVertical ? 22 : 28, height: isVertical ? 22 : 28 }}
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = "none";
                    }}
                  />
                  <div>
                    <div style={{ fontWeight: 900, fontSize: isVertical ? "0.9rem" : "1.05rem", color: "#000" }}>
                      {p.name}
                    </div>
                  </div>
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      backgroundColor: THEME.colors.green,
                      border: "2px solid #000",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Check size={13} strokeWidth={3} color="#000" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* CONNECTED 4x4 EXPANDED GRID FILLING ENTIRE CANVAS */
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isVertical ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
            gap: isVertical ? 12 : 18,
            width: isVertical ? "92%" : "88%",
            maxWidth: 1600,
            marginTop: isVertical ? 90 : 70,
            zIndex: 30,
          }}
        >
          {PLATFORMS.map((platform, idx) => {
            const cardFrame = gridRelFrame - idx * 3;
            const popSpring = spring({
              frame: Math.max(0, cardFrame),
              fps,
              config: { damping: 10, mass: 0.6, stiffness: 180 },
            });

            return (
              <div
                key={platform.id}
                style={{
                  transform: `scale(${popSpring})`,
                }}
              >
                <NeoCard
                  bg={platform.bg}
                  shadow={THEME.shadows.cardSmall}
                  style={{
                    padding: isVertical ? "10px 12px" : "14px 18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderRadius: 12,
                    border: "3px solid #000",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Img
                      src={staticFile(`icons/${platform.id}.svg`)}
                      style={{ width: isVertical ? 26 : 34, height: isVertical ? 26 : 34 }}
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = "none";
                      }}
                    />
                    <div>
                      <div
                        style={{
                          fontWeight: 900,
                          fontSize: isVertical ? "0.95rem" : "1.15rem",
                          color: THEME.colors.black,
                          lineHeight: 1.1,
                        }}
                      >
                        {platform.name}
                      </div>
                      <div
                        style={{
                          fontSize: isVertical ? "0.75rem" : "0.85rem",
                          fontWeight: 800,
                          color: THEME.colors.textMuted,
                          marginTop: 2,
                        }}
                      >
                        {platform.stat}
                      </div>
                    </div>
                  </div>

                  {/* Green LIVE Pill */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      backgroundColor: THEME.colors.green,
                      border: "2px solid #000",
                      borderRadius: 20,
                      padding: "4px 10px",
                      fontSize: "0.8rem",
                      fontWeight: 900,
                      boxShadow: "2px 2px 0 #000",
                    }}
                  >
                    <Check size={12} strokeWidth={3} color="#000" />
                    <span>LIVE</span>
                  </div>
                </NeoCard>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
