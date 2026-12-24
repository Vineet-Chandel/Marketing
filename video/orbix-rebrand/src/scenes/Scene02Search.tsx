import React from "react";
import { Search } from "lucide-react";
import { AuroraBg, prog, easeOut, easeInOut } from "../components/Effects";

interface Props {
  t: number;
}

const DOMAIN_TEXT = "theorbix.world";

/**
 * Scene 2 (4.22s - 7.18s):
 * Exact large zoomed-in input capsule with a continuously rotating glowing neon
 * purple-pink-orange beam sweeping around the full border perimeter ->
 * types "theorbix.world" -> zooms out to reveal magnifying glass -> 3D pointer click.
 */
export const Scene02Search: React.FC<Props> = ({ t }) => {
  const barOpen = easeOut(prog(t, 4.24, 4.76));
  const typeProgress = prog(t, 4.74, 5.66);
  const typedCount = Math.floor(typeProgress * DOMAIN_TEXT.length);
  const shownText = DOMAIN_TEXT.slice(0, typedCount);

  // Camera starts zoomed tightly on left side of the huge capsule (like reference Image 3),
  // then zooms smoothly out (5.42 - 5.88) to reveal the full pill and search button.
  const zoomOutToFull = easeInOut(prog(t, 5.40, 5.88));
  const camScale = 1.72 - 0.72 * zoomOutToFull;
  const camX = (1 - zoomOutToFull) * 235;

  // Rotating neon beam angle along capsule outline
  const beamAngle = -115 + (t - 4.22) * 165;

  // Pointer arrival & click
  const pointerEnter = easeOut(prog(t, 5.52, 5.95));
  const pointerClick = prog(t, 5.98, 6.22);
  const clickDip = pointerClick > 0 && pointerClick < 1 ? Math.sin(pointerClick * Math.PI) : 0;

  const clickBloom = easeOut(prog(t, 6.00, 6.84));
  const sceneExit = easeInOut(prog(t, 6.82, 7.18));

  const pillWidth = 140 + barOpen * 880;
  const cursorBlink = Math.floor(t * 4) % 2 === 0 || typeProgress < 1;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: "#000" }}>
      <AuroraBg
        t={t}
        variant="dark-dual"
        intensity={0.95 + clickBloom * 0.45}
        orangeShift={clickBloom * 220}
      />

      {/* Warm bloom from click point */}
      <div
        style={{
          position: "absolute",
          right: 260,
          bottom: 110,
          width: 960,
          height: 640,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,96,34,0.75) 0%, rgba(124,58,237,0.32) 45%, transparent 72%)",
          filter: "blur(70px)",
          opacity: clickBloom * (1 - sceneExit),
          transform: `scale(${0.6 + clickBloom * 0.7})`,
        }}
      />

      {/* Zoomed -> Full Capsule Container */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 1 - sceneExit,
          transform: `translateX(${camX}px) scale(${camScale * (1 - clickDip * 0.028) * (1 - sceneExit * 0.14)})`,
        }}
      >
        {/* Outer Capsule Wrapper */}
        <div
          style={{
            position: "relative",
            width: pillWidth,
            height: 158,
            borderRadius: 999,
          }}
        >
          {/* 1. Blurred Rotating Neon Halo Layer */}
          <div
            style={{
              position: "absolute",
              inset: -5,
              borderRadius: 999,
              overflow: "hidden",
              filter: "blur(18px)",
              opacity: 0.92,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: 1400,
                height: 1400,
                transform: `translate(-50%, -50%) rotate(${beamAngle}deg)`,
                background:
                  "conic-gradient(from 0deg, rgba(124,58,237,0.95) 0deg, rgba(216,70,239,0.95) 48deg, rgba(255,112,48,0.9) 92deg, rgba(255,112,48,0.0) 145deg, rgba(0,0,0,0) 310deg, rgba(124,58,237,0.95) 360deg)",
              }}
            />
          </div>

          {/* 2. Crisp Rotating Outline Mask (3.5px capsule border) */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              borderRadius: 999,
              padding: 3.5,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: 1400,
                height: 1400,
                transform: `translate(-50%, -50%) rotate(${beamAngle}deg)`,
                background:
                  "conic-gradient(from 0deg, #8B5CF6 0deg, #F0ABFC 42deg, #FB923C 86deg, rgba(255,255,255,0.06) 140deg, rgba(255,255,255,0.03) 305deg, #8B5CF6 360deg)",
              }}
            />

            {/* 3. Inner Dark Capsule Surface */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
                borderRadius: 999,
                background:
                  "linear-gradient(90deg, #06040C 0%, #030306 72%, #080610 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 56px",
              }}
            >
              {/* Typed Domain + Glowing Purple Caret */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 500,
                  fontSize: 56,
                  letterSpacing: "-0.01em",
                  color: "#FFFFFF",
                  whiteSpace: "nowrap",
                }}
              >
                <span>{shownText}</span>
                <span
                  style={{
                    display: "inline-block",
                    width: 6,
                    height: 62,
                    marginLeft: 6,
                    borderRadius: 3,
                    backgroundColor: "#6B42FF",
                    boxShadow: "0 0 22px #7C3AED",
                    opacity: cursorBlink ? 1 : 0.2,
                  }}
                />
              </div>

              {/* Search Icon */}
              <div
                style={{
                  position: "relative",
                  opacity: prog(t, 5.20, 5.65),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Search size={48} color="rgba(255,255,255,0.62)" strokeWidth={2.2} />
                {clickBloom > 0.01 && (
                  <div
                    style={{
                      position: "absolute",
                      width: 80 + clickBloom * 100,
                      height: 80 + clickBloom * 100,
                      borderRadius: "50%",
                      border: "2.5px solid rgba(255,140,66,0.75)",
                      opacity: 1 - clickBloom,
                    }}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Glossy 3D Purple Pointer Arrow */}
          {pointerEnter > 0.01 && (
            <div
              style={{
                position: "absolute",
                right: 36 - (1 - pointerEnter) * 160,
                bottom: -24 - (1 - pointerEnter) * 160,
                transform: `scale(${(1 - clickDip * 0.18) * 1.25}) rotate(-8deg)`,
                opacity: pointerEnter,
                filter: "drop-shadow(0 12px 26px rgba(109,40,217,0.8))",
              }}
            >
              <svg width="88" height="88" viewBox="0 0 64 64" fill="none">
                <defs>
                  <linearGradient id="cursorGrad" x1="0" y1="0" x2="64" y2="64">
                    <stop offset="0%" stopColor="#C4B5FD" />
                    <stop offset="55%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#4C1D95" />
                  </linearGradient>
                </defs>
                <path
                  d="M14 10L52 28L34 34L28 52L14 10Z"
                  fill="url(#cursorGrad)"
                  stroke="#E9D5FF"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
