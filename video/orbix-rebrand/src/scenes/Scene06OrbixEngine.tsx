import React from "react";
import {
  AuroraBg,
  GlowBrowserFrame,
  prog,
  easeOut,
  easeInOut,
} from "../components/Effects";
import {
  OrbixMobileShowcasePage,
  OrbixFeaturePage,
} from "../components/OrbixWebsitePages";

interface Props {
  t: number;
}

const PAGES = [
  {
    badge: "ORBIX SCORE V2 & LEADERBOARDS",
    titleWhite: "Live College & Global",
    titleAccent: "Developer Rankings",
    subtitle:
      "Evaluate 6 canonical skill pillars with diminishing-returns curves across 50,000+ AISHE colleges—zero grinding exploits.",
    cta: "Explore Live Standings",
    screenImg: "screens/ss7.jpeg",
    accentBg: "rgba(250,204,21,0.22)",
    stats: [
      { val: "0–10K", label: "Bounded Score V2" },
      { val: "6 Pillars", label: "Skill Evaluation" },
      { val: "50K+", label: "AISHE Colleges" },
      { val: "100%", label: "Anti-Spam Verified" },
    ],
  },
  {
    badge: "16+ DEVELOPER PORTAL INTEGRATIONS",
    titleWhite: "Sync Every Coding Profile",
    titleAccent: "In One Click",
    subtitle:
      "Pull LeetCode, GitHub, Codeforces, CodeChef, GFG, AtCoder, Kaggle, and Substack with 3-way project diff merge protection.",
    cta: "Connect Your Profiles",
    screenImg: "screens/ss2.jpeg",
    accentBg: "rgba(99,102,241,0.34)",
    stats: [
      { val: "16+", label: "Platforms Synced" },
      { val: "3-Way", label: "GitHub Diff Merge" },
      { val: "7-Dim", label: "ATS Resume AST" },
      { val: "1 Hr", label: "Redis Cache Freshness" },
    ],
  },
  {
    badge: "CAMPUS CLUBS & WORKSPACE SUITE",
    titleWhite: "Run Verified Chapters,",
    titleAccent: "Events & Certificates",
    subtitle:
      "Replace fragmented forms and chats with dynamic registration branching, live camera QR check-in, and SHA-256 vector PDFs.",
    cta: "Launch Club Workspace",
    screenImg: "screens/ss6.jpeg",
    accentBg: "rgba(16,185,129,0.28)",
    stats: [
      { val: "5-Stage", label: "Club Verification" },
      { val: "0–100", label: "Bayesian Credibility" },
      { val: "Live QR", label: "Venue Check-In" },
      { val: "SHA-256", label: "Vector Certificates" },
    ],
  },
];

/**
 * Scene 6 (16.12s - 25.10s):
 * - 16.12s-17.05s: "Orbix Engine" sweeps across with ghost echoes
 * - 17.05s-21.60s: 3D tilted browser + dual mobile phones with pan & zoom
 * - 21.60s-25.10s: 3 neon purple frame-wipe transitions across 3 more Orbix pages
 */
export const Scene06OrbixEngine: React.FC<Props> = ({ t }) => {
  const isBrowserPhase = t >= 17.02;

  // Phase A: "Orbix Engine" kinetic intro
  const titleSlide = easeOut(prog(t, 16.14, 16.82));
  const titleExit = easeInOut(prog(t, 16.84, 17.06));

  // Phase B: 3D perspective browser frame + camera pan/zoom
  const cardEnter = easeOut(prog(t, 17.02, 17.42));
  const zoomLeftIn = easeInOut(prog(t, 18.60, 19.25));
  const panRight = easeInOut(prog(t, 19.75, 20.42));
  const zoomOutAll = easeInOut(prog(t, 20.92, 21.52));

  // Camera scale & offsets for Page 1
  const p1ZoomAmt = zoomLeftIn * (1 - zoomOutAll);
  const camScale = 1 + 0.56 * p1ZoomAmt;
  const camX =
    zoomLeftIn * (1 - panRight) * (1 - zoomOutAll) * 320 +
    panRight * (1 - zoomOutAll) * -320;
  const camY = p1ZoomAmt * 40;

  // Page switches with purple frame wipe bursts at 21.60, 22.65, 23.65
  const pageIdx = t < 21.60 ? 0 : t < 22.65 ? 1 : t < 23.65 ? 2 : 3;
  const wipeTime =
    pageIdx === 1
      ? prog(t, 21.55, 22.05)
      : pageIdx === 2
      ? prog(t, 22.60, 23.10)
      : pageIdx === 3
      ? prog(t, 23.60, 24.10)
      : 0;

  const finalExit = easeInOut(prog(t, 24.78, 25.10));

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <AuroraBg t={t} variant="dark-purple" intensity={1.0} />

      {/* Subtle dotted matrix on left edge (matches 00:16.4) */}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 120,
          width: 240,
          height: 300,
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.28) 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
          opacity: isBrowserPhase ? 0.15 : 0.7,
        }}
      />

      {!isBrowserPhase ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: 1 - titleExit,
            transform: `translateX(${(1 - titleSlide) * 760 - titleExit * 420}px)`,
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 700,
            fontSize: 215,
            letterSpacing: "-0.03em",
            whiteSpace: "nowrap",
          }}
        >
          {/* Ghost trails above/below */}
          <span
            style={{
              position: "absolute",
              transform: "translate(32px, -68px)",
              color: "rgba(255,255,255,0.06)",
            }}
          >
            Orbix Engine
          </span>
          <span
            style={{
              position: "absolute",
              transform: "translate(18px, 68px)",
              color: "rgba(255,255,255,0.06)",
            }}
          >
            Orbix Engine
          </span>
          <span
            style={{
              background:
                "linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 55%, #B89BFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Orbix Engine
          </span>
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: 1600,
            opacity: cardEnter * (1 - finalExit),
          }}
        >
          <div
            style={{
              transform: `translateX(${(1 - cardEnter) * 500 + finalExit * 820 + (pageIdx === 0 ? camX : 0)}px) translateY(${pageIdx === 0 ? camY : 0}px) scale(${pageIdx === 0 ? camScale : 0.98}) rotateY(${pageIdx === 0 ? -9 + p1ZoomAmt * 7 : -6}deg) rotateX(2deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            <GlowBrowserFrame width={1320} height={840} borderRadius={26} glowMix={1}>
              {pageIdx === 0 ? (
                <OrbixMobileShowcasePage />
              ) : (
                <OrbixFeaturePage {...PAGES[pageIdx - 1]} />
              )}
            </GlowBrowserFrame>
          </div>

          {/* 3-Ring Neon Purple Frame Wipe Overlay at page switches */}
          {wipeTime > 0 && wipeTime < 1 && (
            <>
              {[0, 1, 2].map((idx) => {
                const wProg = easeOut(
                  Math.max(0, Math.min(1, (wipeTime - idx * 0.1) / 0.7))
                );
                const ringOpacity = Math.sin(wProg * Math.PI);
                return (
                  <div
                    key={idx}
                    style={{
                      position: "absolute",
                      width: 1280 + idx * 70,
                      height: 820 + idx * 44,
                      borderRadius: 28,
                      border: "3px solid rgba(167,139,250,0.85)",
                      boxShadow: "0 0 32px rgba(124,58,237,0.85)",
                      transform: `translateX(${(1 - wProg) * -280 + wProg * 280}px) scale(${0.94 + wProg * 0.12})`,
                      opacity: ringOpacity * 0.85,
                      pointerEvents: "none",
                    }}
                  />
                );
              })}
            </>
          )}
        </div>
      )}
    </div>
  );
};
