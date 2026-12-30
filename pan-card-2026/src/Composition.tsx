import { AbsoluteFill, Composition, Sequence } from "remotion";
import timeline from "./timeline.json";
import { Background, Shell, Subtitle } from "./Shell";
import { SCENES } from "./scenes";
import { SiteS3 } from "./site";
import { IntroCard } from "./Intro";
import { Thumb } from "./Thumb";
import { CardA, CardI, CardPH, segFrames } from "./cards";
import { CardDA, CardDI, CardDN, CardDP, CardDT, dlFrames } from "./cards_dl";
import { CardSA, CardSI, CardSM, CardSN, CardST, stFrames } from "./cards_st";
import { CardKA, CardKG, CardKI, CardKN, CardKT, CardKU, crFrames } from "./cards_cr";
import { CardRA, CardRI, CardRN, CardRT, rpFrames } from "./cards_rp";
import { CardMA, CardMI, CardMN, CardMP, CardMT, mnFrames } from "./cards_mn";
import { CardNA, CardNB, CardNC, CardND, CardNE, CardNF, CardNG, CardNH, CardNI, CardNJ, CardNK, CardNL, CardNM, CardNN, mfFrames } from "./cards_mf";
import { CardPA, CardPB, CardPC, CardPD, CardPE, CardPF, CardPG, CardPI, CardPJ, CardPK, CardPL, epFrames } from "./cards_ep";
import { CardLA, CardLB, CardLC, CardLD, CardLE, CardLF, CardLG, CardLH, CardLI, CardLJ, CardLK, laFrames } from "./cards_la";
import { CardUA, CardUB, CardUC, CardUD, CardUE, CardUF, auFrames } from "./cards_au";
import { CardWA, CardWB, CardWF, CardWG, nbFrames } from "./cards_nb";
import { CardWC, CardWD, CardWE } from "./demo_nb";
import { Short1, Short2, shFrames } from "./shorts";
import { CardWH, CardWI, CardWJ, CardWK, CardWL } from "./demo2_nb";
import { CardXA, CardXB, CardXC, CardXD, CardXE, CardXF, CardXG, CardXH, CardXI, CardXJ, adFrames } from "./cards_ad";
import { CardYA, CardYB, CardYC, CardYD, CardYE, CardYF, CardYG, tcFrames } from "./cards_tc";
import { CardZA, CardZB, CardZC, CardZD, CardZE, CardZF, CardZG, CardZH, CardZI, PhoneZ1, PhoneZ2, PhoneZ3, PhoneZ4, pmFrames } from "./cards_pm";

type Scene = { id: number; title: string; from: number; dur: number; beats: number[]; ends: number[]; en: string[] };
const T = timeline as { fps: number; total: number; scenes: Scene[] };

// Burned-in subtitles turned off at the user's request (SRT file is still generated separately).
const SHOW_SUBTITLES = false;

const S3 = T.scenes.find((s) => s.id === 3)!;

export const SampleSite: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0A1A33" }}>
    <Background />
    <SiteS3 b={S3.beats} e={S3.ends} dur={S3.dur} />
    {SHOW_SUBTITLES && S3.en.map((t, i) => (
      <Subtitle key={i} text={t} from={S3.beats[i]} to={S3.ends[i]} />
    ))}
  </AbsoluteFill>
);

export const MyComposition = () => {
  return (
    <>
    {([["CardA", CardA, "A"], ["CardPH", CardPH, "PH"], ["CardI", CardI, "I"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={segFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {([["CardDA", CardDA, "DA"], ["CardDN", CardDN, "DN"], ["CardDP", CardDP, "DP"], ["CardDT", CardDT, "DT"], ["CardDI", CardDI, "DI"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={dlFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {([["CardSA", CardSA, "SA"], ["CardSN", CardSN, "SN"], ["CardST", CardST, "ST"], ["CardSM", CardSM, "SM"], ["CardSI", CardSI, "SI"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={stFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {([["CardKA", CardKA, "KA"], ["CardKU", CardKU, "KU"], ["CardKN", CardKN, "KN"], ["CardKG", CardKG, "KG"], ["CardKT", CardKT, "KT"], ["CardKI", CardKI, "KI"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={crFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {([["CardRA", CardRA, "RA"], ["CardRN", CardRN, "RN"], ["CardRT", CardRT, "RT"], ["CardRI", CardRI, "RI"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={rpFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {([["CardMA", CardMA, "MA"], ["CardMN", CardMN, "MN"], ["CardMP", CardMP, "MP"], ["CardMT", CardMT, "MT"], ["CardMI", CardMI, "MI"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={mnFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {([["CardNA", CardNA, "NA"], ["CardNB", CardNB, "NB"], ["CardNC", CardNC, "NC"], ["CardND", CardND, "ND"], ["CardNE", CardNE, "NE"], ["CardNF", CardNF, "NF"], ["CardNG", CardNG, "NG"], ["CardNH", CardNH, "NH"], ["CardNI", CardNI, "NI"], ["CardNJ", CardNJ, "NJ"], ["CardNK", CardNK, "NK"], ["CardNL", CardNL, "NL"], ["CardNM", CardNM, "NM"], ["CardNN", CardNN, "NN"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={mfFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {([["CardPA", CardPA, "PA"], ["CardPB", CardPB, "PB"], ["CardPC", CardPC, "PC"], ["CardPD", CardPD, "PD"], ["CardPE", CardPE, "PE"], ["CardPF", CardPF, "PF"], ["CardPG", CardPG, "PG"], ["CardPI", CardPI, "PI"], ["CardPJ", CardPJ, "PJ"], ["CardPK", CardPK, "PK"], ["CardPL", CardPL, "PL"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={epFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {([["CardLA", CardLA, "LA"], ["CardLB", CardLB, "LB"], ["CardLC", CardLC, "LC"], ["CardLD", CardLD, "LD"], ["CardLE", CardLE, "LE"], ["CardLF", CardLF, "LF"], ["CardLG", CardLG, "LG"], ["CardLH", CardLH, "LH"], ["CardLI", CardLI, "LI"], ["CardLJ", CardLJ, "LJ"], ["CardLK", CardLK, "LK"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={laFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {([["CardUA", CardUA, "UA"], ["CardUB", CardUB, "UB"], ["CardUC", CardUC, "UC"], ["CardUD", CardUD, "UD"], ["CardUE", CardUE, "UE"], ["CardUF", CardUF, "UF"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={auFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {([["Short1", Short1, "S1"], ["Short2", Short2, "S2"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={shFrames(k)} fps={30} width={1080} height={1920} />
    ))}
    {([["CardWA", CardWA, "WA"], ["CardWB", CardWB, "WB"], ["CardWC", CardWC, "WC"], ["CardWD", CardWD, "WD"], ["CardWE", CardWE, "WE"], ["CardWF", CardWF, "WF"], ["CardWG", CardWG, "WG"], ["CardWH", CardWH, "WH"], ["CardWI", CardWI, "WI"], ["CardWJ", CardWJ, "WJ"], ["CardWK", CardWK, "WK"], ["CardWL", CardWL, "WL"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={nbFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {([["CardXA", CardXA, "XA"], ["CardXB", CardXB, "XB"], ["CardXC", CardXC, "XC"], ["CardXD", CardXD, "XD"], ["CardXE", CardXE, "XE"], ["CardXF", CardXF, "XF"], ["CardXG", CardXG, "XG"], ["CardXH", CardXH, "XH"], ["CardXI", CardXI, "XI"], ["CardXJ", CardXJ, "XJ"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={adFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {([["CardYA", CardYA, "YA"], ["CardYB", CardYB, "YB"], ["CardYC", CardYC, "YC"], ["CardYD", CardYD, "YD"], ["CardYE", CardYE, "YE"], ["CardYF", CardYF, "YF"], ["CardYG", CardYG, "YG"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={tcFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {([["CardZA", CardZA, "ZA"], ["CardZB", CardZB, "ZB"], ["CardZC", CardZC, "ZC"], ["CardZD", CardZD, "ZD"], ["CardZE", CardZE, "ZE"], ["CardZF", CardZF, "ZF"], ["CardZG", CardZG, "ZG"], ["CardZH", CardZH, "ZH"], ["CardZI", CardZI, "ZI"], ["PhoneZ1", PhoneZ1, "Z1"], ["PhoneZ2", PhoneZ2, "Z2"], ["PhoneZ3", PhoneZ3, "Z3"], ["PhoneZ4", PhoneZ4, "Z4"]] as const).map(([id, C, k]) => (
      <Composition key={id} id={id} component={C} durationInFrames={pmFrames(k)} fps={30} width={1920} height={1080} />
    ))}
    {[1, 2, 3].map((v) => (
      <Composition key={v} id={`Thumb${v}`} component={() => <Thumb v={v} />} durationInFrames={1} fps={30} width={1280} height={720} />
    ))}
    <Composition id="IntroCard" component={IntroCard} durationInFrames={211} fps={30} width={1920} height={1080} />
    <Composition id="SampleSite" component={SampleSite} durationInFrames={S3.dur} fps={30} width={1920} height={1080} />
    <Composition
      id="PanCard2026"
      component={PanVideo}
      durationInFrames={T.total}
      fps={30}
      width={1920}
      height={1080}
    />
    </>
  );
};

export const PanVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0A1A33" }}>
      <Background />
      {T.scenes.map((sc) => {
        const def = SCENES[sc.id];
        const Comp = def.C;
        return (
          <Sequence key={sc.id} name={`Scene ${sc.id} – ${sc.title}`} from={sc.from} durationInFrames={sc.dur} premountFor={30}>
            <Shell dur={sc.dur} step={def.step} title={def.title} demo={def.demo}>
              <Comp b={sc.beats} e={sc.ends} dur={sc.dur} />
            </Shell>
            {SHOW_SUBTITLES && sc.en.map((t, i) => (
              <Subtitle key={i} text={t} from={sc.beats[i]} to={sc.ends[i]} />
            ))}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
