import React from "react";
import { Audio, staticFile, Sequence } from "remotion";

export const AudioController: React.FC = () => {
  return (
    <>
      {/* Background Music (ducked under VO) */}
      <Audio
        src={staticFile("audio/music.mp3")}
        volume={0.16}
        loop
      />

      {/* Voice-over Track */}
      <Sequence from={5} durationInFrames={1795}>
        <Audio
          src={staticFile("audio/vo.mp3")}
          volume={1.0}
        />
      </Sequence>

      {/* SFX: Transition Whooshes */}
      {[0, 120, 270, 420, 720, 960, 1230, 1440, 1620].map((f) => (
        <Sequence key={`whoosh-${f}`} from={f} durationInFrames={30}>
          <Audio src={staticFile("audio/whoosh.mp3")} volume={0.6} />
        </Sequence>
      ))}

      {/* SFX: Platform Connect Pops in Scene 4 */}
      {[430, 450, 470, 490, 510, 530, 550, 570, 590, 610, 630, 650, 670, 690].map((f) => (
        <Sequence key={`pop-${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile("audio/pop.mp3")} volume={0.5} />
        </Sequence>
      ))}

      {/* SFX: Coin roll sound on score roll in Scene 5 */}
      <Sequence from={740} durationInFrames={40}>
        <Audio src={staticFile("audio/coin.mp3")} volume={0.75} />
      </Sequence>

      {/* SFX: Cheer crowd on Rank up in Scene 7 */}
      <Sequence from={1305} durationInFrames={60}>
        <Audio src={staticFile("audio/cheer.mp3")} volume={0.85} />
      </Sequence>
    </>
  );
};
