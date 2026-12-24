import React from "react";
import { Sequence } from "remotion";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Pain } from "./scenes/Scene2Pain";
import { Scene3Reveal } from "./scenes/Scene3Reveal";
import { Scene4Platforms } from "./scenes/Scene4Platforms";
import { Scene5Score } from "./scenes/Scene5Score";
import { Scene6Dashboard } from "./scenes/Scene6Dashboard";
import { Scene7Leaderboards } from "./scenes/Scene7Leaderboards";
import { Scene8EventsCard } from "./scenes/Scene8EventsCard";
import { Scene9CTA } from "./scenes/Scene9CTA";
import { Captions } from "./components/Captions";
import { AudioController } from "./components/AudioController";
import { SceneProps } from "./types";

export const MainComposition: React.FC<SceneProps> = ({ isVertical = false }) => {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#FFFDF5",
        overflow: "hidden",
      }}
    >
      {/* Audio & SFX Controller */}
      <AudioController />

      {/* 1. Hook (0 - 120) */}
      <Sequence from={0} durationInFrames={120}>
        <Scene1Hook isVertical={isVertical} />
      </Sequence>

      {/* 2. Pain (120 - 270) */}
      <Sequence from={120} durationInFrames={150}>
        <Scene2Pain isVertical={isVertical} />
      </Sequence>

      {/* 3. Reveal (270 - 420) */}
      <Sequence from={270} durationInFrames={150}>
        <Scene3Reveal isVertical={isVertical} />
      </Sequence>

      {/* 4. Platforms (420 - 720) */}
      <Sequence from={420} durationInFrames={300}>
        <Scene4Platforms isVertical={isVertical} />
      </Sequence>

      {/* 5. Score (720 - 960) */}
      <Sequence from={720} durationInFrames={240}>
        <Scene5Score isVertical={isVertical} />
      </Sequence>

      {/* 6. Dashboard (960 - 1230) */}
      <Sequence from={960} durationInFrames={270}>
        <Scene6Dashboard isVertical={isVertical} />
      </Sequence>

      {/* 7. Leaderboards (1230 - 1440) */}
      <Sequence from={1230} durationInFrames={210}>
        <Scene7Leaderboards isVertical={isVertical} />
      </Sequence>

      {/* 8. Events & Card (1440 - 1620) */}
      <Sequence from={1440} durationInFrames={180}>
        <Scene8EventsCard isVertical={isVertical} />
      </Sequence>

      {/* 9. CTA (1620 - 1800) */}
      <Sequence from={1620} durationInFrames={180}>
        <Scene9CTA isVertical={isVertical} />
      </Sequence>

      {/* Burned-in Captions Synced with VO */}
      <Captions isVertical={isVertical} />
    </div>
  );
};
