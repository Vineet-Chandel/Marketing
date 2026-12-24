import React from "react";
import {
  AuroraBg,
  SubtleGridOverlay,
  GlowBrowserFrame,
  prog,
  easeOut,
  easeInOut,
} from "../components/Effects";
import { OrbixHomepage } from "../components/OrbixWebsitePages";

interface Props {
  t: number;
}

/**
 * Scene 4 (8.55s - 12.81s):
 * Real Orbix website homepage (theorbix.world) inside the glowing purple/orange
 * neon-rimmed frame over dark grid lines.
 * - 8.55s-9.35s: Glides in zoomed onto top-left Orbix NavBar & Hero
 * - 9.35s-10.20s: Smoothly zooms out to full homepage card
 * - 10.20s-12.81s: Gentle scroll downward showing live profile showcase & stats
 */
export const Scene04Homepage: React.FC<Props> = ({ t }) => {
  const enter = easeOut(prog(t, 8.55, 8.95));
  const zoomOut = easeInOut(prog(t, 9.25, 10.05));
  const scrollDown = easeInOut(prog(t, 10.35, 12.65));

  // Initial close-up on top-left hero, then pull out to full glowing frame
  const camScale = 1.48 - 0.50 * zoomOut;
  const camX = (1 - zoomOut) * 240 + (1 - enter) * 650;
  const camY = (1 - zoomOut) * 195;

  const pageScrollY = scrollDown * 310;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <AuroraBg t={t} variant="dark-orange-purple" intensity={0.95} />
      <SubtleGridOverlay opacity={0.07} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translate(${camX}px, ${camY}px) scale(${camScale})`,
          opacity: enter,
        }}
      >
        <GlowBrowserFrame width={1360} height={880} borderRadius={26} glowMix={1}>
          <OrbixHomepage scrollY={pageScrollY} t={t} />
        </GlowBrowserFrame>
      </div>
    </div>
  );
};
