import React from "react";
import { AuroraBg, prog, easeOut, easeInOut } from "../components/Effects";

interface Props {
  t: number;
}

/**
 * Scene 1 (0.00s - 4.22s):
 * Exact huge Scale-style typography + bottom pink/purple glow + sequential blur reveals:
 * - 0.00s-2.34s: Huge "Unify" sweeps in -> zooms out into "Unify Your Code" with word-by-word de-blur
 * - 2.34s-4.22s: Huge "to Card" pans across -> zooms out into "Code to Card Developer Ecosystem"
 */
export const Scene01Intro: React.FC<Props> = ({ t }) => {
  const isPartB = t >= 2.34;

  // Part A: "Unify" (0.00 - 1.18) -> zoom transition -> "Unify Your Code" (1.18 - 2.34)
  const isPartAFull = t >= 1.16;

  // Hero "Unify"
  const heroIn = easeOut(prog(t, 0.06, 0.58));
  const heroPush = easeInOut(prog(t, 0.94, 1.18));
  const heroScale = (1.0 + 0.06 * heroIn) * (1 + heroPush * 0.45);
  const heroBlur = (1 - heroIn) * 20 + heroPush * 24;
  const heroAlpha = prog(t, 0.04, 0.22) * (1 - heroPush);

  // Full "Unify Your Code" with word-by-word blur vanish
  const fullAZoom = easeOut(prog(t, 1.16, 1.72));
  const fullAExit = easeInOut(prog(t, 2.02, 2.34));
  const unifyColorMix = prog(t, 1.25, 1.60);
  const wordYourBlur = (1 - easeOut(prog(t, 1.32, 1.72))) * 22 + fullAExit * 18;
  const wordCodeBlur = (1 - easeOut(prog(t, 1.52, 1.94))) * 24 + fullAExit * 18;
  const fullAScale = (1.28 - 0.28 * fullAZoom) * (1 - 0.34 * fullAExit);
  const fullAAlpha = prog(t, 1.16, 1.30) * (1 - prog(t, 2.15, 2.34));

  // Part B: Huge "to Card" (2.34 - 3.22) -> "Code to Card Developer Ecosystem" (3.22 - 4.22)
  const isPartBFull = t >= 3.20;
  const bHeroPan = prog(t, 2.34, 3.20);
  const bHeroOut = easeInOut(prog(t, 2.98, 3.22));
  const bHeroScale = 1.0 + bHeroOut * 0.25;
  const bHeroBlur = (1 - easeOut(prog(t, 2.34, 2.52))) * 16 + bHeroOut * 20;

  const fullBZoom = easeOut(prog(t, 3.20, 3.68));
  const fullBExit = easeInOut(prog(t, 3.92, 4.22));
  const wCode = easeOut(prog(t, 3.24, 3.52));
  const wToCard = easeOut(prog(t, 3.30, 3.60));
  const wDev = easeOut(prog(t, 3.44, 3.76));
  const wEco = easeOut(prog(t, 3.58, 3.90));
  const fullBScale = (1.24 - 0.24 * fullBZoom) * (1 - 0.08 * fullBExit);
  const fullBAlpha = prog(t, 3.20, 3.32) * (1 - prog(t, 4.00, 4.22));

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: "#000" }}>
      <AuroraBg t={t} variant="dark-dual" intensity={1.15} orangeShift={isPartB ? -40 : 40} />

      {!isPartB ? (
        !isPartAFull ? (
          /* HUGE "Unify" filling height/width like reference "Scale" */
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: heroAlpha,
              transform: `scale(${heroScale}) translateX(${(1 - heroIn) * 90}px)`,
              filter: `blur(${heroBlur}px)`,
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
              fontSize: 455,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              whiteSpace: "nowrap",
              background:
                "linear-gradient(180deg, #FFFFFF 36%, #EFE6FF 64%, #C29BFF 88%, #A26EFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Unify
          </div>
        ) : (
          /* "Unify Your Code" sequential de-blur reveal */
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: fullAAlpha,
              transform: `scale(${fullAScale})`,
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 600,
              fontSize: 122,
              letterSpacing: "-0.025em",
              whiteSpace: "nowrap",
            }}
          >
            <span
              style={{
                color: unifyColorMix > 0.25 ? "#A484FF" : "#FFFFFF",
                filter: `blur(${(1 - unifyColorMix) * 10 + fullAExit * 18}px)`,
              }}
            >
              Unify
            </span>
            <span
              style={{
                marginLeft: 30,
                color: "#FFFFFF",
                opacity: easeOut(prog(t, 1.30, 1.62)),
                filter: `blur(${wordYourBlur}px)`,
              }}
            >
              Your
            </span>
            <span
              style={{
                marginLeft: 30,
                color: "#FFFFFF",
                opacity: easeOut(prog(t, 1.48, 1.85)),
                filter: `blur(${wordCodeBlur}px)`,
              }}
            >
              Code
            </span>
          </div>
        )
      ) : !isPartBFull ? (
        /* HUGE "to Card" panning across */
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${bHeroScale}) translateX(${140 - bHeroPan * 360}px)`,
            filter: `blur(${bHeroBlur}px)`,
            opacity: 1 - bHeroOut,
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 700,
            fontSize: 380,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            whiteSpace: "nowrap",
            background:
              "linear-gradient(180deg, #FFFFFF 42%, #EBE2FF 72%, #B282FF 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          to Card
        </div>
      ) : (
        /* "Code to Card Developer Ecosystem" sequential de-blur */
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: fullBAlpha,
            transform: `scale(${fullBScale}) translateX(${-fullBExit * 180}px)`,
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 600,
            fontSize: 94,
            letterSpacing: "-0.025em",
            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{
              color: "#FFFFFF",
              opacity: wCode,
              filter: `blur(${(1 - wCode) * 18 + fullBExit * 18}px)`,
              marginRight: 24,
            }}
          >
            Code
          </span>
          <span
            style={{
              color: "#FFFFFF",
              opacity: wToCard,
              filter: `blur(${(1 - wToCard) * 14 + fullBExit * 18}px)`,
              marginRight: 24,
            }}
          >
            to Card
          </span>
          <span
            style={{
              color: "#9E82FF",
              opacity: wDev,
              filter: `blur(${(1 - wDev) * 20 + fullBExit * 18}px)`,
              marginRight: 24,
            }}
          >
            Developer
          </span>
          <span
            style={{
              color: "#9E82FF",
              opacity: wEco,
              filter: `blur(${(1 - wEco) * 22 + fullBExit * 18}px)`,
            }}
          >
            Ecosystem
          </span>
        </div>
      )}
    </div>
  );
};
