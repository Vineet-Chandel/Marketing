import React from "react";
import { Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Scene01Intro } from "./scenes/Scene01Intro";
import { Scene02Search } from "./scenes/Scene02Search";
import { Scene03LogoReveal } from "./scenes/Scene03LogoReveal";
import { Scene04Homepage } from "./scenes/Scene04Homepage";
import { Scene05LightSpeed } from "./scenes/Scene05LightSpeed";
import { Scene06OrbixEngine } from "./scenes/Scene06OrbixEngine";
import { Scene07CoinBurst } from "./scenes/Scene07CoinBurst";
import { Scene08MultiShowcase } from "./scenes/Scene08MultiShowcase";
import { Scene09LightSphereList } from "./scenes/Scene09LightSphereList";
import { Scene10OrbitalFinale } from "./scenes/Scene10OrbitalFinale";

export const MainComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#000000",
        overflow: "hidden",
      }}
    >
      {/* Original video audio track (muxed losslessly in final export as well) */}
      <Audio src={staticFile("audio/original_audio.mp3")} volume={1.0} />

      {t < 4.22 && <Scene01Intro t={t} />}
      {t >= 4.22 && t < 7.18 && <Scene02Search t={t} />}
      {t >= 7.18 && t < 8.55 && <Scene03LogoReveal t={t} />}
      {t >= 8.55 && t < 12.81 && <Scene04Homepage t={t} />}
      {t >= 12.81 && t < 16.12 && <Scene05LightSpeed t={t} />}
      {t >= 16.12 && t < 25.10 && <Scene06OrbixEngine t={t} />}
      {t >= 25.10 && t < 29.35 && <Scene07CoinBurst t={t} />}
      {t >= 29.35 && t < 35.54 && <Scene08MultiShowcase t={t} />}
      {t >= 35.54 && t < 42.04 && <Scene09LightSphereList t={t} />}
      {t >= 42.04 && <Scene10OrbitalFinale t={t} />}
    </div>
  );
};
