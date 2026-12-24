import React from "react";
import { OrbixLogo } from "../components/OrbixLogo";
import { AuroraBg, prog, easeOut, easeInOut } from "../components/Effects";

interface Props {
  t: number;
}

const COINS = [
  { bx: -460, by: 235, rot: -28, z: 0.92, phase: 0.0 },
  { bx: -275, by: 215, rot: 22, z: 1.05, phase: 0.8 },
  { bx: -210, by: -210, rot: -18, z: 0.86, phase: 1.4 },
  { bx: 280, by: -225, rot: 24, z: 1.12, phase: 2.1 },
  { bx: 530, by: -135, rot: -36, z: 0.96, phase: 2.9 },
  { bx: 240, by: 205, rot: 14, z: 0.9, phase: 3.6 },
  { bx: -140, by: 300, rot: 35, z: 0.82, phase: 4.1 },
  { bx: 35, by: -285, rot: -15, z: 0.78, phase: 4.9 },
];

/**
 * Scene 7 (25.10s - 29.35s):
 * 3D stack of Orbix coins drops in from top-left -> bursts open around
 * "This Platform" -> diagonal light slash turns it into
 * "This platform speaks for itself" -> second slash + exit sweep.
 */
export const Scene07CoinBurst: React.FC<Props> = ({ t }) => {
  const dropIn = easeOut(prog(t, 25.10, 25.65));
  const burst = easeOut(prog(t, 25.65, 26.35));
  const title1In = easeOut(prog(t, 25.78, 26.18));

  // Diagonal white light slash at ~26.65s
  const slash1 = prog(t, 26.52, 27.08);
  const isPhase2 = t >= 26.78;
  const phase2In = easeOut(prog(t, 26.78, 27.25));

  // Second slash + scene exit at ~28.88 - 29.35
  const slash2 = prog(t, 28.85, 29.25);
  const exitRight = easeInOut(prog(t, 28.95, 29.35));

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <AuroraBg t={t} variant="dark-purple" intensity={1.05} />

      {/* Center Phrase Layer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 700,
          letterSpacing: "-0.025em",
          opacity: 1 - exitRight,
          transform: `scale(${1 + exitRight * 0.14})`,
          zIndex: 10,
        }}
      >
        {!isPhase2 ? (
          <div
            style={{
              fontSize: 104,
              color: "#FFFFFF",
              opacity: title1In,
              transform: `scale(${0.86 + 0.14 * title1In})`,
              textShadow: "0 10px 40px rgba(0,0,0,0.9)",
              whiteSpace: "nowrap",
            }}
          >
            This Platform
          </div>
        ) : (
          <div
            style={{
              fontSize: 82,
              opacity: phase2In,
              transform: `scale(${0.92 + 0.08 * phase2In})`,
              textShadow: "0 10px 40px rgba(0,0,0,0.9)",
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ color: "#FFFFFF" }}>This platform </span>
            <span
              style={{
                background:
                  "linear-gradient(90deg, #9D7BFF 0%, #6D3AFF 60%, #A78BFA 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              speaks for itself
            </span>
          </div>
        )}
      </div>

      {/* 3D Glossy White & Purple Orbix Coins */}
      {COINS.map((c, idx) => {
        // Before burst: tight stack curving down from top-left
        const stackX = -460 * (1 - dropIn) + idx * 14 * (1 - burst);
        const stackY = -360 * (1 - dropIn) + idx * -24 * (1 - burst) + Math.sin(idx * 0.45) * 28 * (1 - burst);
        const targetX = c.bx * burst + Math.sin(t * 2.2 + c.phase) * 18 * burst;
        const targetY = c.by * burst + Math.cos(t * 1.9 + c.phase) * 14 * burst;

        const cx = stackX * (1 - burst) + targetX + exitRight * 780;
        const cy = stackY * (1 - burst) + targetY;
        const spinY = Math.sin(t * 2.8 + c.phase) * 28 * burst;
        const rotZ = c.rot * burst + Math.sin(t * 1.5 + idx) * 10;

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) translate(${cx}px, ${cy}px) rotate(${rotZ}deg) perspective(700px) rotateY(${spinY}deg) scale(${c.z})`,
              zIndex: idx % 2 === 0 ? 15 : 6,
              opacity: 1 - exitRight * 0.7,
            }}
          >
            {/* 3D Purple Extruded Coin Edge */}
            <div
              style={{
                width: 146,
                height: 146,
                borderRadius: "50%",
                background: "linear-gradient(145deg, #FFFFFF 0%, #E9D5FF 55%, #7C3AED 100%)",
                border: "4px solid #6D28D9",
                boxShadow:
                  "6px 10px 0px #4C1D95, 0 18px 40px rgba(109,40,217,0.55)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 122,
                  height: 122,
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 30% 30%, #FFFFFF 0%, #F1ECFF 70%, #DDD6FE 100%)",
                  border: "3px solid #7C3AED",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <OrbixLogo size={68} color="#2E1065" />
              </div>
            </div>
          </div>
        );
      })}

      {/* Diagonal Light-Slash Beams (26.55s and 28.85s) */}
      {slash1 > 0 && slash1 < 1 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 580,
            height: 16,
            borderRadius: 99,
            background:
              "linear-gradient(90deg, transparent 0%, #FFFFFF 35%, #C4B5FD 65%, transparent 100%)",
            boxShadow: "0 0 36px 10px rgba(196,181,253,0.9)",
            transform: `translate(-50%, -50%) rotate(-44deg) scaleX(${Math.sin(slash1 * Math.PI) * 1.4})`,
            opacity: Math.sin(slash1 * Math.PI),
            zIndex: 30,
          }}
        />
      )}

      {slash2 > 0 && slash2 < 1 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 620,
            height: 18,
            borderRadius: 99,
            background:
              "linear-gradient(90deg, transparent 0%, #FFFFFF 45%, #8B5CF6 75%, transparent 100%)",
            boxShadow: "0 0 42px 12px rgba(255,255,255,0.85)",
            transform: `translate(-50%, -50%) rotate(-44deg) scaleX(${Math.sin(slash2 * Math.PI) * 1.5})`,
            opacity: Math.sin(slash2 * Math.PI),
            zIndex: 30,
          }}
        />
      )}
    </div>
  );
};
