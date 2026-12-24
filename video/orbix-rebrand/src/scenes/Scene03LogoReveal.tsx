import React from "react";
import { OrbixLogo } from "../components/OrbixLogo";
import { AuroraBg, prog, easeOut, easeInOut } from "../components/Effects";

interface Props {
  t: number;
}

/**
 * Scene 3 (7.18s - 8.55s):
 * Pure white OrbixLogo (NO box, NO background) scales in -> slides left ->
 * "ORBIX" wordmark reveals in white-to-purple gradient over bottom spotlight.
 */
export const Scene03LogoReveal: React.FC<Props> = ({ t }) => {
  const iconIn = easeOut(prog(t, 7.18, 7.45));
  const slideSplit = easeInOut(prog(t, 7.42, 7.82));
  const wordReveal = easeOut(prog(t, 7.48, 7.98));
  const exitSlide = easeInOut(prog(t, 8.34, 8.55));

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <AuroraBg t={t} variant="dark-purple" intensity={1.15} />

      {/* Center bottom bright purple spotlight */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: -240,
          transform: "translateX(-50%)",
          width: 780,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(167,139,250,0.95) 0%, rgba(109,40,217,0.72) 45%, rgba(0,0,0,0) 75%)",
          filter: "blur(55px)",
        }}
      />

      {/* Ultra-faint giant watermark "It is" behind logo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 800,
          fontSize: 420,
          letterSpacing: "-0.04em",
          color: "rgba(255,255,255,0.032)",
          userSelect: "none",
          pointerEvents: "none",
        }}
      >
        It is
      </div>

      {/* Pure White OrbixLogo + ORBIX Wordmark (NO box, NO background) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateX(${-exitSlide * 900}px)`,
          opacity: 1 - exitSlide,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 26,
            transform: `scale(${0.82 + 0.18 * iconIn}) translateX(${(1 - slideSplit) * 85}px)`,
            opacity: iconIn,
          }}
        >
          <OrbixLogo
            size={118}
            color="#FFFFFF"
            style={{ filter: "drop-shadow(0 0 28px rgba(167,139,250,0.65))" }}
          />

          <div
            style={{
              overflow: "hidden",
              maxWidth: `${wordReveal * 520}px`,
              opacity: wordReveal,
              filter: `blur(${(1 - wordReveal) * 14}px)`,
            }}
          >
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 700,
                fontSize: 112,
                letterSpacing: "0.06em",
                background:
                  "linear-gradient(90deg, #FFFFFF 0%, #D8C7FF 45%, #8B5CF6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                whiteSpace: "nowrap",
              }}
            >
              ORBIX
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
