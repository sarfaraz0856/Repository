// "Credit card kaise kaam karta hai" full explainer: 14 scenes on the measured narration. No burned-in subtitles.
import React from "react";
import { AbsoluteFill, Composition, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { FPS, LINES, SCENES, TOTAL } from "./timing";
import { K } from "./kit";
import { C01, C02, C03, C04, C05, C06, C07 } from "./scenes1";
import { C08, C09, C10, C11, C12, C13, C14 } from "./scenes2";

const SCENE_COMPONENTS = [C01, C02, C03, C04, C05, C06, C07, C08, C09, C10, C11, C12, C13, C14];

export const CcFullVideo: React.FC<{ audio?: string }> = ({ audio = "audio/ccfull_mix.wav" }) => (
  <AbsoluteFill style={{ background: K.page }}>
    {SCENES.map((s, i) => {
      const Scene = SCENE_COMPONENTS[i];
      const L = LINES.filter((l) => l.scene === i + 1).map((l) => ({ s: l.from - s.from, d: l.dur }));
      return (
        <Sequence key={i} from={s.from} durationInFrames={s.dur} name={`Scene ${i + 1}`}>
          <Scene dur={s.dur} L={L} />
        </Sequence>
      );
    })}
    {audio ? <Audio src={staticFile(audio)} /> : null}
  </AbsoluteFill>
);

export const CcFullComposition: React.FC = () => (
  <Composition id="CreditCardFull" component={CcFullVideo} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} defaultProps={{ audio: "audio/ccfull_mix.wav" }} />
);
