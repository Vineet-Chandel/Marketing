import React from "react";
import { OrbixLogo } from "../components/OrbixLogo";
import { AuroraBg, GlossyOrb, prog, easeOut, easeInOut } from "../components/Effects";

interface Props {
  t: number;
}

/**
 * Scene 10 (42.04s - 50.986s):
 * - Massive typography matching reference video scale & blur transitions
 * - Pure white OrbixLogo (NO box, NO background) in orbital finale and final lockup
 */
export const Scene10OrbitalFinale: React.FC<Props> = ({ t }) => {
  const phase =
    t < 42.55
      ? "unleash"
      : t < 43.70
      ? "triad"
      : t < 44.55
      ? "platform"
      : t < 45.00
      ? "simple"
      : t < 45.55
      ? "powerful"
      : t < 46.15
      ? "orbixword"
      : t < 47.45
      ? "orbit"
      : "lockup";

  const unleashIn = easeOut(prog(t, 42.04, 42.34));
  const triad1 = easeOut(prog(t, 42.55, 42.76));
  const triad2 = easeOut(prog(t, 42.70, 42.94));
  const triad3 = easeOut(prog(t, 42.86, 43.12));
  const triadExit = easeInOut(prog(t, 43.45, 43.70));

  const platSlide = prog(t, 43.70, 44.55);

  const simpleIn = easeOut(prog(t, 44.56, 44.78));
  const powerfulIn = easeOut(prog(t, 45.00, 45.22));
  const orbixWordIn = easeOut(prog(t, 45.55, 45.82));
  const orbixWordZoom = easeInOut(prog(t, 45.85, 46.15));

  // Orbit Rings + 3 Spheres (46.15 - 47.45)
  const orbitSpiral = easeInOut(prog(t, 46.92, 47.45));
  const orbitRot = (t - 46.15) * 1.65 + orbitSpiral * 3.8;
  const orbitRadiusFactor = 1 - orbitSpiral;
  const logoCenterScale =
    phase === "orbit"
      ? 1 - orbitSpiral * 0.45
      : 0.55 + 0.40 * easeOut(prog(t, 47.45, 47.82));

  // Final lockup (47.45 - 50.986)
  const splitLeft = easeInOut(prog(t, 48.05, 48.48));
  const wordReveal = easeOut(prog(t, 48.18, 48.72));
  const finalFade = easeInOut(prog(t, 50.52, 50.98));

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        fontFamily: "'Montserrat', sans-serif",
      }}
    >
      <AuroraBg
        t={t}
        variant="dark-purple"
        intensity={phase === "lockup" ? 1.18 * (1 - finalFade * 0.85) : 1.1}
      />

      {/* 42.04s - 42.55s: HUGE "Unleash" */}
      {phase === "unleash" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 255,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            transform: `scale(${1.18 - 0.24 * unleashIn})`,
            filter: `blur(${(1 - unleashIn) * 14}px)`,
            background: "linear-gradient(90deg, #FFFFFF 0%, #B89BFF 65%, #7C3AED 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Unleash
        </div>
      )}

      {/* 42.55s - 43.70s: "Connect. Compete. Grow." with sequential blur reveal */}
      {phase === "triad" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 44,
            fontSize: 132,
            fontWeight: 700,
            letterSpacing: "-0.025em",
            opacity: 1 - triadExit,
            transform: `scale(${1 - triadExit * 0.12})`,
            filter: `blur(${triadExit * 16}px)`,
          }}
        >
          <span
            style={{
              color: "#FFFFFF",
              opacity: triad1,
              filter: `blur(${(1 - triad1) * 14}px)`,
              transform: `translateY(${(1 - triad1) * 18}px)`,
            }}
          >
            Connect.
          </span>
          <span
            style={{
              color: "#D6C5FF",
              opacity: triad2,
              filter: `blur(${(1 - triad2) * 14}px)`,
              transform: `translateY(${(1 - triad2) * 18}px)`,
            }}
          >
            Compete.
          </span>
          <span
            style={{
              color: "#8B62FF",
              opacity: triad3,
              filter: `blur(${(1 - triad3) * 14}px)`,
              transform: `translateY(${(1 - triad3) * 18}px)`,
            }}
          >
            Grow.
          </span>
        </div>
      )}

      {/* 43.70s - 44.55s: HUGE "Developer Platform" sweeping across */}
      {phase === "platform" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{
              position: "absolute",
              fontSize: 96,
              color: "rgba(255,255,255,0.06)",
              transform: `translate(${140 - platSlide * 400}px, -165px)`,
            }}
          >
            Platform — Orbix
          </span>
          <span
            style={{
              fontSize: 235,
              transform: `translateX(${380 - platSlide * 920}px)`,
              background: "linear-gradient(90deg, #FFFFFF 0%, #C4B5FD 65%, #7C3AED 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Developer Platform
          </span>
        </div>
      )}

      {/* 44.55s - 46.15s: HUGE "Simple" -> "Powerful" -> "ORBIX" */}
      {(phase === "simple" || phase === "powerful" || phase === "orbixword") && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            letterSpacing: "-0.03em",
          }}
        >
          {phase === "simple" && (
            <span
              style={{
                fontSize: 335,
                transform: `scale(${1.22 - 0.22 * simpleIn})`,
                filter: `blur(${(1 - simpleIn) * 14}px)`,
                background: "linear-gradient(90deg, #6D3AFF 0%, #9E7BFF 55%, #FFFFFF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Simple
            </span>
          )}
          {phase === "powerful" && (
            <span
              style={{
                fontSize: 280,
                transform: `scale(${1.20 - 0.20 * powerfulIn})`,
                filter: `blur(${(1 - powerfulIn) * 14}px)`,
                background: "linear-gradient(90deg, #7C3AED 0%, #C4B5FD 50%, #6D28D9 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Powerful
            </span>
          )}
          {phase === "orbixword" && (
            <span
              style={{
                fontSize: 235,
                letterSpacing: "0.06em",
                transform: `scale(${(1.12 - 0.12 * orbixWordIn) * (1 - 0.45 * orbixWordZoom)})`,
                opacity: 1 - orbixWordZoom * 0.65,
                filter: `blur(${orbixWordZoom * 14}px)`,
                background: "linear-gradient(90deg, #5B2EFF 0%, #9E7BFF 50%, #6D28D9 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              ORBIX
            </span>
          )}
        </div>
      )}

      {/* 46.15s - 50.986s: Orbital Rings + 3 Spheres + Final Pure White OrbixLogo Lockup */}
      {(phase === "orbit" || phase === "lockup") && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: 1 - finalFade,
          }}
        >
          {/* Orbit Rings & 3 Glossy Spheres */}
          {phase === "orbit" && (
            <>
              {[420, 740, 1080].map((dia, idx) => (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    width: dia * Math.max(0.2, orbitRadiusFactor),
                    height: dia * Math.max(0.2, orbitRadiusFactor),
                    borderRadius: "50%",
                    border: "1.5px solid rgba(255,255,255,0.16)",
                    opacity: 1 - orbitSpiral,
                  }}
                />
              ))}

              {[
                { radius: 210, size: 78, offset: 3.0 },
                { radius: 370, size: 112, offset: 0.45 },
                { radius: 540, size: 152, offset: 5.15 },
              ].map((s, idx) => {
                const ang = orbitRot + s.offset;
                const r = s.radius * orbitRadiusFactor;
                const sx = Math.cos(ang) * r;
                const sy = Math.sin(ang) * r;
                return (
                  <GlossyOrb
                    key={idx}
                    size={s.size * (0.25 + 0.75 * orbitRadiusFactor)}
                    style={{
                      position: "absolute",
                      transform: `translate(${sx}px, ${sy}px)`,
                      filter: orbitSpiral > 0.2 ? `blur(${orbitSpiral * 12}px)` : undefined,
                      opacity: 1 - orbitSpiral * 0.9,
                    }}
                  />
                );
              })}
            </>
          )}

          {/* Purple Bloom Spotlight on Lockup */}
          {phase === "lockup" && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                bottom: -240,
                transform: "translateX(-50%)",
                width: 820,
                height: 540,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(167,139,250,0.92) 0%, rgba(109,40,217,0.72) 45%, rgba(0,0,0,0) 75%)",
                filter: "blur(58px)",
                opacity: prog(t, 47.45, 48.20) * (1 - finalFade),
              }}
            />
          )}

          {/* Pure White OrbixLogo (NO box, NO background) + Final "ORBIX" Wordmark */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 28,
              transform: `scale(${logoCenterScale}) translateX(${phase === "lockup" ? (1 - splitLeft) * 65 : 0}px)`,
            }}
          >
            <OrbixLogo
              size={146}
              color="#FFFFFF"
              style={{
                filter:
                  phase === "lockup"
                    ? "drop-shadow(0 0 36px rgba(167,139,250,0.85))"
                    : "drop-shadow(0 0 22px rgba(255,255,255,0.35))",
              }}
            />

            {phase === "lockup" && wordReveal > 0.01 && (
              <div
                style={{
                  overflow: "hidden",
                  maxWidth: `${wordReveal * 540}px`,
                  opacity: wordReveal,
                  filter: `blur(${(1 - wordReveal) * 12}px)`,
                }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: 126,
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
            )}
          </div>
        </div>
      )}
    </div>
  );
};
