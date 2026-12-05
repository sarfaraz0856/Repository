// Shared pieces for the vertical credit-card Shorts (1080x1920, warm page, centre safe area).
import React from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { K, SANS, SERIF, SceneProps, rise, win } from "../ccfull/kit";

export const W = 1080, PAD = 80, CW = W - 2 * PAD;
/** Frame at fraction x of local line k. */
export const mid = (L: SceneProps["L"], k: number, x: number) => (k < L.length ? L[k].s + L[k].d * x : 1e6);

export const Head: React.FC<{ f: number; kicker: string; children: React.ReactNode; color?: string; top?: number }> = ({ f, kicker, children, color = K.text, top = 250 }) => (
  <div style={{ position: "absolute", left: PAD, width: CW, top, textAlign: "center", ...rise(f, 2) }}>
    <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: 3, color: K.clay }}>{kicker}</div>
    <div style={{ fontFamily: SERIF, fontSize: 80, lineHeight: 1.08, marginTop: 14, color }}>{children}</div>
  </div>
);
export const Card: React.FC<{ top: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ top, style, children }) => (
  <div style={{ position: "absolute", left: PAD, width: CW, top, background: K.card, border: `2px solid ${K.border}`, borderRadius: 34, boxShadow: "0 24px 60px rgba(40,35,20,0.08)", padding: "40px 48px", boxSizing: "border-box", fontFamily: SANS, ...style }}>{children}</div>
);
export const Center: React.FC<{ top: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ top, style, children }) => (
  <div style={{ position: "absolute", left: PAD, width: CW, top, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, ...style }}>{children}</div>
);

const Fade: React.FC<{ dur: number; last: boolean; children: React.ReactNode }> = ({ dur, last, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: last ? 1 : win(f, 0, dur, 8) }}>{children}</AbsoluteFill>;
};

/** Page, dotted background, top progress bar + label, one Sequence per scene, and the mix. */
export const ShortFrame: React.FC<{
  label: string; total: number; audio?: string;
  scenes: { from: number; dur: number }[]; lines: { scene: number; from: number; dur: number }[];
  components: React.FC<SceneProps>[];
}> = ({ label, total, audio, scenes, lines, components }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: K.page, fontFamily: SANS, color: K.text }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(${K.border} 1.6px, transparent 1.6px)`, backgroundSize: "34px 34px", opacity: 0.6 }} />
      <div style={{ position: "absolute", left: PAD, right: PAD, top: 120, height: 10, borderRadius: 5, background: "#EFEBE1" }}>
        <div style={{ width: `${(f / total) * 100}%`, height: "100%", borderRadius: 5, background: K.clay }} />
      </div>
      <div style={{ position: "absolute", left: PAD, top: 150, fontSize: 28, fontWeight: 800, color: K.sub, letterSpacing: 2 }}>{label}</div>
      {scenes.map((s, i) => {
        const Scene = components[i];
        const L = lines.filter((l) => l.scene === i + 1).map((l) => ({ s: l.from - s.from, d: l.dur }));
        return (
          <Sequence key={i} from={s.from} durationInFrames={s.dur} name={`Scene ${i + 1}`}>
            <Fade dur={s.dur} last={i === scenes.length - 1}><Scene dur={s.dur} L={L} /></Fade>
          </Sequence>
        );
      })}
      {audio ? <Audio src={staticFile(audio)} /> : null}
    </AbsoluteFill>
  );
};
