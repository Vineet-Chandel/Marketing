import React from "react";
import { useCurrentFrame, spring, useVideoConfig, staticFile, Img, interpolate } from "remotion";
import { THEME } from "../theme";
import { BrowserMockup } from "../components/BrowserMockup";
import { Sticker } from "../components/Sticker";
import { SceneProps } from "../types";

export const Scene6Dashboard: React.FC<SceneProps> = ({ isVertical = false }) => {
  const frame = useCurrentFrame();
  const relFrame = frame;
  const { fps } = useVideoConfig();

  // 3-Stage camera zooms and pans across real UI sections
  const zoom = interpolate(
    relFrame,
    [0, 30, 80, 110, 160, 190, 270],
    [1, 1, 1.25, 1.3, 1.15, 1.28, 1.05],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const panX = interpolate(
    relFrame,
    [0, 30, 80, 110, 160, 190, 270],
    [0, 0, -60, -90, 0, 50, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const panY = interpolate(
    relFrame,
    [0, 30, 80, 110, 160, 190, 270],
    [0, 0, -40, -60, 20, -50, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Sticker animations
  const s1 = spring({ frame: Math.max(0, relFrame - 10), fps, config: { damping: 10 } });
  const s2 = spring({ frame: Math.max(0, relFrame - 35), fps, config: { damping: 10 } });
  const s3 = spring({ frame: Math.max(0, relFrame - 70), fps, config: { damping: 10 } });
  const s4 = spring({ frame: Math.max(0, relFrame - 110), fps, config: { damping: 10 } });

  // Timeline timecode
  const seconds = Math.floor(frame / 30);
  const subFrames = frame % 30;
  const timecode = `00:00:${seconds.toString().padStart(2, "0")}:${subFrames.toString().padStart(2, "0")}`;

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
        ORBIX DASHBOARD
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
            <span>★ DASHBOARDS</span>
            <span>★ CONTEST TRACKERS</span>
            <span>★ RATING TRENDS</span>
            <span>★ MULTI-PLATFORM PRACTICE HEATMAPS</span>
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
            <span>⚡ 5,499 SUBMISSIONS SYNCED</span>
            <span>⚡ 373-DAY ACTIVE STREAK</span>
            <span>⚡ STARTERS 265 COUNTDOWN</span>
            <span>⚡ ZERO MANUAL LOGGING</span>
          </div>
        ))}
      </div>

      {/* Cinematic Timeline REC Overlay */}
      <div
        style={{
          position: "absolute",
          top: isVertical ? 65 : 50,
          right: 40,
          display: "flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: "#000000",
          color: "#FFFFFF",
          padding: "6px 16px",
          borderRadius: 8,
          border: "2px solid #FFE566",
          zIndex: 60,
          boxShadow: "3px 3px 0 #000",
          fontSize: "0.95rem",
          fontWeight: 900,
          fontFamily: "'Space Mono', monospace",
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: "#FF6B6B",
            opacity: frame % 20 < 10 ? 1 : 0.3,
          }}
        />
        <span>REC {timecode}</span>
      </div>

      {/* Main Browser Mockup Container */}
      <div
        style={{
          position: "relative",
          width: isVertical ? "92%" : "84%",
          maxWidth: 1560,
          height: isVertical ? 720 : 760,
          transform: `scale(${isVertical ? 0.82 : 0.96})`,
          marginTop: isVertical ? 20 : 10,
          zIndex: 30,
        }}
      >
        <BrowserMockup
          url="theorbix.world/dashboard/u/vineet-chandel"
          title="Orbix — Multi-Platform Practice, Rating History & Event Tracker"
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
              transition: "transform 0.05s ease-out",
              backgroundColor: "#FFFDF5",
            }}
          >
            {relFrame < 140 ? (
              <Img
                src={staticFile("images/practice_platforms.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            ) : (
              <Img
                src={staticFile("images/event_tracker.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            )}
          </div>
        </BrowserMockup>

        {/* Sticker 1: Streak */}
        <div
          style={{
            position: "absolute",
            top: -24,
            left: 20,
            transform: `scale(${s1})`,
            zIndex: 50,
          }}
        >
          <Sticker
            text="🔥 373-DAY ACTIVE STREAK"
            bg={THEME.colors.red}
            color="#FFF"
            rotate={-4}
          />
        </div>

        {/* Sticker 2: 5,499 Submissions */}
        <div
          style={{
            position: "absolute",
            top: -20,
            right: 40,
            transform: `scale(${s2})`,
            zIndex: 50,
          }}
        >
          <Sticker
            text="⚡ 5,499 SUBMISSIONS SYNCED"
            bg={THEME.colors.yellow}
            color="#000"
            rotate={3}
          />
        </div>

        {/* Sticker 3: Contest Tracker */}
        <div
          style={{
            position: "absolute",
            bottom: 25,
            left: 30,
            transform: `scale(${s3})`,
            zIndex: 50,
          }}
        >
          <Sticker
            text="🎯 LIVE CONTEST RADAR"
            bg={THEME.colors.green}
            color="#000"
            rotate={-3}
          />
        </div>

        {/* Sticker 4: Official APIs Verified */}
        <div
          style={{
            position: "absolute",
            bottom: 20,
            right: 40,
            transform: `scale(${s4})`,
            zIndex: 50,
          }}
        >
          <Sticker
            text="🛡️ OFFICIAL APIS VERIFIED"
            bg={THEME.colors.blue}
            color="#000"
            rotate={4}
          />
        </div>
      </div>
    </div>
  );
};
