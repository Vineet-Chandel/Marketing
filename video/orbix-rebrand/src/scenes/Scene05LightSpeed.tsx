import React from "react";
import { AuroraBg, prog, easeOut, easeInOut } from "../components/Effects";

interface Props {
  t: number;
}

/**
 * Scene 5 (12.81s - 16.12s):
 * Bright white + vivid bottom purple glow.
 * - 12.81s-14.38s: "Give" -> "Give your profile"
 * - 14.38s-16.12s: Concentric lavender pill ripple counting "1x Faster" -> "10x Faster"
 */
export const Scene05LightSpeed: React.FC<Props> = ({ t }) => {
  const isMultiplier = t >= 14.34;

  // Part A: "Give your profile"
  const giveIn = easeOut(prog(t, 12.81, 13.06));
  const giveShift = easeInOut(prog(t, 13.08, 13.45));
  const restIn = easeOut(prog(t, 13.28, 13.72));
  const partAExit = easeInOut(prog(t, 14.08, 14.34));

  // Part B: "1x Faster" -> "10x Faster" pill + concentric ripples
  const pillEnter = easeOut(prog(t, 14.34, 14.62));
  const countProg = prog(t, 14.42, 15.05);
  const multiplierNum = Math.min(10, Math.max(1, Math.round(1 + countProg * 9)));
  const rippleExpand = easeOut(prog(t, 14.45, 15.35));
  const pillExit = easeInOut(prog(t, 15.84, 16.12));

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <AuroraBg t={t} variant="light-purple" intensity={1.0} />

      {!isMultiplier ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `translateX(${-partAExit * 680}px)`,
            opacity: 1 - partAExit,
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 700,
            fontSize: 108,
            letterSpacing: "-0.03em",
            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{
              color: giveShift > 0.35 ? "#1E1B2E" : "#5B2EFF",
              transform: `scale(${1.45 - 0.32 * giveIn}) translateX(${(1 - giveShift) * 140}px)`,
              display: "inline-block",
              fontSize: 138,
            }}
          >
            Give
          </span>
          {restIn > 0.01 && (
            <span
              style={{
                display: "inline-flex",
                marginLeft: 32,
                fontSize: 138,
                opacity: restIn,
                filter: `blur(${(1 - restIn) * 18}px)`,
              }}
            >
              <span style={{ color: "#1E1B2E" }}>your</span>
              <span
                style={{
                  color: "#5B2EFF",
                  marginLeft: 30,
                  filter: `blur(${(1 - easeOut(prog(t, 13.42, 13.85))) * 20}px)`,
                }}
              >
                profile
              </span>
            </span>
          )}
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `translateX(${(1 - pillEnter) * 460 - pillExit * 720}px)`,
            opacity: 1 - pillExit,
          }}
        >
          {/* Outer Concentric Lavender Pill Ripples */}
          {[
            { padW: 480, padH: 270, bg: "rgba(91,46,255,0.14)", delay: 0.2 },
            { padW: 320, padH: 185, bg: "rgba(91,46,255,0.22)", delay: 0.12 },
            { padW: 170, padH: 100, bg: "rgba(91,46,255,0.34)", delay: 0.04 },
          ].map((ring, idx) => {
            const rProg = easeOut(clamp01((rippleExpand - ring.delay) / (1 - ring.delay)));
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  width: 470 + ring.padW * rProg,
                  height: 180 + ring.padH * rProg,
                  borderRadius: 999,
                  backgroundColor: ring.bg,
                  opacity: rProg,
                }}
              />
            );
          })}

          {/* Core Pill */}
          <div
            style={{
              position: "relative",
              width: 470,
              height: 180,
              borderRadius: 999,
              background:
                "linear-gradient(135deg, rgba(167,139,250,0.45) 0%, rgba(124,58,237,0.35) 100%)",
              border: "2.5px solid rgba(91,46,255,0.5)",
              boxShadow: "0 16px 46px rgba(91,46,255,0.22)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
              fontSize: 66,
              color: "#0F0A28",
              letterSpacing: "-0.02em",
            }}
          >
            {multiplierNum}x Faster
          </div>
        </div>
      )}
    </div>
  );
};

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}
