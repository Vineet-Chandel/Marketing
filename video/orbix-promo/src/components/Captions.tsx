import React from "react";
import { useCurrentFrame, spring, useVideoConfig } from "remotion";
import { THEME } from "../theme";

interface CaptionsProps {
  isVertical?: boolean;
}

const SCRIPT_SECTIONS = [
  {
    start: 0,
    end: 120,
    text: "LeetCode here, GitHub there, Codeforces somewhere else...",
  },
  {
    start: 120,
    end: 270,
    text: "And nobody can see it all at once.",
  },
  {
    start: 270,
    end: 420,
    text: "Meet Orbix. One identity for all your code.",
  },
  {
    start: 420,
    end: 720,
    text: "Connect 16 platforms and watch them sync live.",
  },
  {
    start: 720,
    end: 960,
    text: "One score across 6 pillars. Spam-proof, can't be grinded.",
  },
  {
    start: 960,
    end: 1230,
    text: "Track every contest, every streak, every trend, in one place.",
  },
  {
    start: 1230,
    end: 1440,
    text: "See where you stand in your college and across India.",
  },
  {
    start: 1440,
    end: 1620,
    text: "Join campus events, collect certificates, and share your card.",
  },
  {
    start: 1620,
    end: 1800,
    text: "Your code deserves a spotlight. theorbix.world",
  },
];

export const Captions: React.FC<CaptionsProps> = ({ isVertical = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentSection = SCRIPT_SECTIONS.find(
    (s) => frame >= s.start && frame < s.end
  );

  if (!currentSection) return null;

  const relFrame = frame - currentSection.start;
  const enterScale = spring({
    frame: relFrame,
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 140 },
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: isVertical ? 90 : 50,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 30px",
        zIndex: 100,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: THEME.colors.black,
          color: THEME.colors.yellow,
          padding: isVertical ? "14px 24px" : "12px 28px",
          borderRadius: THEME.radii.full,
          border: "3px solid #FFFFFF",
          boxShadow: "0 6px 0 rgba(0,0,0,0.5)",
          fontSize: isVertical ? "1.5rem" : "1.7rem",
          fontWeight: 900,
          textAlign: "center",
          maxWidth: isVertical ? "92%" : "80%",
          lineHeight: 1.25,
          letterSpacing: "0.5px",
          transform: `scale(${enterScale})`,
        }}
      >
        {currentSection.text}
      </div>
    </div>
  );
};
