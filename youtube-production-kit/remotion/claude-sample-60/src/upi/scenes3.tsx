// UPI scam explainer, scenes 15-19. All on-screen text in English. Staged by local line index a(k).
import React from "react";
import { useCurrentFrame } from "remotion";
import { BoardShell } from "../dub/boards";
import { BAD, BAD_BG, Banner, Box, ICON, Icon, K, OK, OK_BG, Row, SANS, SERIF, SceneProps, Tag, Title, at, p01, pop, rise, win } from "../ccfull/kit";

// 15. What to do if it happens
export const U15: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const steps: [string, string, string][] = [
    ["Call 1930", "National cyber crime helpline · 24×7", ICON.phone],
    ["cybercrime.gov.in", "File the complaint online", ICON.globe],
    ["Call your bank", "Block the account or card", ICON.bank],
    ["Police / cyber cell", "Nearest station, in person", ICON.shield],
  ];
  return (
    <BoardShell f={f} dur={dur} n={15} chapter="Money gone? Do this now">
      <Title f={f} kicker="EVERY MINUTE COUNTS" text="If it already happened" />
      <div style={{ opacity: win(f, 0, a(8)) }}>
        <div style={{ position: "absolute", left: 110, top: 240, ...pop(f, a(1)) }}>
          <Tag tone="bad" style={{ fontSize: 34, padding: "16px 30px" }}>⏱ The sooner you report, the better the chance</Tag>
        </div>
        <div style={{ position: "absolute", left: 110, top: 340, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, width: 1700 }}>
          {steps.map(([t, s, d], i) => (
            <div key={t} style={{ width: 830, display: "flex", alignItems: "center", gap: 26, background: K.card, border: `2px solid ${i === 0 ? BAD : K.border}`, borderRadius: 24, padding: "22px 28px", boxSizing: "border-box", ...rise(f, a(i + 3)) }}>
              <div style={{ width: 72, height: 72, borderRadius: 20, background: i === 0 ? BAD : "#FBEDE6", color: i === 0 ? "#fff" : K.clay, display: "grid", placeItems: "center", fontSize: 32, fontWeight: 900, flexShrink: 0 }}>{i + 1}</div>
              <Icon d={d} size={52} color={i === 0 ? BAD : K.clay} />
              <div><div style={{ fontSize: 38, fontWeight: 900 }}>{t}</div><div style={{ fontSize: 26, color: K.sub }}>{s}</div></div>
            </div>
          ))}
        </div>
        <Box x={110} y={760} w={1700} style={{ padding: "24px 32px", ...rise(f, a(7)) }}>
          <div style={{ fontSize: 26, color: K.sub, fontWeight: 700 }}>KEEP THESE READY</div>
          <div style={{ display: "flex", gap: 14, marginTop: 12 }}>
            {["Transaction ID", "Date and time", "Amount", "Their phone number"].map((t, i) => <div key={t} style={pop(f, a(7) + 10 + i * 8)}><Tag style={{ fontSize: 26 }}>{t}</Tag></div>)}
          </div>
        </Box>
      </div>
      <div style={{ opacity: p01(f, a(8) - 4, 10) }}>
        <Box x={110} y={280} w={820} style={{ padding: "32px 38px", ...rise(f, a(8)) }}>
          <div style={{ fontSize: 26, color: K.sub, fontWeight: 700 }}>AFTER YOU COMPLAIN</div>
          <div style={{ fontSize: 40, fontWeight: 900, marginTop: 10, lineHeight: 1.3 }}>You get an acknowledgement number</div>
          <div style={{ fontSize: 30, color: K.sub, marginTop: 12 }}>Save it. Every update comes against it.</div>
        </Box>
        <Box x={980} y={280} w={830} style={{ padding: "32px 38px", border: `2px solid ${OK}`, background: OK_BG, ...rise(f, a(9)) }}>
          <div style={{ fontSize: 26, color: K.sub, fontWeight: 700 }}>BANK NOT LISTENING?</div>
          <div style={{ fontSize: 40, fontWeight: 900, color: OK, marginTop: 10, lineHeight: 1.3 }}>RBI Ombudsman portal</div>
        </Box>
        <Banner f={f} a={a(11)} y={700}>Open your bank statement once a month</Banner>
      </div>
    </BoardShell>
  );
};

// 16. Do you get the money back?
export const U16: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const bands: [string, string, string][] = [
    ["Within 3 days", "Usually zero liability", OK],
    ["4 to 7 days", "You may bear a part", "#E8913A"],
    ["Later than that", "Bank's own policy decides", BAD],
  ];
  return (
    <BoardShell f={f} dur={dur} n={16} chapter="Do you get the money back?">
      <Title f={f} kicker="RBI RULES" text="Do you get the money back?" />
      <div style={{ position: "absolute", left: 110, top: 240, ...pop(f, a(1)) }}><Tag tone="dark" style={{ fontSize: 28 }}>RBI rule: limited liability for customers</Tag></div>
      <div style={{ position: "absolute", left: 110, top: 330, display: "flex", flexDirection: "column", gap: 18 }}>
        {bands.map(([t, s, c], i) => (
          <div key={t} style={{ width: 1000, display: "flex", alignItems: "center", gap: 26, background: K.card, border: `2px solid ${c}`, borderRadius: 24, padding: "22px 30px", boxSizing: "border-box", ...rise(f, a(i + 2)) }}>
            <div style={{ width: 20, height: 70, borderRadius: 10, background: c }} />
            <div style={{ fontSize: 42, fontWeight: 900, width: 330 }}>{t}</div>
            <div style={{ fontSize: 32, fontWeight: 800, color: c }}>{s}</div>
          </div>
        ))}
      </div>
      <Box x={1180} y={330} w={630} style={{ padding: "32px 38px", border: `2px solid ${BAD}`, background: BAD_BG, ...rise(f, a(5)) }}>
        <div style={{ fontSize: 30, fontWeight: 900, color: BAD }}>THE GOLDEN HOUR</div>
        <div style={{ fontSize: 40, fontWeight: 900, marginTop: 10, lineHeight: 1.3 }}>The first few hours matter most</div>
      </Box>
      <Box x={1180} y={610} w={630} style={{ padding: "28px 34px", ...rise(f, a(6)) }}>
        <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.35 }}>Entered the PIN yourself?<br /><span style={{ color: BAD }}>Getting it back is much harder.</span></div>
      </Box>
      <Banner f={f} a={a(7)} tone="ok" y={830}>Prevention always beats the cure</Banner>
    </BoardShell>
  );
};

// 17. Myths
export const U17: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const myths: [string, string][] = [
    ["Scanning a QR brings money in", "Scanning always sends money out"],
    ["Sharing your UPI ID can empty the account", "No. The PIN stays with you"],
    ["The top Google number is the official one", "It can be an ad, or fake"],
    ["Only older people get scammed", "People in a hurry get scammed, at any age"],
    ["Money gone means money lost", "Report fast and it is often stopped or returned"],
  ];
  return (
    <BoardShell f={f} dur={dur} n={17} chapter="5 myths">
      <Title f={f} kicker="MYTH VS FACT" text="5 things people get wrong" />
      <div style={{ position: "absolute", left: 110, top: 250, display: "flex", flexDirection: "column", gap: 14 }}>
        {myths.map(([m, t], i) => (
          <div key={m} style={{ width: 1700, display: "flex", alignItems: "center", gap: 24, background: K.card, border: `1.5px solid ${K.border}`, borderRadius: 22, padding: "18px 28px", boxSizing: "border-box", ...rise(f, a(1 + i * 2)) }}>
            <div style={{ width: 62, height: 62, borderRadius: 16, background: BAD_BG, color: BAD, display: "grid", placeItems: "center", fontSize: 28, fontWeight: 900, flexShrink: 0 }}>{i + 1}</div>
            <div style={{ width: 720, fontSize: 32, fontWeight: 800 }}>"{m}"</div>
            <div style={pop(f, a(2 + i * 2))}><Tag tone="bad" style={{ fontSize: 24 }}>✕ FALSE</Tag></div>
            <div style={{ fontSize: 29, color: OK, fontWeight: 800, ...rise(f, a(2 + i * 2) + 8) }}>{t}</div>
          </div>
        ))}
      </div>
    </BoardShell>
  );
};

// 18. Recap
export const U18: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const items = [
    "Receiving money never needs a PIN",
    "Don't approve collect requests · don't scan unknown QR codes",
    "Customer care number only from the bank's app",
    "No screen sharing apps · no KYC through a link",
    "Low UPI limit · little money in the UPI account",
  ];
  return (
    <BoardShell f={f} dur={dur} n={18} chapter="Recap">
      <Title f={f} kicker="QUICK" text="Recap" />
      <div style={{ position: "absolute", left: 110, top: 250, display: "flex", flexDirection: "column", gap: 16 }}>
        {items.map((t, i) => <Row key={t} f={f} a={a(i + 1)} n={i + 1} tone="ok" title={t} w={1250} style={{ padding: "14px 26px" }} />)}
      </div>
      <Box x={1420} y={250} w={390} h={330} style={{ display: "grid", placeItems: "center", textAlign: "center", ...pop(f, a(1)) }}>
        <div><Icon d={ICON.shield} size={150} color={OK} /><div style={{ fontSize: 34, fontWeight: 900, marginTop: 14 }}>Stay safe</div></div>
      </Box>
      <div style={{ position: "absolute", left: 1370, top: 640, ...pop(f, a(6)) }}>
        <div style={{ background: BAD, color: "#fff", borderRadius: 24, padding: "22px 44px", textAlign: "center", boxShadow: "0 18px 44px rgba(0,0,0,0.18)" }}>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: 2 }}>SOMETHING WENT WRONG? CALL</div>
          <div style={{ fontSize: 78, fontWeight: 900, lineHeight: 1.1, fontFamily: SANS }}>1930</div>
        </div>
      </div>
    </BoardShell>
  );
};

// 19. Outro
export const U19: React.FC<SceneProps> = ({ dur, L }) => {
  const f = useCurrentFrame(), a = (k: number) => at(L, k, dur);
  const outro = f >= a(3) - 6;
  return (
    <BoardShell f={f} dur={dur} n={19} chapter="Share this">
      <div style={{ opacity: 1 - p01(f, a(3) - 6, 10) }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center", ...rise(f, a(0)) }}>
          <div style={{ fontFamily: SERIF, fontSize: 76, lineHeight: 1.2 }}>Show this to your family</div>
          <div style={{ fontSize: 34, color: K.sub, marginTop: 12 }}>Especially anyone new to UPI</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center", gap: 26 }}>
          {[[ICON.user, "Parents"], [ICON.home, "Grandparents"], [ICON.shop, "Shopkeepers"]].map(([d, t], i) => (
            <div key={t} style={{ width: 320, background: K.card, border: `1.5px solid ${K.border}`, borderRadius: 24, padding: "28px 0", textAlign: "center", ...pop(f, a(0) + 20 + i * 10) }}>
              <Icon d={d} size={74} /><div style={{ fontSize: 32, fontWeight: 800, marginTop: 10 }}>{t}</div>
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 740, textAlign: "center", ...rise(f, a(1)) }}>
          <div style={{ fontSize: 40, fontWeight: 900 }}>Has this happened to you or someone you know?</div>
          <div style={{ fontSize: 32, color: K.sub, marginTop: 10 }}>Tell us in the comments. Your comment can save someone else.</div>
        </div>
      </div>
      {outro ? (
        <div style={{ position: "absolute", inset: 0, opacity: p01(f, a(3) - 6, 10) }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", ...rise(f, a(3)) }}>
            <div style={{ fontFamily: SERIF, fontSize: 80 }}>Found this useful?</div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 420, display: "flex", justifyContent: "center", gap: 26 }}>
            {[["👍  Like", K.dark, a(3) + 10], ["↗  Share", K.dark, a(3) + 26], ["Subscribe", "#CC0000", a(4)]].map(([t, c, d]) => (
              <div key={t as string} style={{ background: c as string, color: "#fff", borderRadius: 999, padding: "22px 46px", fontSize: 38, fontWeight: 800, ...pop(f, d as number) }}>{t}</div>
            ))}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 590, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, ...rise(f, a(4) + 10) }}>
            <div style={{ fontSize: 30, color: K.sub, fontWeight: 600 }}>Subscribe to</div>
            <div style={{ fontSize: 56, fontWeight: 900 }}>Service Queries</div>
            <div style={pop(f, a(4) + 60)}><Tag tone="dark">🔔 Bell icon</Tag></div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 780, textAlign: "center", fontFamily: SERIF, fontSize: 56, ...rise(f, a(5)) }}>See you in the next video!</div>
        </div>
      ) : null}
    </BoardShell>
  );
};
