import React from "react";
import { useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { THEME } from "../theme";
import { NeoCard } from "../components/NeoCard";
import { Confetti } from "../components/Confetti";
import { SceneProps } from "../types";
import {
  QrCode,
  Share2,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Check,
  Award,
  Flame,
  Zap,
  GraduationCap,
  ExternalLink,
} from "lucide-react";

export const Scene8EventsCard: React.FC<SceneProps> = ({ isVertical = false }) => {
  const frame = useCurrentFrame();
  const relFrame = frame;
  const { fps } = useVideoConfig();

  // Animations
  const leftCardSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 11, mass: 0.8, stiffness: 140 },
  });

  const rightCardSpring = spring({
    frame: Math.max(0, relFrame - 15),
    fps,
    config: { damping: 10, mass: 0.85, stiffness: 130 },
  });

  const stickerSpring1 = spring({
    frame: Math.max(0, relFrame - 25),
    fps,
    config: { damping: 9, mass: 0.6, stiffness: 160 },
  });

  const stickerSpring2 = spring({
    frame: Math.max(0, relFrame - 40),
    fps,
    config: { damping: 9, mass: 0.6, stiffness: 160 },
  });

  const stickerSpring3 = spring({
    frame: Math.max(0, relFrame - 55),
    fps,
    config: { damping: 9, mass: 0.6, stiffness: 160 },
  });

  // 3D Tilt for Developer Card
  const tiltY = interpolate(relFrame, [15, 45, 90, 150], [18, -4, 2, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tiltX = interpolate(relFrame, [15, 45, 90, 150], [-8, 3, -1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Checklist ticks
  const chk1 = relFrame >= 35;
  const chk2 = relFrame >= 55;
  const chk3 = relFrame >= 75;

  // Background marquee ticker movement
  const tickerOffset = (relFrame * 2.5) % 800;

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
      {/* 1. Prominent Neo-Brutalist Grid Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.07) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(0,0,0,0.07) 1.5px, transparent 1.5px)",
          backgroundSize: isVertical ? "48px 48px" : "40px 40px",
        }}
      />

      {/* Decorative Large Neo-Brutalist Watermark in Background */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: "translate(-50%, -50%) rotate(-6deg)",
          fontSize: isVertical ? "6.5rem" : "11rem",
          fontWeight: 900,
          color: "rgba(0,0,0,0.03)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          fontFamily: "'Archivo Black', sans-serif",
          letterSpacing: "4px",
          userSelect: "none",
        }}
      >
        ORBIX VERIFIED CARD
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
            <span>★ CAMPUS CLUBS & CHAPTERS</span>
            <span>★ LIVE QR ENTRY PASSES</span>
            <span>★ ORBIX DEVELOPER CARD</span>
            <span>★ 16 PLATFORMS UNIFIED</span>
            <span>★ SPAM-PROOF PROOF OF WORK</span>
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
            <span>⚡ THEORBIX.WORLD</span>
            <span>⚡ INSTANT CERTIFICATES</span>
            <span>⚡ PSIT KANPUR HUB</span>
            <span>⚡ SCORE 7,420 / 10,000</span>
            <span>⚡ SHARE TO LINKEDIN & INSTAGRAM</span>
          </div>
        ))}
      </div>

      {/* Confetti Celebration */}
      <Confetti count={40} startFrame={20} />

      {/* 4. Top Header Neo-Brutalist Pill */}
      <div
        style={{
          position: "absolute",
          top: isVertical ? 68 : 54,
          zIndex: 35,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            backgroundColor: "#000",
            color: "#FFF",
            padding: isVertical ? "12px 28px" : "8px 22px",
            borderRadius: 30,
            border: "3px solid #000",
            boxShadow: "4px 4px 0 #000",
            fontWeight: 900,
            fontSize: isVertical ? "1.3rem" : "1.15rem",
            display: "flex",
            alignItems: "center",
            gap: 10,
            letterSpacing: "0.5px",
            textTransform: "uppercase",
          }}
        >
          <Sparkles size={isVertical ? 22 : 18} color={THEME.colors.yellow} />
          <span>Campus Events • Live QR Passes • Shareable Card</span>
        </div>
      </div>

      {/* 5. MAIN CONTENT SHOWCASE */}
      {!isVertical ? (
        /* LANDSCAPE 16:9 DUAL-CARD COMPOSITION */
        <div
          style={{
            width: "92%",
            maxWidth: 1720,
            display: "flex",
            alignItems: "stretch",
            justifyContent: "center",
            gap: 28,
            marginTop: 18,
            zIndex: 30,
          }}
        >
          {/* LEFT CARD: Campus Event & Live QR Entry Pass */}
          <div
            style={{
              flex: "0 0 620px",
              transform: `scale(${leftCardSpring})`,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <NeoCard
              bg="#FFFFFF"
              shadow={THEME.shadows.cardLarge}
              style={{
                padding: "26px 30px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
                gap: 16,
              }}
            >
              {/* Event Header */}
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Calendar size={22} color={THEME.colors.red} />
                    <span
                      style={{
                        fontSize: "0.9rem",
                        fontWeight: 900,
                        color: THEME.colors.red,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      CAMPUS CLUBS & CHAPTERS
                    </span>
                  </div>
                  <span
                    style={{
                      backgroundColor: THEME.colors.yellow,
                      padding: "4px 12px",
                      borderRadius: 6,
                      border: "2px solid #000",
                      fontWeight: 900,
                      fontSize: "0.8rem",
                      boxShadow: "2px 2px 0 #000",
                    }}
                  >
                    LIVE EVENT
                  </span>
                </div>

                <h3
                  style={{
                    margin: 0,
                    fontSize: "1.9rem",
                    fontWeight: 900,
                    lineHeight: 1.2,
                    color: THEME.colors.black,
                  }}
                >
                  CodeChef Starters 265 & Campus Hackathon
                </h3>

                <div
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 800,
                    color: THEME.colors.textMuted,
                    marginTop: 8,
                  }}
                >
                  Organized by AWS SBG & GDG on Campus • PSIT Kanpur Hub
                </div>
              </div>

              {/* QR Code Entry Pass Box */}
              <div
                style={{
                  backgroundColor: THEME.colors.green,
                  border: THEME.borders.standard,
                  borderRadius: 16,
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  boxShadow: THEME.shadows.cardSmall,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div
                    style={{
                      backgroundColor: "#FFF",
                      border: "3px solid #000",
                      padding: 10,
                      borderRadius: 12,
                      boxShadow: "3px 3px 0 #000",
                    }}
                  >
                    <QrCode size={56} color="#000" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 900, fontSize: "1.25rem", color: "#000" }}>
                      LIVE QR ENTRY PASS
                    </div>
                    <div style={{ fontSize: "0.85rem", fontWeight: 800, color: "#111", marginTop: 2 }}>
                      Attendee: Vineet Singh (PSIT)
                    </div>
                    <div
                      style={{
                        display: "inline-block",
                        marginTop: 6,
                        backgroundColor: "#000",
                        color: "#FFF",
                        padding: "2px 8px",
                        borderRadius: 4,
                        fontSize: "0.75rem",
                        fontWeight: 900,
                      }}
                    >
                      ADMIT ONE • VERIFIED
                    </div>
                  </div>
                </div>

                <CheckCircle2 size={36} color="#000" strokeWidth={2.5} />
              </div>

              {/* Event Perks Mini Row */}
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  fontSize: "0.8rem",
                  fontWeight: 900,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    backgroundColor: "#F4F4F4",
                    border: "2px solid #000",
                    borderRadius: 8,
                    padding: "8px",
                    textAlign: "center",
                  }}
                >
                  🏆 Leaderboard Linked
                </div>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: "#F4F4F4",
                    border: "2px solid #000",
                    borderRadius: 8,
                    padding: "8px",
                    textAlign: "center",
                  }}
                >
                  📜 Smart Certificate
                </div>
              </div>
            </NeoCard>
          </div>

          {/* RIGHT CARD: Official 3D Orbix Developer Card */}
          <div
            style={{
              flex: "1 1 880px",
              transform: `scale(${rightCardSpring}) perspective(1000px) rotateY(${tiltY}deg) rotateX(${tiltX}deg)`,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <NeoCard
              bg={THEME.colors.yellow}
              shadow={THEME.shadows.cardLarge}
              style={{
                padding: "26px 34px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              {/* Card Top Pill & Logo */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: THEME.borders.standard,
                  paddingBottom: 12,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Sparkles size={24} color="#000" />
                  <span style={{ fontWeight: 900, fontSize: "1.7rem", letterSpacing: "-0.5px" }}>
                    ORBIX DEVELOPER CARD
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: THEME.colors.black,
                    color: THEME.colors.white,
                    padding: "6px 14px",
                    borderRadius: THEME.radii.full,
                    fontSize: "0.85rem",
                    fontWeight: 900,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    boxShadow: "2px 2px 0 #FFF",
                  }}
                >
                  <ShieldCheck size={16} color={THEME.colors.green} />
                  <span>OFFICIAL VERIFIED IDENTITY</span>
                </div>
              </div>

              {/* User Info & Score Counter */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: "2rem", fontWeight: 900, color: "#000", lineHeight: 1.1 }}>
                    Vineet Singh
                  </div>
                  <div style={{ fontSize: "1rem", fontWeight: 800, color: THEME.colors.textMuted, marginTop: 4 }}>
                    @Vineet-Chandel • PSIT Kanpur (AISHE: C-46844)
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    <span
                      style={{
                        backgroundColor: THEME.colors.red,
                        color: "#FFF",
                        padding: "2px 8px",
                        borderRadius: 4,
                        border: "2px solid #000",
                        fontSize: "0.8rem",
                        fontWeight: 900,
                      }}
                    >
                      COLLEGE RANK #37
                    </span>
                    <span
                      style={{
                        backgroundColor: THEME.colors.green,
                        color: "#000",
                        padding: "2px 8px",
                        borderRadius: 4,
                        border: "2px solid #000",
                        fontSize: "0.8rem",
                        fontWeight: 900,
                      }}
                    >
                      373-DAY STREAK
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#FFF",
                    border: "3px solid #000",
                    borderRadius: 14,
                    padding: "10px 22px",
                    textAlign: "right",
                    boxShadow: "4px 4px 0 #000",
                  }}
                >
                  <div style={{ fontSize: "0.8rem", fontWeight: 900, color: THEME.colors.textMuted, letterSpacing: "1px" }}>
                    ORBIX SCORE
                  </div>
                  <div
                    style={{
                      fontSize: "3.4rem",
                      fontWeight: 900,
                      color: THEME.colors.black,
                      lineHeight: 1,
                    }}
                  >
                    7,420
                  </div>
                  <div style={{ fontSize: "0.75rem", fontWeight: 800, color: THEME.colors.green }}>
                    OUT OF 10,000 (DETERMINISTIC)
                  </div>
                </div>
              </div>

              {/* Checklist items */}
              <div
                style={{
                  backgroundColor: "#FFF",
                  border: "2px solid #000",
                  borderRadius: 12,
                  padding: "12px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.95rem", fontWeight: 800 }}>
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      backgroundColor: chk1 ? THEME.colors.green : "#DDD",
                      border: "2px solid #000",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {chk1 && <Check size={13} strokeWidth={3} />}
                  </div>
                  <span>16 Coding Profiles Unified into 1 Spam-Proof Identity</span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.95rem", fontWeight: 800 }}>
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      backgroundColor: chk2 ? THEME.colors.green : "#DDD",
                      border: "2px solid #000",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {chk2 && <Check size={13} strokeWidth={3} />}
                  </div>
                  <span>Campus Rank #37 & 5,499 Solved Multi-Platform Problems Logged</span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.95rem", fontWeight: 800 }}>
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      backgroundColor: chk3 ? THEME.colors.green : "#DDD",
                      border: "2px solid #000",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {chk3 && <Check size={13} strokeWidth={3} />}
                  </div>
                  <span>Shareable Verified Badge & Live Campus QR Pass Enabled</span>
                </div>
              </div>

              {/* Share Buttons */}
              <div
                style={{
                  display: "flex",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    backgroundColor: THEME.colors.white,
                    border: THEME.borders.standard,
                    borderRadius: 12,
                    padding: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    fontWeight: 900,
                    fontSize: "1.05rem",
                    boxShadow: THEME.shadows.cardSmall,
                  }}
                >
                  <Share2 size={18} />
                  <span>Share to LinkedIn</span>
                </div>

                <div
                  style={{
                    flex: 1,
                    backgroundColor: THEME.colors.green,
                    border: THEME.borders.standard,
                    borderRadius: 12,
                    padding: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    fontWeight: 900,
                    fontSize: "1.05rem",
                    boxShadow: THEME.shadows.cardSmall,
                  }}
                >
                  <ExternalLink size={18} />
                  <span>Share to Instagram / Stories</span>
                </div>
              </div>
            </NeoCard>
          </div>
        </div>
      ) : (
        /* VERTICAL 9:16 ENHANCED COMPOSITION (Packed screen, big cards, stickers, zero dead space) */
        <div
          style={{
            width: "90%",
            maxWidth: 880,
            display: "flex",
            flexDirection: "column",
            gap: 22,
            marginTop: 10,
            zIndex: 30,
          }}
        >
          {/* Top Event Pass Card */}
          <div style={{ transform: `scale(${leftCardSpring})` }}>
            <NeoCard
              bg="#FFFFFF"
              shadow={THEME.shadows.cardLarge}
              style={{
                padding: "24px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Calendar size={24} color={THEME.colors.red} />
                  <span style={{ fontSize: "1.1rem", fontWeight: 900, color: THEME.colors.red }}>
                    CAMPUS CLUBS & LIVE PASS
                  </span>
                </div>
                <span
                  style={{
                    backgroundColor: THEME.colors.yellow,
                    padding: "6px 14px",
                    borderRadius: 6,
                    border: "2px solid #000",
                    fontWeight: 900,
                    fontSize: "0.95rem",
                    boxShadow: "2px 2px 0 #000",
                  }}
                >
                  LIVE EVENT
                </span>
              </div>

              <div style={{ fontSize: "1.9rem", fontWeight: 900, lineHeight: 1.15 }}>
                CodeChef Starters 265 & Hackathon
              </div>
              <div style={{ fontSize: "1.1rem", fontWeight: 800, color: THEME.colors.textMuted }}>
                AWS SBG & GDG on Campus • PSIT Kanpur Hub
              </div>

              <div
                style={{
                  backgroundColor: THEME.colors.green,
                  border: "3px solid #000",
                  borderRadius: 14,
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  boxShadow: "4px 4px 0 #000",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ backgroundColor: "#FFF", border: "3px solid #000", padding: 8, borderRadius: 10 }}>
                    <QrCode size={48} color="#000" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 900, fontSize: "1.35rem" }}>LIVE QR ENTRY PASS</div>
                    <div style={{ fontSize: "1rem", fontWeight: 800 }}>Instant venue check-in & Certificate ✓</div>
                  </div>
                </div>
                <CheckCircle2 size={36} color="#000" strokeWidth={2.5} />
              </div>
            </NeoCard>
          </div>

          {/* Bottom Developer Card */}
          <div style={{ transform: `scale(${rightCardSpring})` }}>
            <NeoCard
              bg={THEME.colors.yellow}
              shadow={THEME.shadows.cardLarge}
              style={{
                padding: "26px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 900, fontSize: "1.75rem", letterSpacing: "-0.5px" }}>
                  ORBIX DEVELOPER CARD
                </span>
                <span
                  style={{
                    backgroundColor: "#000",
                    color: "#FFF",
                    padding: "6px 16px",
                    borderRadius: 24,
                    fontSize: "0.95rem",
                    fontWeight: 900,
                    boxShadow: "2px 2px 0 #FFF",
                  }}
                >
                  OFFICIAL VERIFIED
                </span>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: "2.3rem", fontWeight: 900, lineHeight: 1.1 }}>Vineet Singh</div>
                  <div style={{ fontSize: "1.2rem", fontWeight: 800, color: THEME.colors.textMuted, marginTop: 4 }}>
                    @Vineet-Chandel • PSIT Kanpur
                  </div>
                </div>
                <div
                  style={{
                    textAlign: "right",
                    backgroundColor: "#FFF",
                    border: "3px solid #000",
                    borderRadius: 14,
                    padding: "10px 20px",
                    boxShadow: "4px 4px 0 #000",
                  }}
                >
                  <div style={{ fontSize: "0.9rem", fontWeight: 900, color: THEME.colors.textMuted }}>ORBIX SCORE</div>
                  <div style={{ fontSize: "3.2rem", fontWeight: 900, lineHeight: 1 }}>7,420</div>
                </div>
              </div>

              {/* Checklist */}
              <div
                style={{
                  backgroundColor: "#FFF",
                  border: "2px solid #000",
                  borderRadius: 12,
                  padding: "14px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  fontSize: "1.1rem",
                  fontWeight: 800,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      backgroundColor: chk1 ? THEME.colors.green : "#DDD",
                      border: "2px solid #000",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {chk1 && <Check size={14} strokeWidth={3} />}
                  </div>
                  <span>16 Coding Profiles Unified into 1 Identity</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      backgroundColor: chk2 ? THEME.colors.green : "#DDD",
                      border: "2px solid #000",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {chk2 && <Check size={14} strokeWidth={3} />}
                  </div>
                  <span>Campus Rank #37 & 5,499 Solved Problems</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      backgroundColor: chk3 ? THEME.colors.green : "#DDD",
                      border: "2px solid #000",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {chk3 && <Check size={14} strokeWidth={3} />}
                  </div>
                  <span>Live QR Campus Pass & Shareable Badge</span>
                </div>
              </div>

              {/* Share Buttons */}
              <div style={{ display: "flex", gap: 14 }}>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: "#FFF",
                    border: "3px solid #000",
                    borderRadius: 12,
                    padding: "14px",
                    fontWeight: 900,
                    fontSize: "1.15rem",
                    textAlign: "center",
                    boxShadow: "3px 3px 0 #000",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <Share2 size={20} />
                  <span>LinkedIn</span>
                </div>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: THEME.colors.green,
                    border: "3px solid #000",
                    borderRadius: 12,
                    padding: "14px",
                    fontWeight: 900,
                    fontSize: "1.15rem",
                    textAlign: "center",
                    boxShadow: "3px 3px 0 #000",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <ExternalLink size={20} />
                  <span>Instagram</span>
                </div>
              </div>
            </NeoCard>
          </div>

          {/* Floating Metric Badges in Vertical */}
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 4 }}>
            <div
              style={{
                backgroundColor: THEME.colors.red,
                color: "#FFF",
                border: "2px solid #000",
                boxShadow: "3px 3px 0 #000",
                borderRadius: 20,
                padding: "8px 16px",
                fontWeight: 900,
                fontSize: "1rem",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Flame size={18} />
              <span>373-DAY STREAK</span>
            </div>
            <div
              style={{
                backgroundColor: THEME.colors.green,
                color: "#000",
                border: "2px solid #000",
                boxShadow: "3px 3px 0 #000",
                borderRadius: 20,
                padding: "8px 16px",
                fontWeight: 900,
                fontSize: "1rem",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Zap size={18} />
              <span>5,499 SOLVED</span>
            </div>
            <div
              style={{
                backgroundColor: THEME.colors.yellow,
                color: "#000",
                border: "2px solid #000",
                boxShadow: "3px 3px 0 #000",
                borderRadius: 20,
                padding: "8px 16px",
                fontWeight: 900,
                fontSize: "1rem",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <GraduationCap size={18} />
              <span>TOP 1% IN PSIT</span>
            </div>
          </div>
        </div>
      )}

      {/* 6. Surrounding Floating Neo-Brutalist Badges for 16:9 Landscape */}
      {!isVertical && (
        <>
          <div
            style={{
              position: "absolute",
              top: 100,
              left: 50,
              transform: `scale(${stickerSpring1}) rotate(-4deg)`,
              backgroundColor: THEME.colors.yellow,
              border: "3px solid #000",
              boxShadow: "5px 5px 0 #000",
              borderRadius: 30,
              padding: "8px 18px",
              fontWeight: 900,
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
            }}
          >
            <GraduationCap size={18} color="#000" />
            <span>CAMPUS RANK #37 / 2,400</span>
          </div>

          <div
            style={{
              position: "absolute",
              top: 100,
              right: 60,
              transform: `scale(${stickerSpring2}) rotate(3deg)`,
              backgroundColor: THEME.colors.red,
              color: "#FFF",
              border: "3px solid #000",
              boxShadow: "5px 5px 0 #000",
              borderRadius: 30,
              padding: "8px 18px",
              fontWeight: 900,
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
            }}
          >
            <Flame size={18} color="#FFF" />
            <span>373-DAY MULTI-PLATFORM STREAK</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 60,
              left: 70,
              transform: `scale(${stickerSpring3}) rotate(2deg)`,
              backgroundColor: THEME.colors.green,
              border: "3px solid #000",
              boxShadow: "5px 5px 0 #000",
              borderRadius: 30,
              padding: "8px 18px",
              fontWeight: 900,
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
            }}
          >
            <Zap size={18} color="#000" />
            <span>5,499 PROBLEMS SOLVED</span>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 60,
              right: 80,
              transform: `scale(${stickerSpring1}) rotate(-3deg)`,
              backgroundColor: "#FFF",
              border: "3px solid #000",
              boxShadow: "5px 5px 0 #000",
              borderRadius: 30,
              padding: "8px 18px",
              fontWeight: 900,
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 35,
            }}
          >
            <Award size={18} color="#000" />
            <span>SPAM-PROOF DETERMINISTIC ALGO</span>
          </div>
        </>
      )}


    </div>
  );
};
