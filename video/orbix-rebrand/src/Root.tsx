import React from "react";
import { Composition } from "remotion";
import { MainComposition } from "./MainComposition";
import "./styles.css";

export const Root: React.FC = () => {
  return (
    <Composition
      id="OrbixRebrand"
      component={MainComposition}
      durationInFrames={3059}
      fps={60}
      width={1920}
      height={1080}
    />
  );
};
