import React from "react";
import { staticFile, Img } from "remotion";
import { OrbixLogo } from "./OrbixLogo";
import { ArrowRight, ShieldCheck, Check, Trophy, Flame, Calendar, Code2, Sparkles, QrCode, Users, Layers } from "lucide-react";

const PLATFORMS = [
  { id: "leetcode", name: "LeetCode" },
  { id: "github", name: "GitHub" },
  { id: "codeforces", name: "Codeforces" },
  { id: "codechef", name: "CodeChef" },
  { id: "geeksforgeeks", name: "GeeksforGeeks" },
  { id: "atcoder", name: "AtCoder" },
  { id: "code360", name: "Code360" },
  { id: "interviewbit", name: "InterviewBit" },
  { id: "hackerearth", name: "HackerEarth" },
  { id: "topcoder", name: "TopCoder" },
];

/**
 * Authentic Orbix Homepage (https://theorbix.world) rendered in pure React/CSS
 * for Scene 4 (08.55s - 12.81s). Mirrors Orbix's actual NavBar, Hero headline,
 * embedded live Developer Profile showcase, platform marquee, and real metrics.
 */
export const OrbixHomepage: React.FC<{ scrollY?: number; t?: number }> = ({
  scrollY = 0,
  t = 0,
}) => {
  const pillIndex = Math.floor(t / 1.4) % 3;
  const activePlatforms = [
    { name: "LeetCode", icon: "icons/leetcode.svg" },
    { name: "GitHub", icon: "icons/github.svg" },
    { name: "Codeforces", icon: "icons/codeforces.svg" },
  ];
  const activeOpps = ["Clubs", "Hackathons", "Contests"];
  const curPlatform = activePlatforms[pillIndex];
  const curOpp = activeOpps[pillIndex];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#FAF6EE",
        backgroundImage: "radial-gradient(#d3cbbe 1.4px, transparent 1.4px)",
        backgroundSize: "22px 22px",
        color: "#0F172A",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Montserrat', 'Inter', sans-serif",
      }}
    >
      <div
        style={{
          transform: `translateY(-${scrollY}px)`,
          padding: "24px 48px 60px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* 1. Floating Pill NavBar (exact Orbix design) */}
        <div
          style={{
            width: "92%",
            maxWidth: 1120,
            height: 62,
            borderRadius: 999,
            backgroundColor: "#FFFFFF",
            border: "2.5px solid #000000",
            boxShadow: "4px 4px 0px #000000",
            padding: "0 14px 0 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <OrbixLogo size={32} color="#000000" />
            <span style={{ fontWeight: 900, fontSize: 24, letterSpacing: "-0.03em", color: "#000" }}>
              Orbix
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {[
              { label: "Developers", active: true },
              { label: "Clubs", active: false },
              { label: "Docs", active: false },
              { label: "Blogs", active: false },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  padding: "8px 18px",
                  borderRadius: 999,
                  backgroundColor: item.active ? "#000000" : "transparent",
                  color: item.active ? "#FFFFFF" : "#1E293B",
                  fontWeight: 700,
                  fontSize: 15,
                }}
              >
                {item.label}
              </div>
            ))}
          </div>

          <div
            style={{
              backgroundColor: "#FFE566",
              border: "2px solid #000000",
              boxShadow: "2px 2px 0px #000000",
              borderRadius: 999,
              padding: "9px 20px",
              fontWeight: 800,
              fontSize: 15,
              display: "flex",
              alignItems: "center",
              gap: 6,
              color: "#000",
            }}
          >
            <span>Sign In</span>
            <ArrowRight size={16} strokeWidth={2.5} />
          </div>
        </div>

        {/* 2. Authentic Orbix Hero Section */}
        <div
          style={{
            marginTop: 42,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 14,
            maxWidth: 1080,
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#0F172A",
            }}
          >
            ORBIX FOR DEVELOPERS
          </div>

          <div
            style={{
              fontSize: 44,
              fontWeight: 800,
              lineHeight: 1.24,
              letterSpacing: "-0.04em",
              color: "#000000",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
              <span>A developer tool to connect</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                <span
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "2.5px solid #000000",
                    boxShadow: "3px 3px 0px #000000",
                    borderRadius: 999,
                    padding: "3px 18px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 9,
                    fontSize: 38,
                  }}
                >
                  <Img src={staticFile(curPlatform.icon)} style={{ width: 28, height: 28 }} />
                  <span>{curPlatform.name}</span>
                </span>
                <span>,</span>
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
              <span>and redirecting</span>
              <span
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "2.5px solid #000000",
                  boxShadow: "3px 3px 0px #000000",
                  borderRadius: 999,
                  padding: "3px 18px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  fontSize: 38,
                }}
              >
                <Users size={26} color="#000" />
                <span>{curOpp}</span>
              </span>
              <span>economics for</span>
            </div>

            <div>our developers.</div>
          </div>
        </div>

        {/* 3. Embedded Live Showcase Browser Frame (theorbix.world/profile/u/Vineet-Chandel) */}
        <div
          style={{
            marginTop: 34,
            width: "96%",
            maxWidth: 1180,
            borderRadius: 24,
            border: "2.5px solid #000000",
            boxShadow: "8px 8px 0px #000000",
            backgroundColor: "#FAF6EE",
            overflow: "hidden",
          }}
        >
          {/* Browser bar */}
          <div
            style={{
              height: 44,
              borderBottom: "2px solid #000000",
              padding: "0 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "#FAF6EE",
            }}
          >
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FF5F56", border: "1.5px solid #000" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FFBD2E", border: "1.5px solid #000" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#27C93F", border: "1.5px solid #000" }} />
            </div>
            <div
              style={{
                padding: "4px 18px",
                borderRadius: 999,
                border: "1.5px solid #000",
                backgroundColor: "#FFFFFF",
                fontFamily: "'Space Mono', monospace",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              theorbix.world/profile/u/Vineet-Chandel
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 800 }}>
              <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: "#10B981", border: "1.5px solid #000" }} />
              <span>LIVE PROFILE</span>
            </div>
          </div>

          {/* Embedded Profile Showcase + Card + Stats */}
          <div style={{ padding: "22px 26px", display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", gap: 20 }}>
              {/* Developer Card Preview */}
              <div
                style={{
                  flex: 2.2,
                  backgroundColor: "#FFFFFF",
                  border: "2.5px solid #000",
                  boxShadow: "5px 5px 0 #000",
                  borderRadius: 18,
                  padding: "20px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span
                      style={{
                        backgroundColor: "#A2FF86",
                        border: "2px solid #000",
                        borderRadius: 999,
                        padding: "3px 12px",
                        fontSize: 12,
                        fontWeight: 800,
                      }}
                    >
                      AISHE VERIFIED • PSIT KANPUR
                    </span>
                    <span
                      style={{
                        backgroundColor: "#FFE566",
                        border: "2px solid #000",
                        borderRadius: 999,
                        padding: "3px 12px",
                        fontSize: 12,
                        fontWeight: 800,
                      }}
                    >
                      CAMPUS RANK #37
                    </span>
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: "-0.02em" }}>
                    Vineet Chandel
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#475569" }}>
                    @Vineet-Chandel • 5,499 Solved • 3,180 GitHub Contributions
                  </div>
                  <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                    {PLATFORMS.slice(0, 6).map((p) => (
                      <div
                        key={p.id}
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 9,
                          border: "2px solid #000",
                          backgroundColor: "#FAF6EE",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Img src={staticFile(`icons/${p.id}.svg`)} style={{ width: 20, height: 20 }} />
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#111827",
                    color: "#FFFFFF",
                    border: "2.5px solid #000",
                    boxShadow: "4px 4px 0 #7C3AED",
                    borderRadius: 16,
                    padding: "16px 24px",
                    textAlign: "right",
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#C4B5FD", letterSpacing: "0.1em" }}>
                    ORBIX SCORE V2
                  </div>
                  <div style={{ fontSize: 42, fontWeight: 900, color: "#A2FF86", lineHeight: 1.05 }}>
                    7,420
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#E2E8F0" }}>
                    / 10,000 • TOP 1%
                  </div>
                </div>
              </div>

              {/* Right Quick Card */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#FFE566",
                  border: "2.5px solid #000",
                  boxShadow: "5px 5px 0 #000",
                  borderRadius: 18,
                  padding: "18px 20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 900, textTransform: "uppercase" }}>
                  Get The Card
                </div>
                <div style={{ fontSize: 19, fontWeight: 900, lineHeight: 1.2 }}>
                  16 Coding Portals. 1 Verified Identity.
                </div>
                <div
                  style={{
                    backgroundColor: "#000",
                    color: "#FFF",
                    borderRadius: 10,
                    padding: "8px 14px",
                    fontSize: 13,
                    fontWeight: 800,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                  }}
                >
                  <span>Share Developer Card</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </div>

            {/* 4 Key Platform Metrics Row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
              {[
                { val: "16+", label: "Coding Platforms Synced" },
                { val: "50K+", label: "AISHE Verified Colleges" },
                { val: "10,000", label: "Spam-Proof Score Scale" },
                { val: "100%", label: "SHA-256 Vector Certificates" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "2px solid #000",
                    boxShadow: "3px 3px 0 #000",
                    borderRadius: 14,
                    padding: "14px 16px",
                  }}
                >
                  <div style={{ fontSize: 26, fontWeight: 900, color: "#000" }}>{stat.val}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#475569", marginTop: 2 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Real Screenshot Preview Row visible when scrolled */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div
                style={{
                  borderRadius: 14,
                  border: "2px solid #000",
                  overflow: "hidden",
                  backgroundColor: "#FFF",
                }}
              >
                <Img src={staticFile("screens/ss1.jpeg")} style={{ width: "100%", display: "block" }} />
              </div>
              <div
                style={{
                  borderRadius: 14,
                  border: "2px solid #000",
                  overflow: "hidden",
                  backgroundColor: "#FFF",
                }}
              >
                <Img src={staticFile("screens/ss6.jpeg")} style={{ width: "100%", display: "block" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Dark-mode Orbix Page 1 with 2 tilted mobile phones matching Scene 6 (17.05s - 21.60s).
 */
export const OrbixMobileShowcasePage: React.FC = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#0A0A0F",
        color: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "26px 46px 28px",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Montserrat', 'Inter', sans-serif",
      }}
    >
      {/* Ambient dark top/right purple & yellow sheen */}
      <div
        style={{
          position: "absolute",
          right: -120,
          top: -80,
          width: 640,
          height: 520,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(114,52,255,0.28) 0%, rgba(255,190,40,0.08) 55%, transparent 75%)",
          filter: "blur(40px)",
        }}
      />

      {/* Top Dark NavBar (Pure White OrbixLogo - no box) */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 2,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <OrbixLogo size={32} color="#FFFFFF" />
          <span style={{ fontWeight: 900, fontSize: 22, letterSpacing: "0.02em" }}>ORBIX</span>
        </div>

        <div style={{ display: "flex", gap: 26, fontSize: 14, fontWeight: 600, color: "#CBD5E1" }}>
          <span>Developers</span>
          <span>Clubs</span>
          <span>Score V2</span>
          <span>Leaderboards</span>
        </div>

        <div
          style={{
            backgroundColor: "#FACC15",
            color: "#000000",
            fontWeight: 800,
            fontSize: 13,
            padding: "9px 18px",
            borderRadius: 8,
          }}
        >
          theorbix.world
        </div>
      </div>

      {/* Main Hero Row: Text Left, Dual Tilted Phones Right */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 32,
          flex: 1,
          zIndex: 2,
          padding: "16px 0",
        }}
      >
        {/* Left Headline */}
        <div style={{ flex: 1.05, display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.12, letterSpacing: "-0.02em" }}>
            <span style={{ color: "#FACC15" }}>Your Unified </span>
            <span>Developer Card Across 16+ Platforms</span>
          </div>
          <div style={{ fontSize: 16, lineHeight: 1.55, color: "#94A3B8", maxWidth: 520 }}>
            Connect LeetCode, GitHub, Codeforces, and 13 more portals into one tamper-proof score, live leaderboard rank, and instant QR developer pass.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                backgroundColor: "#FACC15",
                color: "#000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ArrowRight size={18} strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: 15, fontWeight: 700, color: "#FFFFFF" }}>
              Claim Your Verified Card
            </span>
          </div>
        </div>

        {/* Right: Dual Tilted iPhones showing REAL Orbix DevCard (image.png & image2.png) */}
        <div
          style={{
            flex: 1.05,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            position: "relative",
          }}
        >
          {/* Phone 1: Real Orbix Profile Card Front (DevCard/image.png, 932x1626 = 0.573) */}
          <div
            style={{
              width: 248,
              height: 446,
              borderRadius: 32,
              backgroundColor: "#11131C",
              border: "6px solid #1E293B",
              boxShadow: "0 24px 60px rgba(0,0,0,0.85)",
              transform: "rotate(-6deg) translateY(8px)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                height: 20,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#4D32C3",
                flexShrink: 0,
              }}
            >
              <div style={{ width: 60, height: 10, borderRadius: 99, backgroundColor: "#05050A" }} />
            </div>
            <div style={{ flex: 1, overflow: "hidden", backgroundColor: "#11131C" }}>
              <Img
                src={staticFile("screens/image.png")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  objectPosition: "top center",
                  display: "block",
                }}
              />
            </div>
          </div>

          {/* Phone 2: Real Orbix Scan-to-Explore QR Card Back (DevCard/image2.png, 926x1614 = 0.574) */}
          <div
            style={{
              width: 248,
              height: 446,
              borderRadius: 32,
              backgroundColor: "#0E1016",
              border: "6px solid #1E293B",
              boxShadow: "0 24px 60px rgba(0,0,0,0.85)",
              transform: "rotate(7deg) translateY(-8px)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                height: 20,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#0E1016",
                flexShrink: 0,
              }}
            >
              <div style={{ width: 60, height: 10, borderRadius: 99, backgroundColor: "#05050A" }} />
            </div>
            <div style={{ flex: 1, overflow: "hidden", backgroundColor: "#0E1016" }}>
              <Img
                src={staticFile("screens/image2.png")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  objectPosition: "top center",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Platform Marquee Row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 10px",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          opacity: 0.85,
          zIndex: 2,
        }}
      >
        {PLATFORMS.slice(0, 7).map((p) => (
          <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Img src={staticFile(`icons/${p.id}.svg`)} style={{ width: 20, height: 20 }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: "#E2E8F0" }}>{p.name}</span>
          </div>
        ))}
      </div>

      {/* Bottom 4 Metrics Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginTop: 16, zIndex: 2 }}>
        {[
          { val: "16+", title: "Coding Portals", desc: "Real-time sync across competitive & dev profiles" },
          { val: "50K+", title: "AISHE Colleges", desc: "Verified national higher-education directory" },
          { val: "10K", title: "Score Ceiling", desc: "Diminishing-returns spam-proof evaluation" },
          { val: "373d", title: "Active Streaks", desc: "Unified daily consistency across every platform" },
        ].map((card) => (
          <div
            key={card.title}
            style={{
              backgroundColor: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 12,
              padding: "12px 14px",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, color: "#FFFFFF" }}>{card.val}</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#FACC15", marginTop: 2 }}>{card.title}</div>
            <div style={{ fontSize: 10, color: "#94A3B8", marginTop: 3, lineHeight: 1.35 }}>{card.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export interface OrbixFeaturePageProps {
  badge: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  cta: string;
  screenImg: string;
  stats: { val: string; label: string }[];
  accentBg?: string;
  scrollY?: number;
}

/**
 * Reusable Dark Orbix Feature Showcase Page matching Scene 6 pages 2-4 and Scene 8 flips.
 */
export const OrbixFeaturePage: React.FC<OrbixFeaturePageProps> = ({
  badge,
  titleWhite,
  titleAccent,
  subtitle,
  cta,
  screenImg,
  stats,
  accentBg = "rgba(114,52,255,0.34)",
  scrollY = 0,
}) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#0A0A0F",
        color: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        padding: "24px 42px",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Montserrat', 'Inter', sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -100,
          top: -60,
          width: 620,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentBg} 0%, transparent 72%)`,
          filter: "blur(45px)",
        }}
      />

      {/* NavBar (Pure White OrbixLogo - no box) */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <OrbixLogo size={30} color="#FFFFFF" />
          <span style={{ fontWeight: 900, fontSize: 20 }}>ORBIX</span>
        </div>

        <div style={{ display: "flex", gap: 22, fontSize: 13, fontWeight: 600, color: "#CBD5E1" }}>
          <span>Developers</span>
          <span>Clubs</span>
          <span>Workspaces</span>
          <span>Certificates</span>
        </div>

        <div
          style={{
            backgroundColor: "#FACC15",
            color: "#000",
            fontWeight: 800,
            fontSize: 12,
            padding: "8px 16px",
            borderRadius: 8,
          }}
        >
          theorbix.world
        </div>
      </div>

      {/* Hero Split */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 28,
          flex: 1,
          zIndex: 2,
          transform: `translateY(-${scrollY}px)`,
        }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              alignSelf: "flex-start",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#C4B5FD",
              backgroundColor: "rgba(139,92,246,0.18)",
              border: "1px solid rgba(167,139,250,0.4)",
              padding: "4px 12px",
              borderRadius: 99,
            }}
          >
            {badge}
          </div>
          <div style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            <span>{titleWhite} </span>
            <span style={{ color: "#FACC15" }}>{titleAccent}</span>
          </div>
          <div style={{ fontSize: 14, color: "#94A3B8", lineHeight: 1.5 }}>{subtitle}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4 }}>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                backgroundColor: "#FACC15",
                color: "#000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ArrowRight size={16} strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 700 }}>{cta}</span>
          </div>
        </div>

        {/* Real Orbix Screenshot Frame */}
        <div
          style={{
            flex: 1.18,
            borderRadius: 16,
            border: "2px solid rgba(255,255,255,0.22)",
            boxShadow: "0 20px 55px rgba(0,0,0,0.75)",
            overflow: "hidden",
            backgroundColor: "#FFF",
          }}
        >
          <Img src={staticFile(screenImg)} style={{ width: "100%", display: "block" }} />
        </div>
      </div>

      {/* Logos Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 4px",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          opacity: 0.85,
          zIndex: 2,
        }}
      >
        {PLATFORMS.slice(0, 7).map((p) => (
          <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <Img src={staticFile(`icons/${p.id}.svg`)} style={{ width: 18, height: 18 }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#E2E8F0" }}>{p.name}</span>
          </div>
        ))}
      </div>

      {/* Bottom 4 Metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 14, zIndex: 2 }}>
        {stats.map((s) => (
          <div
            key={s.label}
            style={{
              backgroundColor: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 10,
              padding: "10px 14px",
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 800 }}>{s.val}</div>
            <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
