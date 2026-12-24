import React from "react";
import { Composition } from "remotion";
import { MainComposition } from "./MainComposition";
import "./styles.css";

export const Root: React.FC = () => {
  return (
    <>
      {/* 16:9 Landscape YouTube Composition (1920x1080, 30fps, 60s) */}
      <Composition
        id="Main"
        component={MainComposition}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{ isVertical: false }}
      />

      {/* 9:16 Vertical Reels/Shorts Composition (1080x1920, 30fps, 60s) */}
      <Composition
        id="Vertical"
        component={MainComposition}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ isVertical: true }}
      />
    </>
  );
};
