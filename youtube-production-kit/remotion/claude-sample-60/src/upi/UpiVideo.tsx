// "UPI scam se kaise bache" full explainer: 19 scenes on the measured narration. No burned-in subtitles.
import React from "react";
import { AbsoluteFill, Composition, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { FPS, LINES, SCENES, TOTAL } from "./timing";
import { K } from "../ccfull/kit";
import { U01, U02, U03, U04, U05, U06, U07 } from "./scenes1";
import { U08, U09, U10, U11, U12, U13, U14 } from "./scenes2";
import { U15, U16, U17, U18, U19 } from "./scenes3";

const SCENE_COMPONENTS = [U01, U02, U03, U04, U05, U06, U07, U08, U09, U10, U11, U12, U13, U14, U15, U16, U17, U18, U19];

export const UpiVideo: React.FC<{ audio?: string }> = ({ audio = "audio/upi_mix.wav" }) => (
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

export const UpiComposition: React.FC = () => (
  <Composition id="UpiFull" component={UpiVideo} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} defaultProps={{ audio: "audio/upi_mix.wav" }} />
);
