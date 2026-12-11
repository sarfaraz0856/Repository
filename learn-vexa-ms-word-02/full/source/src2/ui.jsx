import React from 'react';
import {AbsoluteFill} from 'remotion';

export const NAVY = '#0A1630';
export const TEAL = '#19D3B3';
export const BLUE = '#2E6BFF';
export const AMBER = '#FFC845';
export const WBLUE = '#185ABD';
export const UI = 'Inter, "Liberation Sans", sans-serif';
export const SEGOE = '"Liberation Sans", Inter, sans-serif';

// map of Word font names -> installed families used to imitate them
export const FONTMAP = {
  Calibri: {family: 'Carlito', weight: 400},
  'Calibri (Body)': {family: 'Carlito', weight: 400},
  Arial: {family: 'Liberation Sans', weight: 400},
  'Arial Black': {family: 'Inter', weight: 900},
  Cambria: {family: 'Caladea', weight: 400},
  'Times New Roman': {family: 'Liberation Serif', weight: 400},
  Georgia: {family: 'DejaVu Serif', weight: 400},
  Verdana: {family: 'DejaVu Sans', weight: 400},
  'Century Gothic': {family: 'Inter', weight: 400},
  'Courier New': {family: 'Liberation Mono', weight: 400},
  'Bitstream Charter': {family: 'Bitstream Charter', weight: 400},
};
export const fontCss = (name) => FONTMAP[name] || FONTMAP.Calibri;

// ---------------------------------------------------------------- icons
const S = (p) => <svg width={p.s} height={p.s} viewBox="0 0 24 24" fill="none" stroke={p.c || '#444'} strokeWidth={p.w || 1.6} strokeLinecap="round" strokeLinejoin="round">{p.children}</svg>;
const page = (extra) => <><path d="M6 2.5h8.5L19 7v14.5H6z" fill="#fff" /><path d="M14.5 2.5V7H19" />{extra}</>;
export const Icon = ({n, s = 22}) => {
  const B = '#2b6cc4', R = '#d13438', G = '#3a9b3a', O = '#e8890c';
  switch (n) {
    case 'paste': return <S s={s}><rect x="4" y="4" width="13" height="17" rx="1.5" fill="#f4e7c8" stroke="#8a6d2b" /><rect x="7.5" y="2.5" width="6" height="3.5" rx="1" fill="#ddd" /><rect x="10" y="10" width="10" height="12" fill="#fff" stroke={B} /></S>;
    case 'cut': return <S s={s}><circle cx="6" cy="18" r="3" /><circle cx="18" cy="18" r="3" /><path d="M8 16L18 3M16 16L6 3" /></S>;
    case 'copy': return <S s={s}><rect x="8" y="8" width="12" height="13" rx="1" fill="#fff" /><path d="M5 16V4h11" /></S>;
    case 'brush': return <S s={s}><path d="M5 4h12v5H5z" fill="#f6d36b" stroke="#a07b10" /><path d="M17 6.5h2v5h-8v3" /><rect x="9.5" y="14.5" width="3" height="7" rx="1" fill="#777" /></S>;
    case 'find': case 'zoom': return <S s={s}><circle cx="10" cy="10" r="6" /><path d="M14.5 14.5L20 20" strokeWidth="2.2" /></S>;
    case 'replace': return <S s={s} w={1.4}><text x="2" y="10" fontSize="8" fill="#444" stroke="none" fontFamily="Liberation Sans">ab</text><text x="11" y="21" fontSize="8" fill={B} stroke="none" fontFamily="Liberation Sans">ac</text><path d="M7 13v4h3" /><path d="M9 15.5l1.5 1.5L9 18.5" /></S>;
    case 'select': return <S s={s}><path d="M6 3v15l4-4 3 7 2-1-3-7h6z" fill="#fff" /></S>;
    case 'bullets': return <S s={s}><circle cx="4" cy="6" r="1.6" fill="#444" /><circle cx="4" cy="12" r="1.6" fill="#444" /><circle cx="4" cy="18" r="1.6" fill="#444" /><path d="M9 6h12M9 12h12M9 18h12" /></S>;
    case 'numbering': return <S s={s} w={1.3}><text x="1" y="8.5" fontSize="7" fill="#444" stroke="none" fontFamily="Liberation Sans">1</text><text x="1" y="14.5" fontSize="7" fill="#444" stroke="none" fontFamily="Liberation Sans">2</text><text x="1" y="20.5" fontSize="7" fill="#444" stroke="none" fontFamily="Liberation Sans">3</text><path d="M9 6h12M9 12h12M9 18h12" strokeWidth="1.6" /></S>;
    case 'multilevel': return <S s={s}><path d="M3 5h4M9 5h12M7 12h3M12 12h9M11 19h2M15 19h6" /></S>;
    case 'alignL': return <S s={s}><path d="M3 5h18M3 10h12M3 15h18M3 20h12" /></S>;
    case 'alignC': return <S s={s}><path d="M3 5h18M6 10h12M3 15h18M6 20h12" /></S>;
    case 'alignR': return <S s={s}><path d="M3 5h18M9 10h12M3 15h18M9 20h12" /></S>;
    case 'alignJ': return <S s={s}><path d="M3 5h18M3 10h18M3 15h18M3 20h18" /></S>;
    case 'lineSpacing': return <S s={s}><path d="M10 5h11M10 10h11M10 15h11M10 20h11" /><path d="M4 4v16M2 6.5L4 4l2 2.5M2 17.5L4 20l2-2.5" stroke={B} /></S>;
    case 'indentDec': return <S s={s}><path d="M3 5h18M11 10h10M11 15h10M3 20h18M7 10l-3 2.5L7 15" /></S>;
    case 'indentInc': return <S s={s}><path d="M3 5h18M11 10h10M11 15h10M3 20h18M4 10l3 2.5L4 15" /></S>;
    case 'sort': return <S s={s} w={1.3}><text x="1" y="10" fontSize="8" fill="#444" stroke="none" fontFamily="Liberation Sans">A</text><text x="1" y="21" fontSize="8" fill="#444" stroke="none" fontFamily="Liberation Sans">Z</text><path d="M16 3v17M13 17l3 3 3-3" /></S>;
    case 'pilcrow': return <S s={s}><path d="M15 3v18M11 3v18M17 3h-8a4.5 4.5 0 000 9h2" /></S>;
    case 'shading': return <S s={s}><path d="M5 12l7-7 7 7-7 7z" fill="#fff" /><path d="M19 15c1 2 1 3 0 4" stroke={B} /><rect x="2" y="21" width="20" height="2.5" fill="#ffef00" stroke="none" /></S>;
    case 'borders': return <S s={s}><rect x="3" y="3" width="18" height="18" strokeDasharray="2 2" /><path d="M3 21h18" strokeWidth="2.4" /></S>;
    case 'coverPage': return <S s={s}>{page(<rect x="8" y="9" width="9" height="5" fill={B} stroke="none" />)}</S>;
    case 'blankPage': return <S s={s}>{page()}</S>;
    case 'pageBreak': return <S s={s}><path d="M6 2v6h12V2M6 22v-6h12v6" /><path d="M3 12h18" strokeDasharray="2 2" stroke={B} /></S>;
    case 'table': return <S s={s} w={1.3}><rect x="3" y="4" width="18" height="16" fill="#fff" /><rect x="3" y="4" width="18" height="4" fill="#cfe0f7" /><path d="M3 8h18M3 12h18M3 16h18M9 4v16M15 4v16" /></S>;
    case 'pictures': return <S s={s}><rect x="2.5" y="4" width="19" height="16" rx="1.5" fill="#fff" /><circle cx="8" cy="9" r="2" fill={O} stroke="none" /><path d="M2.5 18l6-6 4 4 3-3 6 6" stroke={G} strokeWidth="1.8" /></S>;
    case 'shapes': return <S s={s}><circle cx="9" cy="9" r="6" fill="#cfe0f7" stroke={B} /><rect x="10" y="10" width="11" height="11" fill="#fde2c4" stroke={O} /></S>;
    case 'icons': return <S s={s}><circle cx="12" cy="7" r="4" fill="#cfe0f7" stroke={B} /><path d="M4 21c0-5 4-7 8-7s8 2 8 7" /></S>;
    case 'smartart': return <S s={s}><rect x="2" y="3" width="8" height="6" fill="#cfe0f7" stroke={B} /><rect x="14" y="15" width="8" height="6" fill="#cfe0f7" stroke={B} /><rect x="2" y="15" width="8" height="6" fill="#cfe0f7" stroke={B} /><path d="M6 9v6M10 18h4" /></S>;
    case 'chart': return <S s={s}><path d="M3 21h18" /><rect x="5" y="12" width="3" height="9" fill={B} stroke="none" /><rect x="10.5" y="7" width="3" height="14" fill={O} stroke="none" /><rect x="16" y="3" width="3" height="18" fill={G} stroke="none" /></S>;
    case 'screenshot': return <S s={s}><rect x="2" y="5" width="20" height="14" rx="1" /><path d="M6 15l3-3 3 3 5-5" stroke={B} /></S>;
    case 'header': return <S s={s}>{page(<rect x="8" y="5" width="8" height="3" fill={B} stroke="none" />)}</S>;
    case 'footer': return <S s={s}>{page(<rect x="8" y="17" width="8" height="2.5" fill={B} stroke="none" />)}</S>;
    case 'pageNumber': return <S s={s}>{page(<text x="9.5" y="18" fontSize="8" fill={B} stroke="none" fontFamily="Liberation Sans" fontWeight="bold">#</text>)}</S>;
    case 'textBox': return <S s={s}><rect x="3" y="4" width="18" height="16" fill="#fff" /><text x="7.5" y="16.5" fontSize="11" fill={B} stroke="none" fontFamily="Liberation Sans" fontWeight="bold">A</text></S>;
    case 'wordArt': return <S s={s}><text x="3" y="19" fontSize="17" fill="#fff" stroke={B} strokeWidth="1.2" fontFamily="Liberation Serif" fontStyle="italic" fontWeight="bold">A</text></S>;
    case 'dropCap': return <S s={s}><text x="2" y="15" fontSize="14" fill={B} stroke="none" fontFamily="Liberation Serif">A</text><path d="M13 6h8M13 11h8M3 18h18M3 22h18" /></S>;
    case 'equation': return <S s={s} w={1.3}><text x="4" y="18" fontSize="16" fill="#444" stroke="none" fontFamily="Liberation Serif">π</text></S>;
    case 'symbol': return <S s={s} w={1.3}><text x="3" y="19" fontSize="17" fill="#444" stroke="none" fontFamily="Liberation Serif">Ω</text></S>;
    case 'themes': return <S s={s}><rect x="2" y="3" width="20" height="18" rx="2" fill="#fff" /><text x="4" y="15" fontSize="10" fill="#444" stroke="none" fontFamily="Liberation Serif">Aa</text><rect x="4" y="17" width="4" height="2.5" fill={B} stroke="none" /><rect x="9" y="17" width="4" height="2.5" fill={O} stroke="none" /><rect x="14" y="17" width="4" height="2.5" fill={G} stroke="none" /></S>;
    case 'colors': return <S s={s}><circle cx="8" cy="8" r="4.5" fill={R} stroke="none" /><circle cx="16" cy="8" r="4.5" fill={B} stroke="none" /><circle cx="12" cy="15.5" r="4.5" fill={G} stroke="none" /></S>;
    case 'fonts': return <S s={s} w={1}><text x="1" y="18" fontSize="15" fill="#444" stroke="none" fontFamily="Liberation Serif">A</text><text x="12" y="18" fontSize="12" fill={B} stroke="none" fontFamily="Liberation Sans">A</text></S>;
    case 'paraSpacing': return <S s={s}><path d="M9 6h12M9 10h12M9 16h12M9 20h12M4 4v16" /><path d="M2 6l2-2 2 2M2 18l2 2 2-2" /></S>;
    case 'effects': return <S s={s}><rect x="4" y="4" width="14" height="14" rx="2" fill="#fff" /><rect x="7" y="7" width="14" height="14" rx="2" fill="#cfe0f7" stroke={B} /></S>;
    case 'check': return <S s={s}><path d="M5 12l5 5 9-10" stroke={G} strokeWidth="2.2" /></S>;
    case 'watermark': return <S s={s}>{page(<text x="7" y="18" fontSize="7" fill="#aaa" stroke="none" transform="rotate(-35 12 14)" fontFamily="Liberation Sans">DRAFT</text>)}</S>;
    case 'pageColor': return <S s={s}>{page(<rect x="8" y="9" width="8" height="9" fill="#bfe3c8" stroke="none" />)}</S>;
    case 'pageBorders': return <S s={s}>{page(<rect x="8" y="6" width="9" height="13" stroke={B} strokeWidth="1.8" />)}</S>;
    case 'margins': return <S s={s}>{page(<rect x="8.5" y="6" width="8" height="13" stroke={B} strokeDasharray="1.6 1.4" />)}</S>;
    case 'orientation': return <S s={s}><rect x="2" y="7" width="12" height="15" fill="#fff" /><rect x="8" y="2" width="14" height="10" fill="#fff" stroke={B} /></S>;
    case 'size': return <S s={s}>{page(<path d="M3 6v15M1.5 6h3M1.5 21h3" stroke={B} />)}</S>;
    case 'columns': return <S s={s}>{page(<path d="M8 8h3.5M8 11h3.5M8 14h3.5M13.5 8H17M13.5 11H17M13.5 14H17" stroke={B} />)}</S>;
    case 'breaks': return <S s={s}><path d="M5 3v6h14V3M5 21v-6h14v6M3 12h3M9 12h3M15 12h3" /></S>;
    case 'lineNumbers': return <S s={s} w={1.2}><text x="1" y="9" fontSize="7" fill={B} stroke="none">1</text><text x="1" y="19" fontSize="7" fill={B} stroke="none">2</text><path d="M8 6h13M8 11h13M8 16h13M8 21h13" strokeWidth="1.6" /></S>;
    case 'hyphenation': return <S s={s}><path d="M3 6h18M3 11h12M3 16h18M3 21h10M16 11h3" /></S>;
    case 'spelling': return <S s={s} w={1.2}><text x="1" y="11" fontSize="9" fill="#444" stroke="none" fontFamily="Liberation Sans" fontWeight="bold">ABC</text><path d="M7 17l4 4 9-9" stroke={G} strokeWidth="2.2" /></S>;
    case 'thesaurus': return <S s={s}><path d="M4 4h7a2 2 0 012 2v15a2 2 0 00-2-2H4zM20 4h-7a2 2 0 00-2 2v15a2 2 0 012-2h7z" fill="#fff" /></S>;
    case 'wordCount': return <S s={s} w={1.2}><text x="2" y="10" fontSize="8" fill="#444" stroke="none" fontFamily="Liberation Sans" fontWeight="bold">ABC</text><text x="3" y="21" fontSize="8" fill={B} stroke="none" fontFamily="Liberation Sans" fontWeight="bold">123</text></S>;
    case 'readAloud': return <S s={s}><text x="1" y="17" fontSize="13" fill="#444" stroke="none" fontFamily="Liberation Sans">A</text><path d="M14 9a4 4 0 010 6M17 6.5a8 8 0 010 11" /></S>;
    case 'comment': return <S s={s}><path d="M3 4h18v13H9l-5 4v-4H3z" fill="#fff" /></S>;
    case 'track': return <S s={s}>{page(<path d="M9 18l8-8 2 2-8 8H9z" fill="#fde2c4" stroke={O} />)}</S>;
    case 'accept': return <S s={s}>{page(<path d="M8 13l3 3 6-7" stroke={G} strokeWidth="2" />)}</S>;
    case 'readMode': return <S s={s}><path d="M2 5h8a2 2 0 012 2v13a2 2 0 00-2-2H2zM22 5h-8a2 2 0 00-2 2v13a2 2 0 012-2h8z" fill="#fff" /></S>;
    case 'printLayout': return <S s={s}>{page(<path d="M9 9h7M9 12h7M9 15h5" />)}</S>;
    case 'webLayout': return <S s={s}><circle cx="12" cy="12" r="9" fill="#fff" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></S>;
    case 'pct100': return <S s={s} w={1}><text x="0" y="16" fontSize="9" fill="#444" stroke="none" fontFamily="Liberation Sans" fontWeight="bold">100</text></S>;
    case 'closeHF': return <S s={s}><rect x="3" y="3" width="18" height="18" rx="2" fill="#fde7e9" stroke={R} /><path d="M8 8l8 8M16 8l-8 8" stroke={R} strokeWidth="2.2" /></S>;
    case 'dateTime': return <S s={s}><rect x="3" y="5" width="18" height="16" rx="1" fill="#fff" /><path d="M3 9h18M8 3v4M16 3v4" /></S>;
    case 'docInfo': return <S s={s}>{page(<circle cx="12.5" cy="14" r="3.5" stroke={B} />)}</S>;
    case 'goto': return <S s={s}>{page(<path d="M9 12h7M13 9l3 3-3 3" stroke={B} />)}</S>;
    case 'fill': return <S s={s}><path d="M5 12l7-7 7 7-7 7z" fill="#fff" /><path d="M19 15c1 2 1 3 0 4" stroke={B} /><rect x="2" y="21" width="20" height="2.5" fill={O} stroke="none" /></S>;
    case 'outline': return <S s={s}><path d="M4 18L17 5l2 2L6 20H4z" fill="#fff" /><rect x="2" y="21" width="20" height="2.5" fill={B} stroke="none" /></S>;
    case 'wrap': return <S s={s}><rect x="8" y="8" width="8" height="8" fill="#cfe0f7" stroke={B} /><path d="M3 4h18M3 20h18M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3" /></S>;
    case 'position': return <S s={s}>{page(<rect x="12" y="6" width="5" height="5" fill="#cfe0f7" stroke={B} />)}</S>;
    case 'forward': return <S s={s}><rect x="3" y="3" width="11" height="11" fill="#fff" /><rect x="9" y="9" width="12" height="12" fill="#cfe0f7" stroke={B} /></S>;
    case 'save': return <S s={s} c="#fff"><path d="M4 4h13l3 3v13H4z" /><path d="M8 4v5h7V4M7 20v-6h10v6" /></S>;
    case 'undo': return <S s={s} c="#fff" w={2}><path d="M9 14L4 9l5-5" /><path d="M4 9h10a6 6 0 010 12h-3" /></S>;
    case 'redo': return <S s={s} c="#fff" w={2}><path d="M15 14l5-5-5-5" /><path d="M20 9H10a6 6 0 000 12h3" /></S>;
    case 'folder': return <S s={s}><path d="M2 6h7l2 2h11v12H2z" fill="#f6d36b" stroke="#c49b1a" /></S>;
    case 'pc': return <S s={s}><rect x="2" y="4" width="20" height="12" rx="1" fill="#cfe0f7" stroke={B} /><path d="M8 20h8M12 16v4" /></S>;
    case 'cloud': return <S s={s}><path d="M7 18h11a4 4 0 00.5-8A6 6 0 007 9a4.5 4.5 0 000 9z" fill="#cfe0f7" stroke={B} /></S>;
    case 'printer': return <S s={s}><rect x="6" y="2" width="12" height="6" fill="#fff" /><rect x="2" y="8" width="20" height="9" rx="1.5" fill="#ddd" /><rect x="6" y="14" width="12" height="8" fill="#fff" /></S>;
    case 'pdf': return <S s={s}>{page(<rect x="5" y="12" width="12" height="6" fill={R} stroke="none" />)}<text x="6" y="17" fontSize="5" fill="#fff" stroke="none" fontFamily="Liberation Sans" fontWeight="bold">PDF</text></S>;
    case 'grow': return <S s={s} w={1}><text x="1" y="19" fontSize="16" fill="#333" stroke="none" fontFamily="Liberation Sans">A</text><path d="M17 8l3-4 3 4" fill="#333" stroke="none" /></S>;
    case 'shrink': return <S s={s} w={1}><text x="2" y="19" fontSize="12" fill="#333" stroke="none" fontFamily="Liberation Sans">A</text><path d="M15 5l3 4 3-4" fill="#333" stroke="none" /></S>;
    case 'case': return <S s={s} w={1}><text x="1" y="18" fontSize="14" fill="#333" stroke="none" fontFamily="Liberation Sans">Aa</text></S>;
    case 'clear': return <S s={s} w={1.2}><text x="1" y="17" fontSize="14" fill="#333" stroke="none" fontFamily="Liberation Sans">A</text><path d="M13 13l8 8M21 13l-8 8" stroke={R} strokeWidth="1.8" /></S>;
    case 'texteffect': return <S s={s} w={1}><text x="3" y="19" fontSize="17" fill="#cfe0f7" stroke={B} strokeWidth="1" fontFamily="Liberation Sans" fontWeight="bold">A</text></S>;
    case 'dictate': return <S s={s}><rect x="9" y="2" width="6" height="12" rx="3" fill="#fff" /><path d="M5 11a7 7 0 0014 0M12 18v4" /></S>;
    case 'editor': return <S s={s}><path d="M5 19l10-10 2 2L7 21H5z" fill="#cfe0f7" stroke={B} /><path d="M14 4l2 2M19 3v4M17 5h4" /></S>;
    case 'eraser': return <S s={s}><path d="M4 16l9-9 6 6-6 6H8z" fill="#fde2c4" /></S>;
    default: return <S s={s}><rect x="4" y="4" width="16" height="16" rx="2" /></S>;
  }
};

// ---------------------------------------------------------------- ribbons
// auto layout: group(label, x0, columns). column = {big: item} | {small: [items]} | {row: [items]} | {gallery: n, ...}
const cw = (label) => Math.round(label.length * 7.3);
export function buildRibbon(spec) {
  const items = [], groups = [];
  let x = 10;
  for (const g of spec) {
    const gx = x;
    x += 6;
    for (const col of g.cols) {
      if (col.big) {
        const it = col.big;
        const w = it.w || Math.max(54, cw(it.label) + 16);
        items.push({...it, kind: 'big', x, y: 96, w, h: 94});
        x += w + 4;
      } else if (col.small) {
        let w = 0;
        col.small.forEach((it, i) => { const iw = it.w || (it.label ? cw(it.label) + 38 + (it.arrow ? 10 : 0) : 30); w = Math.max(w, iw); });
        col.small.forEach((it, i) => items.push({...it, kind: it.kind || 'small', x, y: 98 + i * 32, w: it.w || w, h: 28}));
        x += w + 6;
      } else if (col.gallery) {
        const n = col.gallery, tw = col.tw || 92;
        for (let i = 0; i < n; i++) items.push({id: `${col.id}${i}`, kind: 'tile', x: x + i * (tw + 6), y: 98, w: tw, h: 86, tile: col.tile, i});
        x += n * (tw + 6) + 22;
        items.push({id: `${col.id}More`, kind: 'scroll', x: x - 20, y: 98, w: 16, h: 86});
      } else if (col.check) {
        let w = 0;
        col.check.forEach((it) => { w = Math.max(w, cw(it.label) + 30); });
        col.check.forEach((it, i) => items.push({...it, kind: 'check', x, y: 98 + i * 32, w, h: 28}));
        x += w + 6;
      } else if (col.spin) {
        col.spin.forEach((it, i) => items.push({...it, kind: 'spin', x, y: 100 + i * 40, w: 150, h: 30}));
        x += 160;
      }
    }
    x += 6;
    groups.push({label: g.label, x: gx, w: x - gx});
    x += 8;
  }
  return {items, groups};
}

const HOME = (() => {
  const items = [
    {id: 'paste', kind: 'big', x: 14, y: 96, w: 66, h: 94, label: 'Paste', icon: 'paste', arrow: true},
    {id: 'cut', kind: 'small', x: 88, y: 98, w: 74, h: 28, label: 'Cut', icon: 'cut'},
    {id: 'copy', kind: 'small', x: 88, y: 130, w: 74, h: 28, label: 'Copy', icon: 'copy'},
    {id: 'formatPainter', kind: 'small', x: 88, y: 162, w: 150, h: 28, label: 'Format Painter', icon: 'brush'},
    {id: 'fontName', kind: 'combo', x: 266, y: 100, w: 186, h: 32, value: 'Calibri (Body)'},
    {id: 'fontSize', kind: 'combo', x: 456, y: 100, w: 58, h: 32, value: '11'},
    {id: 'grow', kind: 'icon', x: 520, y: 100, w: 30, h: 32, icon: 'grow'},
    {id: 'shrink', kind: 'icon', x: 552, y: 100, w: 30, h: 32, icon: 'shrink'},
    {id: 'case', kind: 'icon', x: 586, y: 100, w: 34, h: 32, icon: 'case'},
    {id: 'clearFmt', kind: 'icon', x: 624, y: 100, w: 32, h: 32, icon: 'clear'},
    {id: 'bold', kind: 'txt', x: 266, y: 144, w: 32, h: 32, t: 'B', st: {fontWeight: 900, fontFamily: 'Carlito'}},
    {id: 'italic', kind: 'txt', x: 300, y: 144, w: 32, h: 32, t: 'I', st: {fontStyle: 'italic', fontFamily: 'Liberation Serif'}},
    {id: 'underline', kind: 'txt', x: 334, y: 144, w: 32, h: 32, t: 'U', st: {textDecoration: 'underline', fontFamily: 'Carlito'}},
    {id: 'strike', kind: 'txt', x: 368, y: 144, w: 34, h: 32, t: 'ab', st: {textDecoration: 'line-through', fontSize: 17}},
    {id: 'sub', kind: 'txt', x: 404, y: 144, w: 32, h: 32, t: 'x₂', st: {fontSize: 17}},
    {id: 'sup', kind: 'txt', x: 438, y: 144, w: 32, h: 32, t: 'x²', st: {fontSize: 17}},
    {id: 'textEffect', kind: 'icon', x: 474, y: 144, w: 32, h: 32, icon: 'texteffect'},
    {id: 'highlight', kind: 'swatch', x: 510, y: 144, w: 34, h: 32, t: 'ab', bar: '#ffef00'},
    {id: 'highlightArrow', kind: 'arrow', x: 544, y: 144, w: 14, h: 32},
    {id: 'fontColor', kind: 'swatch', x: 562, y: 144, w: 34, h: 32, t: 'A', bar: '#e3242b'},
    {id: 'fontColorArrow', kind: 'arrow', x: 596, y: 144, w: 14, h: 32},
    {id: 'bullets', kind: 'icon', x: 690, y: 100, w: 32, h: 32, icon: 'bullets'},
    {id: 'bulletsArrow', kind: 'arrow', x: 722, y: 100, w: 12, h: 32},
    {id: 'numbering', kind: 'icon', x: 738, y: 100, w: 32, h: 32, icon: 'numbering'},
    {id: 'numberingArrow', kind: 'arrow', x: 770, y: 100, w: 12, h: 32},
    {id: 'multilevel', kind: 'icon', x: 786, y: 100, w: 32, h: 32, icon: 'multilevel'},
    {id: 'indentDec', kind: 'icon', x: 830, y: 100, w: 32, h: 32, icon: 'indentDec'},
    {id: 'indentInc', kind: 'icon', x: 864, y: 100, w: 32, h: 32, icon: 'indentInc'},
    {id: 'sort', kind: 'icon', x: 900, y: 100, w: 32, h: 32, icon: 'sort'},
    {id: 'pilcrow', kind: 'icon', x: 934, y: 100, w: 32, h: 32, icon: 'pilcrow'},
    {id: 'alignL', kind: 'icon', x: 690, y: 144, w: 32, h: 32, icon: 'alignL'},
    {id: 'alignC', kind: 'icon', x: 724, y: 144, w: 32, h: 32, icon: 'alignC'},
    {id: 'alignR', kind: 'icon', x: 758, y: 144, w: 32, h: 32, icon: 'alignR'},
    {id: 'alignJ', kind: 'icon', x: 792, y: 144, w: 32, h: 32, icon: 'alignJ'},
    {id: 'lineSpacing', kind: 'icon', x: 830, y: 144, w: 32, h: 32, icon: 'lineSpacing'},
    {id: 'lineSpacingArrow', kind: 'arrow', x: 862, y: 144, w: 12, h: 32},
    {id: 'shading', kind: 'icon', x: 880, y: 144, w: 32, h: 32, icon: 'shading'},
    {id: 'borders', kind: 'icon', x: 916, y: 144, w: 32, h: 32, icon: 'borders'},
    {id: 'bordersArrow', kind: 'arrow', x: 948, y: 144, w: 14, h: 32},
    ...['Normal', 'No Spacing', 'Heading 1', 'Heading 2', 'Title', 'Subtitle'].map((n, i) => ({id: `style${i}`, kind: 'style', x: 996 + i * 104, y: 98, w: 98, h: 86, label: n, i})),
    {id: 'stylesMore', kind: 'scroll', x: 1622, y: 98, w: 16, h: 86},
    {id: 'find', kind: 'small', x: 1664, y: 98, w: 92, h: 28, label: 'Find', icon: 'find', arrow: true},
    {id: 'replace', kind: 'small', x: 1664, y: 130, w: 92, h: 28, label: 'Replace', icon: 'replace'},
    {id: 'select', kind: 'small', x: 1664, y: 162, w: 92, h: 28, label: 'Select', icon: 'select', arrow: true},
    {id: 'dictate', kind: 'big', x: 1780, y: 96, w: 62, h: 94, label: 'Dictate', icon: 'dictate', arrow: true},
    {id: 'editorBtn', kind: 'big', x: 1846, y: 96, w: 62, h: 94, label: 'Editor', icon: 'editor'},
  ];
  const groups = [
    {label: 'Clipboard', x: 8, w: 248}, {label: 'Font', x: 258, w: 418}, {label: 'Paragraph', x: 680, w: 296},
    {label: 'Styles', x: 984, w: 666}, {label: 'Editing', x: 1654, w: 116}, {label: 'Voice', x: 1774, w: 70}, {label: 'Editor', x: 1846, w: 66},
  ];
  return {items, groups};
})();

export const RIBBONS = {
  Home: HOME,
  Insert: buildRibbon([
    {label: 'Pages', cols: [{small: [{id: 'coverPage', label: 'Cover Page', icon: 'coverPage', arrow: true}, {id: 'blankPage', label: 'Blank Page', icon: 'blankPage'}, {id: 'pageBreak', label: 'Page Break', icon: 'pageBreak'}]}]},
    {label: 'Tables', cols: [{big: {id: 'table', label: 'Table', icon: 'table', arrow: true}}]},
    {label: 'Illustrations', cols: [{big: {id: 'pictures', label: 'Pictures', icon: 'pictures', arrow: true}}, {big: {id: 'shapes', label: 'Shapes', icon: 'shapes', arrow: true}}, {big: {id: 'icons', label: 'Icons', icon: 'icons'}}, {small: [{id: 'smartart', label: 'SmartArt', icon: 'smartart'}, {id: 'chart', label: 'Chart', icon: 'chart'}, {id: 'screenshot', label: 'Screenshot', icon: 'screenshot', arrow: true}]}]},
    {label: 'Header & Footer', cols: [{big: {id: 'header', label: 'Header', icon: 'header', arrow: true}}, {big: {id: 'footer', label: 'Footer', icon: 'footer', arrow: true}}, {big: {id: 'pageNumber', label: 'Page Number', icon: 'pageNumber', arrow: true, w: 104}}]},
    {label: 'Text', cols: [{big: {id: 'textBox', label: 'Text Box', icon: 'textBox', arrow: true}}, {small: [{id: 'wordArt', label: 'WordArt', icon: 'wordArt', arrow: true}, {id: 'dropCap', label: 'Drop Cap', icon: 'dropCap', arrow: true}, {id: 'dateTimeI', label: 'Date & Time', icon: 'dateTime'}]}]},
    {label: 'Symbols', cols: [{small: [{id: 'equation', label: 'Equation', icon: 'equation', arrow: true}, {id: 'symbol', label: 'Symbol', icon: 'symbol', arrow: true}]}]},
  ]),
  Design: buildRibbon([
    {label: 'Themes', cols: [{big: {id: 'themes', label: 'Themes', icon: 'themes', arrow: true}}]},
    {label: 'Document Formatting', cols: [{gallery: 7, id: 'docFmt', tile: 'fmt', tw: 84}, {big: {id: 'colors', label: 'Colors', icon: 'colors', arrow: true}}, {big: {id: 'fonts', label: 'Fonts', icon: 'fonts', arrow: true}}, {small: [{id: 'paraSpacing', label: 'Paragraph Spacing', icon: 'paraSpacing', arrow: true}, {id: 'effects', label: 'Effects', icon: 'effects', arrow: true}, {id: 'setDefault', label: 'Set as Default', icon: 'check'}]}]},
    {label: 'Page Background', cols: [{big: {id: 'watermark', label: 'Watermark', icon: 'watermark', arrow: true}}, {big: {id: 'pageColor', label: 'Page Color', icon: 'pageColor', arrow: true}}, {big: {id: 'pageBorders', label: 'Page Borders', icon: 'pageBorders', w: 100}}]},
  ]),
  Layout: buildRibbon([
    {label: 'Page Setup', cols: [{big: {id: 'margins', label: 'Margins', icon: 'margins', arrow: true}}, {big: {id: 'orientation', label: 'Orientation', icon: 'orientation', arrow: true, w: 94}}, {big: {id: 'size', label: 'Size', icon: 'size', arrow: true}}, {big: {id: 'columns', label: 'Columns', icon: 'columns', arrow: true}}, {small: [{id: 'breaks', label: 'Breaks', icon: 'breaks', arrow: true}, {id: 'lineNumbers', label: 'Line Numbers', icon: 'lineNumbers', arrow: true}, {id: 'hyphenation', label: 'Hyphenation', icon: 'hyphenation', arrow: true}]}]},
    {label: 'Paragraph', cols: [{spin: [{id: 'indentLeft', label: 'Indent Left', value: '0 cm'}, {id: 'indentRight', label: 'Indent Right', value: '0 cm'}]}, {spin: [{id: 'spBefore', label: 'Spacing Before', value: '0 pt'}, {id: 'spAfter', label: 'Spacing After', value: '8 pt'}]}]},
    {label: 'Arrange', cols: [{big: {id: 'position', label: 'Position', icon: 'position', arrow: true}}, {big: {id: 'wrapText', label: 'Wrap Text', icon: 'wrap', arrow: true}}, {big: {id: 'forward', label: 'Bring Forward', icon: 'forward', arrow: true, w: 104}}]},
  ]),
  Review: buildRibbon([
    {label: 'Proofing', cols: [{big: {id: 'spelling', label: 'Spelling & Grammar', icon: 'spelling', w: 96}}, {small: [{id: 'thesaurus', label: 'Thesaurus', icon: 'thesaurus'}, {id: 'wordCount', label: 'Word Count', icon: 'wordCount'}]}]},
    {label: 'Speech', cols: [{big: {id: 'readAloud', label: 'Read Aloud', icon: 'readAloud'}}]},
    {label: 'Comments', cols: [{big: {id: 'newComment', label: 'New Comment', icon: 'comment', w: 90}}]},
    {label: 'Tracking', cols: [{big: {id: 'trackChanges', label: 'Track Changes', icon: 'track', arrow: true, w: 100}}]},
    {label: 'Changes', cols: [{big: {id: 'accept', label: 'Accept', icon: 'accept', arrow: true}}]},
  ]),
  View: buildRibbon([
    {label: 'Views', cols: [{big: {id: 'readMode', label: 'Read Mode', icon: 'readMode'}}, {big: {id: 'printLayout', label: 'Print Layout', icon: 'printLayout', w: 86}}, {big: {id: 'webLayout', label: 'Web Layout', icon: 'webLayout', w: 84}}]},
    {label: 'Show', cols: [{check: [{id: 'ruler', label: 'Ruler', on: true}, {id: 'gridlines', label: 'Gridlines'}, {id: 'navPaneChk', label: 'Navigation Pane'}]}]},
    {label: 'Zoom', cols: [{big: {id: 'zoomBtn', label: 'Zoom', icon: 'zoom'}}, {big: {id: 'z100', label: '100%', icon: 'pct100'}}]},
  ]),
  References: buildRibbon([{label: 'Table of Contents', cols: [{big: {id: 'toc', label: 'Table of Contents', icon: 'printLayout', w: 110}}]}, {label: 'Footnotes', cols: [{big: {id: 'footnote', label: 'Insert Footnote', icon: 'lineNumbers', w: 100}}]}]),
  Mailings: buildRibbon([{label: 'Create', cols: [{big: {id: 'envelopes', label: 'Envelopes', icon: 'blankPage'}}, {big: {id: 'labels', label: 'Labels', icon: 'table'}}]}]),
  Help: buildRibbon([{label: 'Help', cols: [{big: {id: 'helpBtn', label: 'Help', icon: 'comment'}}]}]),
  'Table Design': buildRibbon([
    {label: 'Table Style Options', cols: [{check: [{id: 'hdrRow', label: 'Header Row', on: true}, {id: 'totalRow', label: 'Total Row'}, {id: 'bandedRows', label: 'Banded Rows', on: true}]}, {check: [{id: 'firstCol', label: 'First Column', on: true}, {id: 'lastCol', label: 'Last Column'}, {id: 'bandedCols', label: 'Banded Columns'}]}]},
    {label: 'Table Styles', cols: [{gallery: 7, id: 'tblStyle', tile: 'tbl', tw: 80}, {big: {id: 'tblShading', label: 'Shading', icon: 'shading', arrow: true}}]},
    {label: 'Borders', cols: [{big: {id: 'borderStyles', label: 'Border Styles', icon: 'borders', arrow: true, w: 92}}, {big: {id: 'tblBorders', label: 'Borders', icon: 'borders', arrow: true}}]},
  ]),
  'Picture Format': buildRibbon([
    {label: 'Adjust', cols: [{big: {id: 'removeBg', label: 'Remove Background', icon: 'eraser', w: 96}}, {big: {id: 'corrections', label: 'Corrections', icon: 'effects', arrow: true, w: 90}}, {small: [{id: 'picColor', label: 'Color', icon: 'colors', arrow: true}, {id: 'artistic', label: 'Artistic Effects', icon: 'texteffect', arrow: true}, {id: 'transparency', label: 'Transparency', icon: 'shading', arrow: true}]}]},
    {label: 'Picture Styles', cols: [{gallery: 6, id: 'picStyle', tile: 'pic', tw: 70}, {small: [{id: 'picBorder', label: 'Picture Border', icon: 'outline', arrow: true}, {id: 'picEffects', label: 'Picture Effects', icon: 'effects', arrow: true}, {id: 'picLayout', label: 'Picture Layout', icon: 'smartart', arrow: true}]}]},
    {label: 'Arrange', cols: [{big: {id: 'picPosition', label: 'Position', icon: 'position', arrow: true}}, {big: {id: 'wrapText', label: 'Wrap Text', icon: 'wrap', arrow: true}}, {small: [{id: 'picForward', label: 'Bring Forward', icon: 'forward', arrow: true}, {id: 'picBackward', label: 'Send Backward', icon: 'forward', arrow: true}, {id: 'picAlign', label: 'Align', icon: 'alignC', arrow: true}]}]},
    {label: 'Size', cols: [{big: {id: 'crop', label: 'Crop', icon: 'size', arrow: true}}, {spin: [{id: 'picH', label: 'Height:', value: '4.13 cm'}, {id: 'picW', label: 'Width:', value: '3.2 cm'}]}]},
  ]),
  'Shape Format': buildRibbon([
    {label: 'Insert Shapes', cols: [{big: {id: 'sfShapes', label: 'Shapes', icon: 'shapes', arrow: true}}]},
    {label: 'Shape Styles', cols: [{gallery: 6, id: 'shStyle', tile: 'shape', tw: 64}, {small: [{id: 'shapeFill', label: 'Shape Fill', icon: 'fill', arrow: true}, {id: 'shapeOutline', label: 'Shape Outline', icon: 'outline', arrow: true}, {id: 'shapeEffects', label: 'Shape Effects', icon: 'effects', arrow: true}]}]},
    {label: 'Arrange', cols: [{big: {id: 'sfPosition', label: 'Position', icon: 'position', arrow: true}}, {big: {id: 'sfWrap', label: 'Wrap Text', icon: 'wrap', arrow: true}}]},
  ]),
  'Header & Footer': buildRibbon([
    {label: 'Header & Footer', cols: [{big: {id: 'hfHeader', label: 'Header', icon: 'header', arrow: true}}, {big: {id: 'hfFooter', label: 'Footer', icon: 'footer', arrow: true}}, {big: {id: 'hfPageNumber', label: 'Page Number', icon: 'pageNumber', arrow: true, w: 104}}]},
    {label: 'Insert', cols: [{big: {id: 'hfDate', label: 'Date & Time', icon: 'dateTime', w: 84}}, {big: {id: 'hfDocInfo', label: 'Document Info', icon: 'docInfo', arrow: true, w: 100}}]},
    {label: 'Navigation', cols: [{big: {id: 'gotoHeader', label: 'Go to Header', icon: 'goto', w: 90}}, {big: {id: 'gotoFooter', label: 'Go to Footer', icon: 'goto', w: 90}}]},
    {label: 'Options', cols: [{check: [{id: 'diffFirst', label: 'Different First Page'}, {id: 'diffOdd', label: 'Different Odd & Even Pages'}, {id: 'showText', label: 'Show Document Text', on: true}]}]},
    {label: 'Close', cols: [{big: {id: 'closeHF', label: 'Close Header and Footer', icon: 'closeHF', w: 104}}]},
  ]),
};
export const TABS_BASE = ['File', 'Home', 'Insert', 'Design', 'Layout', 'References', 'Mailings', 'Review', 'View', 'Help'];
export const tabsFor = (ctx) => {
  const list = [];
  let x = 14;
  const all = [...TABS_BASE, ...(ctx || [])];
  for (const n of all) {
    const w = Math.round(n.length * 9.2 + 30);
    list.push({n, x, w, ctx: (ctx || []).includes(n)});
    x += w + 4;
  }
  return list;
};
export const ribbonItem = (tab, id) => {
  const r = RIBBONS[tab];
  return r && r.items.find((i) => i.id === id);
};

// ---------------------------------------------------------------- renderers
const tileBody = (it) => {
  if (it.tile === 'fmt') {
    const cols = ['#2F5496', '#C00000', '#548235', '#7030A0', '#BF8F00', '#1F3864', '#ED7D31'];
    return <div style={{padding: 6}}><div style={{fontFamily: 'Caladea', fontSize: 15, color: cols[it.i]}}>Title</div><div style={{fontSize: 9, color: cols[it.i], fontWeight: 700}}>Heading 1</div>{[0, 1, 2].map((k) => <div key={k} style={{height: 3, background: '#ccc', marginTop: 4, width: `${90 - k * 15}%`}} />)}</div>;
  }
  if (it.tile === 'tbl') {
    const hc = ['#4472C4', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47', '#264478'][it.i];
    return <div style={{padding: 6}}>{[0, 1, 2, 3, 4].map((r) => <div key={r} style={{display: 'flex', gap: 1, marginBottom: 1}}>{[0, 1, 2, 3].map((c) => <div key={c} style={{flex: 1, height: 12, background: r === 0 ? hc : r % 2 ? `${hc}33` : '#fff', border: `0.5px solid ${hc}66`}} />)}</div>)}</div>;
  }
  if (it.tile === 'pic') {
    const st = [{}, {border: '4px solid #fff', boxShadow: '0 2px 4px rgba(0,0,0,0.5)'}, {border: '3px solid #222'}, {borderRadius: '50%'}, {borderRadius: 10, boxShadow: '0 3px 6px rgba(0,0,0,0.5)'}, {border: '4px solid #fff', outline: '1px solid #bbb', transform: 'rotate(-6deg)'}][it.i];
    return <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: '#eee'}}><div style={{width: 44, height: 54, background: 'linear-gradient(#8ec5ff, #cbb89a)', boxSizing: 'border-box', ...st}} /></div>;
  }
  if (it.tile === 'shape') {
    const c = ['#4472C4', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'][it.i];
    return <div style={{margin: 12, height: 44, borderRadius: 6, background: c, color: '#fff', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SEGOE}}>Abc</div>;
  }
  return null;
};
export const RibbonItem = ({it, active, hover}) => {
  const base = {position: 'absolute', left: it.x, top: it.y, width: it.w, height: it.h, boxSizing: 'border-box', borderRadius: 4, fontFamily: SEGOE, color: '#222', background: active ? '#c5d9f5' : hover ? '#dde8f7' : 'transparent', border: active ? '1px solid #8fb2e6' : '1px solid transparent'};
  switch (it.kind) {
    case 'big': return <div style={{...base, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 6, fontSize: 13, textAlign: 'center', lineHeight: 1.15}}><Icon n={it.icon} s={38} /><div style={{marginTop: 4}}>{it.label}</div>{it.arrow && <div style={{fontSize: 9, color: '#555'}}>▾</div>}</div>;
    case 'small': return <div style={{...base, display: 'flex', alignItems: 'center', gap: 7, paddingLeft: 5, fontSize: 14, whiteSpace: 'nowrap'}}><Icon n={it.icon} s={19} />{it.label}{it.arrow && <span style={{fontSize: 9, color: '#555'}}>▾</span>}</div>;
    case 'icon': return <div style={{...base, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon n={it.icon} s={21} /></div>;
    case 'arrow': return <div style={{...base, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: '#444'}}>▾</div>;
    case 'txt': return <div style={{...base, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 21, ...it.st}}>{it.t}</div>;
    case 'swatch': return <div style={{...base, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: it.t === 'A' ? 19 : 16, fontWeight: it.t === 'A' ? 700 : 400}}><span style={{lineHeight: '18px'}}>{it.t}</span><span style={{width: 22, height: 5, background: it.bar, marginTop: 1}} /></div>;
    case 'combo': return <div style={{...base, background: '#fff', border: active ? `1.5px solid ${WBLUE}` : '1px solid #c3c3c3', borderRadius: 2, display: 'flex', alignItems: 'center', paddingLeft: 8, fontSize: 15, fontFamily: it.id === 'fontName' ? undefined : SEGOE}}><span style={{whiteSpace: 'nowrap', overflow: 'hidden'}}>{it.value}</span><span style={{marginLeft: 'auto', width: 20, textAlign: 'center', fontSize: 10, color: '#444', background: hover ? '#dde8f7' : 'transparent'}}>▼</span></div>;
    case 'style': return <div style={{...base, background: '#fff', border: active || it.i === 0 ? `1.5px solid ${active ? WBLUE : '#9ab7e0'}` : '1px solid #ddd', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
      <span style={{fontFamily: it.i === 4 ? 'Caladea' : 'Carlito', fontSize: [16, 16, 17, 15, 22, 15][it.i], color: [null, null, '#2F5496', '#2F5496', '#222', '#595959'][it.i] || '#222', whiteSpace: 'nowrap'}}>AaBbCcDd</span><span style={{fontSize: 12, color: '#444'}}>{it.label}</span></div>;
    case 'tile': return <div style={{...base, background: '#fff', border: active ? `1.5px solid ${WBLUE}` : '1px solid #ddd', overflow: 'hidden'}}>{tileBody(it)}</div>;
    case 'scroll': return <div style={{...base, border: '1px solid #ddd', display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'center', fontSize: 9, color: '#555'}}><span>▲</span><span>▼</span><span>⯆</span></div>;
    case 'check': return <div style={{...base, display: 'flex', alignItems: 'center', gap: 8, paddingLeft: 4, fontSize: 14, whiteSpace: 'nowrap'}}><span style={{width: 14, height: 14, border: '1.5px solid #666', borderRadius: 2, background: it.on ? WBLUE : '#fff', color: '#fff', fontSize: 11, lineHeight: '14px', textAlign: 'center'}}>{it.on ? '✓' : ''}</span>{it.label}</div>;
    case 'spin': return <div style={{...base, display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, whiteSpace: 'nowrap'}}><span style={{width: 78}}>{it.label}</span><span style={{width: 62, height: 24, border: '1px solid #bbb', background: '#fff', display: 'flex', alignItems: 'center', paddingLeft: 4, fontSize: 13}}>{it.value}</span></div>;
    default: return null;
  }
};

export const Ribbon = ({tab, active = {}, hover, values = {}}) => {
  const r = RIBBONS[tab] || RIBBONS.Home;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 90, width: 1920, height: 128, background: '#F3F3F3', borderBottom: '1px solid #d6d6d6'}} />
      {r.items.map((it) => <RibbonItem key={it.id} it={{...it, ...(values[it.id] !== undefined ? {value: values[it.id]} : {}), ...(values[it.id + 'Bar'] ? {bar: values[it.id + 'Bar']} : {})}} active={!!active[it.id]} hover={hover === it.id} />)}
      {r.groups.map((g) => (
        <React.Fragment key={g.label}>
          <div style={{position: 'absolute', left: g.x, top: 196, width: g.w, textAlign: 'center', fontSize: 13, color: '#555', fontFamily: SEGOE}}>{g.label}</div>
          <div style={{position: 'absolute', left: g.x + g.w + 3, top: 96, width: 1, height: 116, background: '#d3d3d3'}} />
        </React.Fragment>
      ))}
    </>
  );
};

export const QAT = {save: {x: 62, y: 9, w: 32, h: 30}, undo: {x: 98, y: 9, w: 32, h: 30}, redo: {x: 134, y: 9, w: 32, h: 30}, qatArrow: {x: 170, y: 9, w: 20, h: 30}};
export const WINBTN = {min: {x: 1746, y: 0, w: 58, h: 46}, max: {x: 1804, y: 0, w: 58, h: 46}, close: {x: 1862, y: 0, w: 58, h: 46}};

export const TitleBar = ({title, tab, ctxTabs, hover, saving}) => {
  const tabs = tabsFor(ctxTabs);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 90, background: WBLUE}} />
      <div style={{position: 'absolute', left: 16, top: 11, width: 28, height: 28, background: '#fff', color: WBLUE, borderRadius: 4, fontWeight: 900, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: UI}}>W</div>
      {['save', 'undo', 'redo'].map((k) => <div key={k} style={{position: 'absolute', left: QAT[k].x, top: QAT[k].y, width: QAT[k].w, height: QAT[k].h, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4, background: hover === k ? 'rgba(255,255,255,0.22)' : 'transparent'}}><Icon n={k} s={19} /></div>)}
      <div style={{position: 'absolute', left: QAT.qatArrow.x, top: QAT.qatArrow.y, width: 20, height: 30, color: '#fff', fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 4, background: hover === 'qatArrow' ? 'rgba(255,255,255,0.22)' : 'transparent'}}>▾</div>
      <div style={{position: 'absolute', top: 13, width: '100%', textAlign: 'center', color: '#fff', fontSize: 16, fontFamily: SEGOE}}>{title}{saving ? ' - Saving...' : ''}</div>
      <div style={{position: 'absolute', left: 1240, top: 10, width: 300, height: 28, borderRadius: 4, background: 'rgba(255,255,255,0.18)', color: '#e8eefc', fontSize: 14, fontFamily: SEGOE, display: 'flex', alignItems: 'center', paddingLeft: 12, gap: 8}}><Icon n="find" s={15} />Search</div>
      <div style={{position: 'absolute', left: 1600, top: 12, width: 26, height: 26, borderRadius: '50%', background: '#f2c14e', color: NAVY, fontSize: 12, fontWeight: 800, fontFamily: UI, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>LV</div>
      {Object.entries(WINBTN).map(([k, r]) => <div key={k} style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: k === 'close' ? 18 : 16, fontFamily: SEGOE, background: hover === k ? (k === 'close' ? '#e81123' : 'rgba(255,255,255,0.2)') : 'transparent'}}>{k === 'min' ? '—' : k === 'max' ? '❐' : '✕'}</div>)}
      {tabs.map((t) => (
        <div key={t.n} style={{position: 'absolute', left: t.x, top: 52, width: t.w, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontFamily: SEGOE, color: t.n === tab ? (t.ctx ? '#7a3e00' : WBLUE) : '#fff', background: t.n === tab ? '#F3F3F3' : hover === 'tab:' + t.n ? 'rgba(255,255,255,0.18)' : 'transparent', borderRadius: '4px 4px 0 0', fontWeight: t.n === tab ? 700 : 400, borderTop: t.ctx ? '3px solid #f2c14e' : 'none', boxSizing: 'border-box'}}>{t.n}</div>
      ))}
      <div style={{position: 'absolute', right: 140, top: 58, color: '#fff', fontSize: 14, fontFamily: SEGOE, display: 'flex', gap: 22}}><span>💬 Comments</span><span style={{background: '#fff', color: WBLUE, padding: '2px 12px', borderRadius: 4, fontWeight: 700}}>Share</span></div>
    </>
  );
};
export const tabRect = (name, ctx) => { const t = tabsFor(ctx).find((x) => x.n === name); return t ? {x: t.x, y: 52, w: t.w, h: 38} : null; };

export const StatusBar = ({words, pages = 1, page = 1, zoom = 130, spellErr}) => (
  <div style={{position: 'absolute', left: 0, top: 1004, width: 1920, height: 28, background: '#F3F3F3', borderTop: '1px solid #d6d6d6', fontSize: 13, color: '#444', display: 'flex', alignItems: 'center', fontFamily: SEGOE}}>
    <span style={{marginLeft: 18, width: 120}}>Page {page} of {pages}</span>
    <span style={{width: 110}}>{words} words</span>
    <span style={{width: 34, color: spellErr ? '#c00' : '#444'}}>{spellErr ? '✎✗' : '✎✓'}</span>
    <span style={{width: 150}}>English (India)</span>
    <span style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, marginRight: 24}}>
      <span>Focus</span><span>▤</span><span>−</span><span style={{width: 140, height: 3, background: '#aaa', position: 'relative'}}><span style={{position: 'absolute', left: 70 + (zoom - 100) * 0.5, top: -5, width: 4, height: 13, background: '#555'}} /></span><span>+</span><span>{zoom}%</span>
    </span>
  </div>
);
export const STATUS = {words: {x: 136, y: 1004, w: 100, h: 28}, zoom: {x: 1640, y: 1004, w: 260, h: 28}, page: {x: 14, y: 1004, w: 110, h: 28}};

export const Taskbar = ({wordOpen, pdfOpen}) => (
  <div style={{position: 'absolute', left: 0, top: 1032, width: 1920, height: 48, background: 'rgba(232,238,248,0.97)', borderTop: '1px solid #c8d0de', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14}}>
    <div style={{width: 36, height: 36, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, padding: 7, boxSizing: 'border-box'}}>{[0, 1, 2, 3].map((i) => <div key={i} style={{background: '#1f6fe0', borderRadius: 1}} />)}</div>
    <div style={{width: 200, height: 32, borderRadius: 16, background: '#fff', border: '1px solid #ccd', fontFamily: SEGOE, fontSize: 14, color: '#666', display: 'flex', alignItems: 'center', paddingLeft: 14}}>Search</div>
    <div style={{width: 30, height: 24, background: '#f2c14e', borderRadius: 3}} />
    <div style={{position: 'relative', width: 28, height: 28, background: WBLUE, borderRadius: 5, color: '#fff', fontFamily: UI, fontWeight: 800, fontSize: 17, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>W{wordOpen && <div style={{position: 'absolute', bottom: -7, width: 16, height: 3, borderRadius: 2, background: '#1f6fe0'}} />}</div>
    {pdfOpen && <div style={{position: 'relative', width: 28, height: 28, background: '#d13438', borderRadius: 5, color: '#fff', fontFamily: UI, fontWeight: 800, fontSize: 11, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>PDF<div style={{position: 'absolute', bottom: -7, width: 16, height: 3, borderRadius: 2, background: '#1f6fe0'}} /></div>}
    <div style={{position: 'absolute', right: 20, fontFamily: SEGOE, fontSize: 13, color: '#222', textAlign: 'right', lineHeight: 1.3}}>10:30 AM<br />11-12-2026</div>
  </div>
);
export const START_BTN = {x: 782, y: 1036, w: 40, h: 40};

export const Wallpaper = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 120%, #4f8cff 0%, #1d3f9e 35%, #0b1d52 70%, #07122e 100%)'}}>
    <div style={{position: 'absolute', left: 560, top: 220, width: 800, height: 560, borderRadius: '50%', background: 'radial-gradient(circle, rgba(120,170,255,0.45), transparent 65%)'}} />
  </AbsoluteFill>
);
export const DESKTOP_ICONS = [
  {id: 'recycle', label: 'Recycle Bin', x: 24, y: 20},
  {id: 'thispc', label: 'This PC', x: 24, y: 130},
  {id: 'wordShortcut', label: 'Word', x: 24, y: 240},
];
export const DesktopIcons = ({sel}) => DESKTOP_ICONS.map((d) => (
  <div key={d.id} style={{position: 'absolute', left: d.x, top: d.y, width: 90, height: 96, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, fontFamily: SEGOE, fontSize: 14, color: '#fff', textShadow: '0 1px 3px rgba(0,0,0,0.8)', background: sel === d.id ? 'rgba(255,255,255,0.25)' : 'transparent', border: sel === d.id ? '1px solid rgba(255,255,255,0.5)' : '1px solid transparent', borderRadius: 4, paddingTop: 8, boxSizing: 'border-box'}}>
    {d.id === 'wordShortcut' ? <div style={{width: 48, height: 48, background: WBLUE, borderRadius: 8, color: '#fff', fontFamily: UI, fontWeight: 800, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 6px rgba(0,0,0,0.4)'}}>W</div> : d.id === 'thispc' ? <Icon n="pc" s={48} /> : <div style={{width: 40, height: 48, border: '2px solid #dfe8f5', borderRadius: '2px 2px 8px 8px', background: 'rgba(255,255,255,0.15)'}} />}
    {d.label}
  </div>
));
