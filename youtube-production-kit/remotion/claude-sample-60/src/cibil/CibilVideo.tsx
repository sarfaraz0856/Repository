// "CIBIL score kaise badhaye" full explainer: 17 scenes on the measured narration. No burned-in subtitles.
import React from "react";
import { AbsoluteFill, Composition, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { FPS, LINES, SCENES, TOTAL } from "./timing";
import { K } from "../ccfull/kit";
import { B01, B02, B03, B04, B05, B06, B07, B08, B09 } from "./scenes1";
import { B10, B11, B12, B13, B14, B15, B16, B17 } from "./scenes2";

const SCENE_COMPONENTS = [B01, B02, B03, B04, B05, B06, B07, B08, B09, B10, B11, B12, B13, B14, B15, B16, B17];

export const CibilVideo: React.FC<{ audio?: string }> = ({ audio = "audio/cibil_mix.wav" }) => (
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

export const CibilComposition: React.FC = () => (
  <Composition id="CibilFull" component={CibilVideo} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} defaultProps={{ audio: "audio/cibil_mix.wav" }} />
);
