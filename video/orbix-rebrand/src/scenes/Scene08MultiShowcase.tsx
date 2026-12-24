import React from "react";
import {
  AuroraBg,
  GlowBrowserFrame,
  prog,
  easeOut,
  easeInOut,
} from "../components/Effects";
import { OrbixFeaturePage } from "../components/OrbixWebsitePages";

interface Props {
  t: number;
}

const CAROUSEL_PAGES = [
  {
    badge: "PRACTICE ANALYTICS",
    titleWhite: "5,499 Problems Synced",
    titleAccent: "Across 16 Portals",
    subtitle: "Topic strength radar, active day streaks, and unified submission logs in one view.",
    cta: "View Practice Heatmap",
    screenImg: "screens/ss1.jpeg",
    accentBg: "rgba(114,52,255,0.34)",
    stats: [
      { val: "5,499", label: "Total Solved" },
      { val: "373d", label: "Active Streak" },
      { val: "16+", label: "Platforms" },
      { val: "Real-Time", label: "Redis Cache" },
    ],
  },
  {
    badge: "DEVELOPMENT INTELLIGENCE",
    titleWhite: "Open-Source Commits &",
    titleAccent: "GitHub Mastery",
    subtitle: "Track public repositories, stars, merged PRs, and coding consistency automatically.",
    cta: "Sync GitHub Profile",
    screenImg: "screens/ss2.jpeg",
    accentBg: "rgba(59,130,246,0.34)",
    stats: [
      { val: "3,180", label: "Contributions" },
      { val: "62", label: "Repositories" },
      { val: "1,420", label: "Stars Earned" },
      { val: "3-Way", label: "Diff Protected" },
    ],
  },
  {
    badge: "FLAGSHIP PROJECT SHOWCASE",
    titleWhite: "Verify Production",
    titleAccent: "Engineering Work",
    subtitle: "Display live deployments and repositories with override protection from manual edits.",
    cta: "Showcase Projects",
    screenImg: "screens/ss3.jpeg",
    accentBg: "rgba(16,185,129,0.28)",
    stats: [
      { val: "4/4", label: "Showcased" },
      { val: "GitHub", label: "Auto-Synced" },
      { val: "Zero", label: "Override Loss" },
      { val: "1-Click", label: "Recruiter View" },
    ],
  },
  {
    badge: "LIVE EVENT RADAR",
    titleWhite: "Every Coding Contest",
    titleAccent: "On One Calendar",
    subtitle: "Never miss Codeforces, LeetCode, or CodeChef Starters with instant countdown timers.",
    cta: "Open Event Tracker",
    screenImg: "screens/ss4.jpeg",
    accentBg: "rgba(249,115,22,0.32)",
    stats: [
      { val: "36+", label: "Upcoming Contests" },
      { val: "Live", label: "Countdowns" },
      { val: "QR", label: "Venue Passes" },
      { val: "Instant", label: "RSVP Forms" },
    ],
  },
  {
    badge: "CAMPUS CHAPTER SUITE",
    titleWhite: "Verified College Clubs",
    titleAccent: "& Team Workspaces",
    subtitle: "Departments, Kanban tasks, channels, Orbits recognition, and Bayesian club credibility.",
    cta: "Explore Club Portal",
    screenImg: "screens/ss6.jpeg",
    accentBg: "rgba(139,92,246,0.34)",
    stats: [
      { val: "5-Stage", label: "Club Audit" },
      { val: "Orbits", label: "Peer Ledger" },
      { val: "RBAC", label: "Role Permissions" },
      { val: "0–100", label: "Credibility" },
    ],
  },
  {
    badge: "16+ INTEGRATIONS HUB",
    titleWhite: "Connect Every Coding",
    titleAccent: "Profile In One Place",
    subtitle:
      "Link LeetCode, Codeforces, CodeChef, GitHub, and 12 more portals into one unified, spam-proof developer identity.",
    cta: "Start With One Profile",
    screenImg: "screens/ss8.jpeg",
    accentBg: "rgba(255,94,36,0.35)",
    stats: [
      { val: "16+", label: "Platforms" },
      { val: "50K+", label: "AISHE Colleges" },
      { val: "0–10K", label: "Orbix Score" },
      { val: "Instant", label: "QR Verification" },
    ],
  },
];

/**
 * Scene 8 (29.35s - 35.54s):
 * - 29.35s-32.25s: 4 fanned Orbix UI cards + bottom-left frosted glass card
 * - 32.25s-33.75s: Rapid upward vertical carousel flip across 6 Orbix cards
 * - 33.75s-35.54s: Centered "Premium UI Design" showcase -> flash to white
 */
export const Scene08MultiShowcase: React.FC<Props> = ({ t }) => {
  const isStackPhase = t >= 32.22;
  const isHeroEnd = t >= 33.72;

  // Phase A: Multi-card spread + glass card slide-up
  const spreadIn = easeOut(prog(t, 29.35, 29.95));
  const glassIn = easeOut(prog(t, 29.88, 30.55));
  const glassTextProg = prog(t, 29.95, 31.15);
  const driftPhaseA = prog(t, 29.95, 32.22);

  // Phase B: Rapid vertical stack flip (32.22 - 33.72 -> indices 0..5)
  const flipProgress = prog(t, 32.22, 33.72) * 5;
  const activeIdx = Math.min(5, Math.floor(flipProgress));
  const frac = flipProgress - activeIdx;

  // Phase C: "Premium UI Design" header + warm glow + white flash at 35.46 - 35.54
  const uiHeaderIn = easeOut(prog(t, 33.72, 34.12));
  const heroScroll = easeInOut(prog(t, 34.15, 35.40)) * 55;
  const whiteFlash = easeInOut(prog(t, 35.42, 35.54));

  const glassTitle = "unified platform";
  const typedGlassTitle = glassTitle.slice(
    0,
    Math.floor(Math.min(1, glassTextProg * 1.8) * glassTitle.length)
  );

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <AuroraBg
        t={t}
        variant={isHeroEnd ? "dark-orange-purple" : "dark-purple"}
        intensity={1.05}
      />

      {!isStackPhase ? (
        /* Phase A: Fanned 4 Cards + Bottom-Left Frosted Glass Card */
        <div style={{ position: "absolute", inset: 0 }}>
          {/* Faint "Build" top-left label */}
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 48,
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
              fontSize: 72,
              color: "rgba(255,255,255,0.22)",
              opacity: spreadIn,
            }}
          >
            Build
          </div>

          {/* Top-Left Background Card */}
          <div
            style={{
              position: "absolute",
              left: -120 + spreadIn * 140 - driftPhaseA * 30,
              top: 170,
              transform: "scale(0.32)",
              transformOrigin: "top left",
              opacity: 0.9 * spreadIn,
            }}
          >
            <GlowBrowserFrame width={1320} height={840} glowMix={0.3}>
              <OrbixFeaturePage {...CAROUSEL_PAGES[1]} />
            </GlowBrowserFrame>
          </div>

          {/* Top-Right Background Card */}
          <div
            style={{
              position: "absolute",
              right: 220 - spreadIn * 100 - driftPhaseA * 25,
              top: 75,
              transform: "scale(0.38)",
              transformOrigin: "top right",
              opacity: 0.92 * spreadIn,
            }}
          >
            <GlowBrowserFrame width={1320} height={840} glowMix={1}>
              <OrbixFeaturePage {...CAROUSEL_PAGES[2]} />
            </GlowBrowserFrame>
          </div>

          {/* Bottom-Right Background Card */}
          <div
            style={{
              position: "absolute",
              right: 260 - spreadIn * 60 + driftPhaseA * 20,
              bottom: 35,
              transform: "scale(0.32)",
              transformOrigin: "bottom right",
              opacity: 0.9 * spreadIn,
            }}
          >
            <GlowBrowserFrame width={1320} height={840} glowMix={0.9}>
              <OrbixFeaturePage {...CAROUSEL_PAGES[3]} />
            </GlowBrowserFrame>
          </div>

          {/* Main Center Hero Card */}
          <div
            style={{
              position: "absolute",
              left: "51%",
              top: "51%",
              transform: `translate(-50%, -50%) translateX(${(1 - spreadIn) * -320 + driftPhaseA * 20}px) scale(${0.62 + 0.04 * driftPhaseA})`,
              zIndex: 10,
            }}
          >
            <GlowBrowserFrame width={1320} height={840} glowMix={1}>
              <OrbixFeaturePage {...CAROUSEL_PAGES[0]} />
            </GlowBrowserFrame>
          </div>

          {/* Bottom-Left Frosted Indigo Glass Overlay Card */}
          <div
            style={{
              position: "absolute",
              left: 115,
              bottom: -24 + (1 - glassIn) * 320,
              width: 470,
              height: 515,
              borderRadius: 24,
              background:
                "linear-gradient(155deg, rgba(84,48,220,0.42) 0%, rgba(28,16,78,0.88) 70%, rgba(12,8,34,0.96) 100%)",
              backdropFilter: "blur(24px)",
              border: "2px solid rgba(139,92,246,0.58)",
              boxShadow: "0 28px 80px rgba(0,0,0,0.85)",
              padding: "46px 38px",
              zIndex: 20,
              opacity: glassIn,
              color: "#FFFFFF",
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 700, color: "#D8C7FF", display: "flex", alignItems: "center" }}>
              <span>{typedGlassTitle}</span>
              <span
                style={{
                  display: "inline-block",
                  width: 3,
                  height: 36,
                  backgroundColor: "#8B5CF6",
                  marginLeft: 5,
                }}
              />
            </div>
            <div
              style={{
                marginTop: 22,
                fontSize: 18,
                lineHeight: 1.55,
                color: "rgba(255,255,255,0.86)",
                opacity: prog(t, 30.25, 30.75),
              }}
            >
              Our unified platform empowers students and campus clubs with real-time coding insights, verified credentials, and seamless event operations.
            </div>
            <div
              style={{
                marginTop: 28,
                fontSize: 17,
                lineHeight: 1.5,
                color: "#E2E8F0",
                opacity: prog(t, 30.90, 31.35),
              }}
            >
              Built for{" "}
              <span style={{ color: "#7C5CFF", fontWeight: 700 }}>
                scalability and verified proof of work.
              </span>
            </div>
          </div>
        </div>
      ) : !isHeroEnd ? (
        /* Phase B: Rapid Upward Vertical Flip Stack */
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {[-2, -1, 0, 1].map((offset) => {
            const idx = activeIdx + offset;
            if (idx < 0 || idx >= CAROUSEL_PAGES.length) return null;
            const pos = offset - frac;
            const y = pos * 520;
            const sc = 0.88 - Math.abs(pos) * 0.22;
            const op = Math.max(0, 1 - Math.abs(pos) * 0.48);

            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  transform: `translateY(${y}px) scale(${sc})`,
                  opacity: op,
                  zIndex: 20 - Math.round(Math.abs(pos) * 5),
                }}
              >
                <GlowBrowserFrame width={1320} height={840} glowMix={0.85}>
                  <OrbixFeaturePage {...CAROUSEL_PAGES[idx]} />
                </GlowBrowserFrame>
              </div>
            );
          })}
        </div>
      ) : (
        /* Phase C: "Premium UI Design" Hero Center Card */
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingBottom: 0,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 66,
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
              fontSize: 82,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
              opacity: uiHeaderIn,
              transform: `translateY(${(1 - uiHeaderIn) * 24}px)`,
            }}
          >
            Premium UI Design
          </div>

          <div
            style={{
              transform: `translateY(${88 + heroScroll}px) scale(0.86)`,
              transformOrigin: "bottom center",
            }}
          >
            <GlowBrowserFrame width={1320} height={840} glowMix={1}>
              <OrbixFeaturePage {...CAROUSEL_PAGES[5]} scrollY={heroScroll} />
            </GlowBrowserFrame>
          </div>
        </div>
      )}

      {/* Bright White Transition Flash (35.42s - 35.54s) */}
      {whiteFlash > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#FFFFFF",
            opacity: whiteFlash,
            zIndex: 50,
          }}
        />
      )}
    </div>
  );
};
