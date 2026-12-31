import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Icon, SEGOE, UI, WBLUE, RIBBONS, fontCss} from './ui';
import {PhotoArt} from './doc';

const box = (x, y, w, h) => ({x, y, w, h});
const RB = (tab, id) => RIBBONS[tab].items.find((i) => i.id === id);

// =============================================================== DROPDOWN DEFINITIONS
// each returns {x,y,w,h, items:[{id,x,y,w,h,label,...}], kind}
const vlist = (x, y, w, rows, opt = {}) => {
  let yy = y + (opt.padTop ?? 6);
  const items = rows.map((r) => {
    const h = r.h || opt.h || 32;
    const it = {...r, x, y: yy, w, h};
    yy += h;
    return it;
  });
  return {x, y, w, h: yy - y + 6, items};
};
export const FONTS = ['Arial', 'Arial Black', 'Bitstream Charter', 'Calibri', 'Cambria', 'Century Gothic', 'Courier New', 'Georgia', 'Times New Roman', 'Verdana'];
const SIZES = ['8', '9', '10', '11', '12', '14', '16', '18', '20', '22', '24', '26', '28', '36', '48', '72'];
export const STD_COLORS = [['darkRed', '#C00000'], ['red', '#FF0000'], ['orange', '#FFC000'], ['yellow', '#FFFF00'], ['lightGreen', '#92D050'], ['green', '#00B050'], ['lightBlue', '#00B0F0'], ['blue', '#0070C0'], ['darkBlue', '#002060'], ['purple', '#7030A0']];
const THEME_COLS = ['#FFFFFF', '#000000', '#E7E6E6', '#44546A', '#4472C4', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'];
export const HL_COLORS = [['yellow', '#FFFF00'], ['brightGreen', '#00FF00'], ['turquoise', '#00FFFF'], ['pink', '#FF00FF'], ['blueHL', '#0000FF'], ['redHL', '#FF0000'], ['darkBlueHL', '#000080'], ['teal', '#008080'], ['greenHL', '#008000'], ['violet', '#800080'], ['darkRedHL', '#800000'], ['darkYellow', '#808000'], ['gray50', '#808080'], ['gray25', '#C0C0C0'], ['blackHL', '#000000']];

const BORDER_ITEMS = [['bottom', 'Bottom Border'], ['top', 'Top Border'], ['left', 'Left Border'], ['right', 'Right Border'], ['-'], ['none', 'No Border'], ['all', 'All Borders'], ['outside', 'Outside Borders'], ['inside', 'Inside Borders'], ['-'], ['hline', 'Horizontal Line'], ['grid', 'View Gridlines'], ['shading', 'Borders and Shading...']];
const BULLETS = [['none', 'None'], ['dot', '●'], ['circle', '○'], ['square', '■'], ['diamond', '❖'], ['arrow', '➢'], ['check', '✓']];
const WRAPS = ['In Line with Text', 'Square', 'Tight', 'Through', 'Top and Bottom', 'Behind Text', 'In Front of Text'];
const BorderIcon = ({k}) => {
  const e = {bottom: 'M3 21h18', top: 'M3 3h18', left: 'M3 3v18', right: 'M21 3v18', all: 'M3 3h18v18H3zM12 3v18M3 12h18', outside: 'M3 3h18v18H3z', inside: 'M12 3v18M3 12h18', hline: 'M2 12h20', none: ''}[k];
  if (k === 'grid' || k === 'shading') return <Icon n={k === 'grid' ? 'table' : 'borders'} s={20} />;
  return <svg width="20" height="20" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" fill="none" stroke="#999" strokeDasharray="2 2" /><path d={e} stroke="#222" strokeWidth={k === 'hline' ? 2.4 : 2.2} fill="none" /></svg>;
};
const WrapIcon = ({n}) => {
  const i = WRAPS.indexOf(n);
  const lines = i === 0 ? [[3, 7, 21], [3, 18, 21]] : i === 4 ? [[3, 4, 21], [3, 20, 21]] : i === 5 || i === 6 ? [[3, 6, 21], [3, 10, 21], [3, 14, 21], [3, 18, 21]] : [[3, 5, 21], [3, 9, 6], [18, 9, 21], [3, 13, 6], [18, 13, 21], [3, 18, 21]];
  return <svg width="26" height="24" viewBox="0 0 24 24">{i === 5 && <rect x="8" y="7" width="8" height="9" fill="#9cc3f0" />}{lines.map(([a, y, b], k) => <path key={k} d={`M${a} ${y}H${b}`} stroke="#555" strokeWidth="1.4" />)}{i !== 5 && <rect x={i === 0 ? 9 : 8} y={i === 0 ? 9 : 7} width="8" height="8" fill="#9cc3f0" stroke="#2b6cc4" />}</svg>;
};
export const DD = {
  font: () => vlist(266, 134, 330, [{id: 'hdrTheme', label: 'Theme Fonts', hdr: true, h: 28}, {id: 'font:Calibri Light', label: 'Calibri Light', note: '(Headings)', f: 'Calibri'}, {id: 'font:Calibri (Body)', label: 'Calibri', note: '(Body)', f: 'Calibri'}, {id: 'hdrAll', label: 'All Fonts', hdr: true, h: 28}, ...FONTS.map((f) => ({id: 'font:' + f, label: f, f, h: 38}))]),
  size: () => vlist(456, 134, 74, SIZES.map((s) => ({id: 'size:' + s, label: s, h: 28}))),
  fontColor: () => {
    const x = 562, y = 178, w = 280;
    const items = [{id: 'colAuto', label: 'Automatic', x, y: y + 6, w, h: 30}];
    THEME_COLS.forEach((c, i) => { for (let r = 0; r < 6; r++) items.push({id: `th${i}_${r}`, sw: c, shade: r, x: x + 14 + i * 25, y: y + 64 + r * (r ? 21 : 26) + (r ? 4 : 0), w: 20, h: 20}); });
    STD_COLORS.forEach(([n, c], i) => items.push({id: 'color:' + n, sw: c, x: x + 14 + i * 25, y: y + 232, w: 20, h: 20}));
    items.push({id: 'moreColors', label: 'More Colors...', x, y: y + 262, w, h: 30});
    return {x, y, w, h: 300, items, kind: 'palette'};
  },
  highlight: () => {
    const x = 510, y = 178, w = 200;
    const items = HL_COLORS.map(([n, c], i) => ({id: 'hl:' + n, sw: c, x: x + 14 + (i % 5) * 36, y: y + 12 + Math.floor(i / 5) * 32, w: 28, h: 26}));
    items.push({id: 'hl:none', label: 'No Color', x, y: y + 112, w, h: 30});
    items.push({id: 'hl:stop', label: 'Stop Highlighting', x, y: y + 142, w, h: 30});
    return {x, y, w, h: 180, items, kind: 'palette'};
  },
  lineSpacing: () => vlist(830, 178, 320, [...['1.0', '1.15', '1.5', '2.0', '2.5', '3.0'].map((v) => ({id: 'ls:' + v, label: v, check: true})), {sep: true, h: 10}, {id: 'lsOptions', label: 'Line Spacing Options...'}, {sep: true, h: 10}, {id: 'addBefore', label: 'Add Space Before Paragraph', icon: 'paraSpacing'}, {id: 'removeAfter', label: 'Remove Space After Paragraph', icon: 'paraSpacing'}]),
  qat: () => vlist(170, 40, 300, [{id: 'qatHdr', label: 'Customize Quick Access Toolbar', hdr: true, h: 30}, ...['New', 'Open', 'Save', 'Email', 'Quick Print', 'Print Preview and Print', 'Editor', 'Read Aloud', 'Undo', 'Redo', 'Draw Table'].map((n) => ({id: 'qat:' + n, label: n, check: ['Save', 'Undo', 'Redo'].includes(n), h: 30})), {sep: true, h: 8}, {id: 'qatMore', label: 'More Commands...', h: 30}]),
  table: () => {
    const b = RB('Insert', 'table');
    const x = b.x, y = 192, w = 292;
    const items = [];
    for (let r = 0; r < 8; r++) for (let c = 0; c < 10; c++) items.push({id: `grid:${c + 1}x${r + 1}`, c: c + 1, r: r + 1, x: x + 12 + c * 27, y: y + 40 + r * 27, w: 24, h: 24});
    ['Insert Table...', 'Draw Table', 'Convert Text to Table...', 'Excel Spreadsheet', 'Quick Tables'].forEach((n, i) => items.push({id: 'tbl:' + i, label: n, x, y: y + 270 + i * 32, w, h: 32, icon: i === 0 ? 'table' : null}));
    return {x, y, w, h: 434, items, kind: 'grid'};
  },
  pictures: () => { const b = RB('Insert', 'pictures'); return vlist(b.x, 192, 250, [{id: 'pic:device', label: 'This Device...', icon: 'pc', h: 40}, {id: 'pic:stock', label: 'Stock Images...', icon: 'pictures', h: 40}, {id: 'pic:online', label: 'Online Pictures...', icon: 'cloud', h: 40}]); },
  shapes: () => {
    const b = RB('Insert', 'shapes');
    const x = b.x, y = 192, w = 420;
    const secs = [['Lines', 8], ['Rectangles', 6], ['Basic Shapes', 14], ['Block Arrows', 10], ['Stars and Banners', 10]];
    const items = [];
    let yy = y + 8;
    secs.forEach(([name, n], si) => {
      items.push({id: 'sh:hdr' + si, label: name, hdr: true, x, y: yy, w, h: 28});
      yy += 30;
      for (let i = 0; i < n; i++) items.push({id: si === 4 && i === 1 ? 'shape:star5' : `shape:${si}_${i}`, sec: si, i, x: x + 12 + (i % 12) * 33, y: yy + Math.floor(i / 12) * 33, w: 30, h: 30});
      yy += Math.ceil(n / 12) * 33 + 6;
    });
    return {x, y, w, h: yy - y + 8, items, kind: 'shapes'};
  },
  margins: () => { const b = RB('Layout', 'margins'); const rows = [['Normal', 'Top: 2.54 cm  Bottom: 2.54 cm', 'Left: 2.54 cm  Right: 2.54 cm'], ['Narrow', 'Top: 1.27 cm  Bottom: 1.27 cm', 'Left: 1.27 cm  Right: 1.27 cm'], ['Moderate', 'Top: 2.54 cm  Bottom: 2.54 cm', 'Left: 1.91 cm  Right: 1.91 cm'], ['Wide', 'Top: 2.54 cm  Bottom: 2.54 cm', 'Left: 5.08 cm  Right: 5.08 cm'], ['Mirrored', 'Top: 2.54 cm  Bottom: 2.54 cm', 'Inside: 3.18 cm  Outside: 2.54 cm']]; return vlist(b.x, 192, 360, [...rows.map(([n, a, c]) => ({id: 'mg:' + n, label: n, sub: [a, c], h: 72, icon: 'margins'})), {id: 'mg:custom', label: 'Custom Margins...', h: 36}]); },
  orientation: () => { const b = RB('Layout', 'orientation'); return vlist(b.x, 192, 220, [{id: 'or:Portrait', label: 'Portrait', h: 70, page: 'p'}, {id: 'or:Landscape', label: 'Landscape', h: 70, page: 'l'}]); },
  sizeL: () => { const b = RB('Layout', 'size'); const rows = [['Letter', '21.59 cm x 27.94 cm'], ['Legal', '21.59 cm x 35.56 cm'], ['A3', '29.7 cm x 42 cm'], ['A4', '21 cm x 29.7 cm'], ['A5', '14.8 cm x 21 cm'], ['B5', '17.6 cm x 25 cm'], ['Executive', '18.41 cm x 26.67 cm']]; return vlist(b.x, 192, 300, [...rows.map(([n, d]) => ({id: 'sz:' + n, label: n, sub: [d], h: 56, icon: 'size'})), {id: 'sz:more', label: 'More Paper Sizes...', h: 34}]); },
  watermark: () => {
    const b = RB('Design', 'watermark');
    const x = b.x - 200, y = 192, w = 430;
    const items = [{id: 'wm:hdr1', label: 'Confidential', hdr: true, x, y: y + 6, w, h: 28}];
    ['CONFIDENTIAL', 'DO NOT COPY'].forEach((n, i) => items.push({id: 'wm:' + n, tile: n, x: x + 14 + i * 136, y: y + 38, w: 126, h: 160}));
    items.push({id: 'wm:hdr2', label: 'Disclaimers', hdr: true, x, y: y + 204, w, h: 28});
    ['DRAFT', 'SAMPLE', 'URGENT'].forEach((n, i) => items.push({id: 'wm:' + n, tile: n, x: x + 14 + i * 136, y: y + 236, w: 126, h: 160}));
    items.push({id: 'wm:custom', label: 'Custom Watermark...', x, y: y + 404, w, h: 32});
    items.push({id: 'wm:remove', label: 'Remove Watermark', x, y: y + 436, w, h: 32});
    return {x, y, w, h: 476, items, kind: 'tiles'};
  },
  header: (tab = 'Insert', id = 'header') => {
    const b = RB(tab, id);
    const x = b.x, y = 192, w = 380;
    const items = [{id: 'hd:hdr', label: 'Built-in', hdr: true, x, y: y + 6, w, h: 28}];
    ['Blank', 'Blank (Three Columns)', 'Austin', 'Banded'].forEach((n, i) => items.push({id: 'hd:' + n, tile: n, label: n, x: x + 10, y: y + 36 + i * 96, w: w - 20, h: 90}));
    items.push({id: 'hd:edit', label: 'Edit Header', x, y: y + 424, w, h: 32});
    items.push({id: 'hd:remove', label: 'Remove Header', x, y: y + 456, w, h: 32});
    return {x, y, w, h: 496, items, kind: 'hdrtiles'};
  },
  pageNumber: () => { const b = RB('Insert', 'pageNumber'); return vlist(b.x, 192, 290, ['Top of Page', 'Bottom of Page', 'Page Margins', 'Current Position'].map((n) => ({id: 'pn:' + n, label: n, sub0: '▸', icon: 'pageNumber', h: 36})).concat([{id: 'pn:format', label: 'Format Page Numbers...', h: 36}, {id: 'pn:remove', label: 'Remove Page Numbers', h: 36}])); },
  pnBottom: () => {
    const b = RB('Insert', 'pageNumber');
    const x = b.x + 290, y = 192 + 42, w = 340;
    const items = [{id: 'pnb:hdr', label: 'Simple', hdr: true, x, y: y + 6, w, h: 28}];
    ['Plain Number 1', 'Plain Number 2', 'Plain Number 3'].forEach((n, i) => items.push({id: 'pnb:' + (i + 1), label: n, pos: i, x: x + 10, y: y + 36 + i * 104, w: w - 20, h: 98}));
    return {x, y, w, h: 360, items, kind: 'pntiles'};
  },
  themes: () => { const b = RB('Design', 'themes'); const x = b.x, y = 192, w = 460; const items = []; ['Office', 'Facet', 'Integral', 'Ion', 'Organic', 'Retrospect', 'Slice', 'Wisp'].forEach((n, i) => items.push({id: 'th:' + n, theme: n, i, x: x + 12 + (i % 4) * 110, y: y + 36 + Math.floor(i / 4) * 116, w: 102, h: 108})); items.unshift({id: 'th:hdr', label: 'Office', hdr: true, x, y: y + 4, w, h: 28}); return {x, y, w, h: 284, items, kind: 'themes'}; },
  colorsD: () => { const b = RB('Design', 'colors'); const sets = ['Office', 'Office 2007 - 2010', 'Grayscale', 'Blue Warm', 'Blue', 'Blue II', 'Blue Green', 'Green', 'Yellow', 'Orange', 'Red', 'Violet']; return vlist(b.x, 192, 300, sets.map((n, i) => ({id: 'cs:' + n, label: n, set: i, h: 34}))); },
  spellCtx: (x, y, sugs = ['documents', 'document\'s']) => vlist(x, y, 260, [...sugs.map((w) => ({id: 'sug:' + w, label: w, bold: true, h: 34})), {sep: true, h: 8}, {id: 'ctx:ignore', label: 'Ignore All', h: 32}, {id: 'ctx:add', label: 'Add to Dictionary', h: 32}, {sep: true, h: 8}, {id: 'ctx:cut', label: 'Cut', icon: 'cut', h: 32}, {id: 'ctx:copy', label: 'Copy', icon: 'copy', h: 32}, {id: 'ctx:paste', label: 'Paste Options:', icon: 'paste', h: 32}, {id: 'ctx:font', label: 'Font...', h: 32}, {id: 'ctx:para', label: 'Paragraph...', h: 32}]),
  shapeFill: () => { const b = RIBBONS['Shape Format'].items.find((i) => i.id === 'shapeFill'); const d = DD.fontColor(); const dx = b.x - d.x, dy = 192 - d.y; return {...d, x: d.x + dx, y: d.y + dy, items: d.items.map((it) => ({...it, x: it.x + dx, y: it.y + dy}))}; },
  pageNumberHF: () => { const b = RIBBONS['Header & Footer'].items.find((i) => i.id === 'hfPageNumber'); const d = DD.pageNumber(); const dx = b.x - d.x; return {...d, x: d.x + dx, items: d.items.map((it) => ({...it, x: it.x + dx}))}; },
  pnBottomHF: () => { const b = RIBBONS['Header & Footer'].items.find((i) => i.id === 'hfPageNumber'); const d = DD.pnBottom(); const dx = b.x + 290 - d.x; return {...d, x: d.x + dx, items: d.items.map((it) => ({...it, x: it.x + dx}))}; },
  borders: (bx = RB('Home', 'borders').x, by = 178) => vlist(bx, by, 300, BORDER_ITEMS.map(([k, l]) => (k === '-' ? {sep: true, h: 9} : {id: 'bd:' + k, label: l, bicon: k, h: 30}))),
  tblBorders: () => { const b = RIBBONS['Table Design'].items.find((i) => i.id === 'tblBorders'); return DD.borders(b.x, 192); },
  bullets: () => {
    const b = RB('Home', 'bulletsArrow'); const x = b.x - 20, y = 134, w = 330;
    const items = [{id: 'blHdr', label: 'Bullet Library', hdr: true, x, y: y + 6, w, h: 28}];
    BULLETS.forEach(([k, ch], i) => items.push({id: 'bl:' + k, bl: ch, x: x + 12 + (i % 4) * 78, y: y + 42 + Math.floor(i / 4) * 78, w: 70, h: 70}));
    items.push({sep: true, x, y: y + 200, w, h: 8}, {id: 'blChange', label: 'Change List Level', x, y: y + 210, w, h: 32}, {id: 'blDefine', label: 'Define New Bullet...', x, y: y + 242, w, h: 32});
    return {x, y, w, h: 282, items};
  },
  wrap: () => { const b = RIBBONS['Picture Format'].items.find((i) => i.id === 'wrapText'); return vlist(b.x, 192, 280, [...WRAPS.map((n) => ({id: 'wr:' + n, label: n, wicon: n, h: 36})), {sep: true, h: 9}, {id: 'wr:edit', label: 'Edit Wrap Points', h: 32}, {id: 'wr:move', label: 'Move with Text', h: 32, check: true}, {id: 'wr:more', label: 'More Layout Options...', h: 32}]); },
  picBorder: () => { const b = RIBBONS['Picture Format'].items.find((i) => i.id === 'picBorder'); const d = DD.fontColor(); const dx = b.x - d.x, dy = 130 - d.y; return {...d, x: d.x + dx, y: d.y + dy, items: d.items.map((it) => ({...it, x: it.x + dx, y: it.y + dy}))}; },
  saveType: () => vlist(760, 708, 420, ['Word Document (*.docx)', 'Word Macro-Enabled Document (*.docm)', 'Word 97-2003 Document (*.doc)', 'Word Template (*.dotx)', 'PDF (*.pdf)', 'XPS Document (*.xps)', 'Web Page (*.htm;*.html)', 'Rich Text Format (*.rtf)', 'Plain Text (*.txt)', 'OpenDocument Text (*.odt)'].map((n, i) => ({id: 'ft:' + i, label: n, h: 28})), {padTop: 2}),
};

// ---- renderers
const MenuBox = ({d, children, shadow = true}) => <div style={{position: 'absolute', left: d.x, top: d.y, width: d.w, height: d.h, background: '#fff', border: '1px solid #c6c6c6', boxShadow: shadow ? '0 6px 18px rgba(0,0,0,0.22)' : 'none', fontFamily: SEGOE, boxSizing: 'border-box'}}>{children}</div>;
const rel = (d, it) => ({position: 'absolute', left: it.x - d.x, top: it.y - d.y, width: it.w, height: it.h, boxSizing: 'border-box'});

const PageThumb = ({land, w = 34}) => <div style={{width: land ? w * 1.3 : w, height: land ? w : w * 1.3, border: '1px solid #888', background: '#fff', boxSizing: 'border-box', padding: 4}}>{[0, 1, 2, 3].map((i) => <div key={i} style={{height: 2, background: '#bbb', marginBottom: 3}} />)}</div>;

export const Dropdown = ({name, hover, checked = {}, arg}) => {
  const d = DD[name](...(arg || []));
  const hv = (it) => hover === it.id;
  return (
    <MenuBox d={d}>
      {(name === 'fontColor' || name === 'shapeFill' || name === 'picBorder') && <div style={{position: 'absolute', left: 14, top: 40, fontSize: 13, color: '#555'}}>Theme Colors</div>}
      {(name === 'fontColor' || name === 'shapeFill' || name === 'picBorder') && <div style={{position: 'absolute', left: 14, top: 210, fontSize: 13, color: '#555'}}>Standard Colors</div>}
      {name === 'table' && <div style={{position: 'absolute', left: 12, top: 10, fontSize: 14, fontWeight: 600, color: '#333'}}>{d.items.some((i) => checked[i.id]) ? `${Object.keys(checked).filter((k) => k.startsWith('gridsize'))[0]?.slice(9) || ''} Table` : 'Insert Table'}</div>}
      {d.items.map((it) => {
        const st = rel(d, it);
        if (it.sep) return <div key={Math.random()} style={{...st, display: 'flex', alignItems: 'center'}}><div style={{width: '100%', height: 1, background: '#ddd'}} /></div>;
        if (it.hdr) return <div key={it.id} style={{...st, background: '#f0f0f0', fontSize: 13, fontWeight: 700, color: '#444', display: 'flex', alignItems: 'center', paddingLeft: 12}}>{it.label}</div>;
        if (it.sw) return <div key={it.id} style={{...st, background: it.shade ? shadeColor(it.sw, it.shade) : it.sw, border: hv(it) ? '2px solid #f29b00' : '1px solid #bbb', boxShadow: hv(it) ? '0 0 0 1px #fff inset' : 'none'}} />;
        if (it.c) return <div key={it.id} style={{...st, border: checked[it.id] ? '1.5px solid #f29b00' : '1px solid #999', background: checked[it.id] ? '#fde3b5' : '#fff'}} />;
        if (it.tile && name === 'watermark') return <div key={it.id} style={{...st, border: hv(it) ? '2px solid #f29b00' : '1px solid #ccc', background: hv(it) ? '#fff4e0' : '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}><div style={{width: 80, height: 104, border: '1px solid #bbb', background: '#fff', position: 'relative', overflow: 'hidden'}}><div style={{position: 'absolute', left: -10, top: 44, width: 100, textAlign: 'center', transform: 'rotate(-45deg)', fontSize: 11, color: '#999', fontFamily: 'Carlito'}}>{it.tile}</div></div><div style={{fontSize: 11, color: '#333'}}>{it.tile} 1</div></div>;
        if (it.tile && name === 'header') return <div key={it.id} style={{...st, border: hv(it) ? '2px solid #f29b00' : '1px solid #ccc', background: hv(it) ? '#fff4e0' : '#fff', padding: 8}}><div style={{fontSize: 13, fontWeight: 600, color: '#333', marginBottom: 6}}>{it.label}</div><div style={{border: '1px dashed #aaa', height: 34, display: 'flex', alignItems: 'center', paddingLeft: 10, fontSize: 12, color: '#999', justifyContent: it.label.includes('Three') ? 'space-between' : 'flex-start', paddingRight: 10}}>{it.label.includes('Three') ? <><span>[Type here]</span><span>[Type here]</span><span>[Type here]</span></> : it.label === 'Blank' ? '[Type here]' : <span style={{color: '#2F5496', fontWeight: 700}}>DOCUMENT TITLE</span>}</div></div>;
        if ((name === 'pnBottom' || name === 'pnBottomHF') && it.label) return <div key={it.id} style={{...st, border: hv(it) ? '2px solid #f29b00' : '1px solid #ccc', background: hv(it) ? '#fff4e0' : '#fff', padding: 8}}><div style={{fontSize: 13, fontWeight: 600, color: '#333'}}>{it.label}</div><div style={{marginTop: 8, height: 44, border: '1px solid #ddd', position: 'relative'}}><span style={{position: 'absolute', bottom: 6, left: ['8%', '48%', '88%'][it.pos], fontSize: 14, fontFamily: 'Carlito'}}>1</span></div></div>;
        if (name === 'themes' && it.theme) return <div key={it.id} style={{...st, border: hv(it) ? '2px solid #f29b00' : '1px solid #ccc', background: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 8, gap: 6}}><div style={{fontFamily: ['Carlito', 'Inter', 'Caladea', 'Liberation Sans'][it.i % 4], fontSize: 26, color: '#333'}}>Aa</div><div style={{display: 'flex', gap: 2}}>{['#4472C4', '#ED7D31', '#A5A5A5', '#FFC000', '#5B9BD5', '#70AD47'].map((c, k) => <div key={k} style={{width: 12, height: 10, background: c, filter: `hue-rotate(${it.i * 40}deg)`}} />)}</div><div style={{fontSize: 12}}>{it.theme}</div></div>;
        if (it.bl) return <div key={it.id} style={{...st, display: 'flex', alignItems: 'center', justifyContent: 'center', border: hv(it) ? '2px solid #f29b00' : checked[it.id] ? '1.5px solid #8fb2e6' : '1px solid #ccc', background: hv(it) ? '#fde3b5' : '#fff', fontFamily: it.bl === 'None' ? SEGOE : '"DejaVu Sans"', fontSize: it.bl === 'None' ? 15 : it.bl === '●' ? 16 : 26, color: '#222'}}>{it.bl}</div>;
        if (it.bicon || it.wicon) return <div key={it.id} style={{...st, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 12, fontSize: 15, color: '#222', background: hv(it) ? '#dde8f7' : checked[it.id] ? '#eef3fb' : 'transparent'}}>{it.bicon ? <BorderIcon k={it.bicon} /> : <WrapIcon n={it.wicon} />}{it.label}</div>;
        if (name === 'shapes') return <div key={it.id} style={{...st, display: 'flex', alignItems: 'center', justifyContent: 'center', background: hv(it) ? '#fde3b5' : 'transparent', border: hv(it) ? '1px solid #f29b00' : '1px solid transparent'}}><ShapeIcon sec={it.sec} i={it.i} /></div>;
        return (
          <div key={it.id} style={{...st, display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 12, fontSize: 15, color: '#222', background: hv(it) ? '#dde8f7' : checked[it.id] ? '#eef3fb' : 'transparent'}}>
            {it.check !== undefined && <span style={{width: 16, color: WBLUE, fontWeight: 700}}>{checked[it.id] ? '✓' : ''}</span>}
            {it.icon && !it.sub && <Icon n={it.icon} s={20} />}
            {it.page && <PageThumb land={it.page === 'l'} />}
            {it.sub ? (
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}><div style={{background: checked[it.id] ? '#fde3b5' : 'transparent', padding: 4}}><Icon n={it.icon} s={36} /></div><div><div style={{fontWeight: 700, fontSize: 15}}>{it.label}</div>{it.sub.map((s) => <div key={s} style={{fontSize: 13, color: '#555'}}>{s}</div>)}</div></div>
            ) : (
              <span style={it.f ? {fontFamily: `"${fontCss(it.f).family}"`, fontWeight: fontCss(it.f).weight, fontSize: 18} : {fontWeight: it.bold ? 700 : 400}}>{it.label}{it.note && <span style={{fontFamily: SEGOE, fontSize: 13, color: '#666', marginLeft: 8}}>{it.note}</span>}</span>
            )}
            {it.sub0 && <span style={{marginLeft: 'auto', marginRight: 12, fontSize: 12}}>{it.sub0}</span>}
          </div>
        );
      })}
    </MenuBox>
  );
};
const shadeColor = (hex, r) => {
  const n = parseInt(hex.slice(1), 16);
  let c = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const f = [0, 0.8, 0.6, 0.4, -0.25, -0.5][r];
  c = c.map((v) => Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)));
  return `rgb(${c.join(',')})`;
};
const ShapeIcon = ({sec, i}) => {
  const s = '#444';
  if (sec === 0) return <svg width="22" height="22"><path d={['M3 19L19 3', 'M3 19L19 3M14 3h5v5', 'M3 11h16', 'M3 19c4-12 12 0 16-16', 'M3 19h8V3h8', 'M3 19l6-14 4 10 6-12', 'M3 15c3-8 13-8 16 0', 'M3 11h16M15 7l4 4-4 4'][i % 8]} stroke={s} fill="none" strokeWidth="1.5" /></svg>;
  if (sec === 1) return <svg width="22" height="22"><rect x="3" y="5" width="16" height="12" rx={[0, 4, 0, 2, 6, 0][i]} stroke={s} fill="#fff" strokeWidth="1.5" /></svg>;
  if (sec === 4 && i === 1) return <svg width="24" height="24" viewBox="0 0 100 100"><polygon points="50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38" stroke={s} fill="#fff" strokeWidth="5" /></svg>;
  if (sec === 4) return <svg width="22" height="22" viewBox="0 0 100 100"><polygon points={i % 2 ? '50,5 60,40 95,50 60,60 50,95 40,60 5,50 40,40' : '10,30 90,30 80,50 90,70 10,70 20,50'} stroke={s} fill="#fff" strokeWidth="5" /></svg>;
  if (sec === 3) return <svg width="22" height="22"><path d={i % 2 ? 'M3 8h10V4l7 7-7 7v-4H3z' : 'M8 19V9H4l7-7 7 7h-4v10z'} stroke={s} fill="#fff" strokeWidth="1.4" /></svg>;
  const shapes = [<circle cx="11" cy="11" r="8" />, <polygon points="11,3 19,19 3,19" />, <polygon points="3,19 8,3 19,3 14,19" />, <polygon points="11,2 20,11 11,20 2,11" />, <polygon points="11,2 20,8 17,19 5,19 2,8" />, <polygon points="6,3 16,3 20,11 16,19 6,19 2,11" />, <rect x="3" y="3" width="16" height="16" rx="3" />, <path d="M11 19C3 13 3 5 8 4c2 0 3 2 3 3 0-1 1-3 3-3 5 1 5 9-3 15z" />, <path d="M15 3a8 8 0 100 16 6 6 0 010-16z" />, <path d="M3 13l5-10h6l5 10-8 7z" />, <ellipse cx="11" cy="11" rx="9" ry="6" />, <rect x="3" y="6" width="16" height="10" />, <path d="M3 3h16v12H10l-5 4v-4H3z" />, <path d="M11 3l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z" />];
  return <svg width="22" height="22" stroke={s} fill="#fff" strokeWidth="1.4">{shapes[i % shapes.length]}</svg>;
};

// =============================================================== DIALOGS
const DlgFrame = ({x, y, w, h, title, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#f0f0f0', border: '1px solid #8a8a8a', boxShadow: '0 12px 40px rgba(0,0,0,0.35)', fontFamily: SEGOE, fontSize: 14, color: '#222'}}>
    <div style={{height: 38, background: '#fff', display: 'flex', alignItems: 'center', paddingLeft: 14, fontSize: 15, borderBottom: '1px solid #ddd'}}>{title}<span style={{marginLeft: 'auto', width: 46, textAlign: 'center', fontSize: 16}}>✕</span></div>
    <div style={{position: 'absolute', left: 0, top: 38, width: w, height: h - 38}}>{children}</div>
  </div>
);
const Btn = ({r, label, primary, hover, ox, oy}) => <div style={{position: 'absolute', left: r.x - ox, top: r.y - oy, width: r.w, height: r.h, border: primary ? `2px solid ${WBLUE}` : '1px solid #adadad', background: hover ? '#e5f1fb' : '#fdfdfd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, boxSizing: 'border-box', borderRadius: 3}}>{label}</div>;
const Field = ({x, y, w, h = 28, value, focus, caret}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#fff', border: focus ? `1.5px solid ${WBLUE}` : '1px solid #a0a0a0', boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 6, fontSize: 14, whiteSpace: 'pre'}}>{value}{caret && <span style={{width: 1.5, height: 18, background: '#111', marginLeft: 1}} />}</div>;

export const DLG = {
  insertPicture: {x: 440, y: 180, w: 1040, h: 660, items: {
    'img:lab': box(700, 300, 150, 150), 'img:logo': box(870, 300, 150, 150), 'img:photo': box(1040, 300, 150, 150),
    'dlgInsert': box(1200, 790, 120, 32), 'dlgCancel': box(1330, 790, 120, 32), fname: box(760, 742, 440, 28)}},
  pageBorders: {x: 560, y: 160, w: 800, h: 700, items: {
    'pb:tab1': box(570, 210, 90, 30), 'pb:tab2': box(662, 210, 110, 30),
    'pb:None': box(590, 290, 150, 70), 'pb:Box': box(590, 366, 150, 70), 'pb:Shadow': box(590, 442, 150, 70), 'pb:3-D': box(590, 518, 150, 70),
    'pb:style0': box(770, 290, 230, 26), 'pb:style1': box(770, 318, 230, 26), 'pb:style2': box(770, 346, 230, 26), 'pb:style3': box(770, 374, 230, 26), 'pb:style4': box(770, 402, 230, 26),
    'pb:color': box(770, 520, 230, 30), 'pb:colorBlue': box(800, 556, 24, 24), 'pb:width': box(770, 604, 230, 30),
    'dlgOK': box(1110, 808, 110, 32), 'dlgCancel': box(1230, 808, 110, 32)}},
  replace: {x: 560, y: 300, w: 800, h: 360, items: {
    'fr:tabFind': box(576, 350, 70, 30), 'fr:tabReplace': box(648, 350, 90, 30),
    findWhat: box(720, 410, 600, 30), replaceWith: box(720, 456, 600, 30),
    'fr:more': box(578, 600, 120, 32), 'fr:replace': box(840, 600, 110, 32), 'fr:replaceAll': box(958, 600, 120, 32), 'fr:findNext': box(1086, 600, 110, 32), 'dlgCancel': box(1204, 600, 120, 32)}},
  dateTime: {x: 640, y: 220, w: 640, h: 520, items: {
    ...Object.fromEntries(Array.from({length: 9}, (_, i) => ['dtf:' + i, box(661, 301 + i * 32, 338, 32)])),
    'dt:auto': box(1030, 588, 230, 26), 'dlgOK': box(1040, 690, 100, 32), 'dlgCancel': box(1150, 690, 100, 32)}},
  doneMsg: {x: 760, y: 420, w: 420, h: 180, items: {'msgOK': box(1050, 548, 100, 32)}},
  wordCount: {x: 760, y: 300, w: 400, h: 400, items: {'wcClose': box(1030, 650, 110, 32)}},
  saveAs: {x: 380, y: 150, w: 1160, h: 720, items: {
    fname: box(620, 676, 860, 30), ftype: box(620, 712, 860, 30), 'dlgSave': box(1280, 820, 110, 32), 'dlgCancel': box(1400, 820, 110, 32),
    'sa:docs': box(400, 330, 200, 30), 'sa:folder': box(630, 300, 420, 30),
    openAfter: box(616, 772, 270, 26), optStd: box(1000, 772, 470, 26), optMin: box(1000, 800, 470, 26), 'sa:options': box(1000, 830, 110, 28)}},
  publish: {x: 380, y: 150, w: 1160, h: 720, items: {
    fname: box(620, 676, 860, 30), ftype: box(620, 712, 860, 30), 'dlgPublish': box(1280, 820, 110, 32), 'dlgCancel': box(1400, 820, 110, 32), 'openAfter': box(620, 758, 240, 24)}},
};
const FileDlg = ({d, title, S, t, hover, pdf: pub}) => {
  const ox = d.x, oy = d.y + 38;
  const V = S.dlgVals || {};
  const pdf = pub || V.ftype === 'pdf';
  const fn = typedVal(S.dlgVals && S.dlgVals.fname, t);
  return (
    <DlgFrame {...d} title={title}>
      <div style={{position: 'absolute', left: 12, top: 10, right: 12, height: 32, display: 'flex', alignItems: 'center', gap: 10, fontSize: 14}}>
        <span>←</span><span>→</span><span>↑</span>
        <div style={{flex: 1, height: 30, background: '#fff', border: '1px solid #ccc', display: 'flex', alignItems: 'center', paddingLeft: 10}}>This PC  ›  Documents  ›  {S.dlgFolder || 'LEARN VEXA'}</div>
        <div style={{width: 230, height: 30, background: '#fff', border: '1px solid #ccc', display: 'flex', alignItems: 'center', paddingLeft: 10, color: '#888'}}>Search {S.dlgFolder || 'LEARN VEXA'}</div>
      </div>
      <div style={{position: 'absolute', left: 12, top: 52, fontSize: 13, color: '#333', display: 'flex', gap: 22}}><span>Organize ▾</span><span>New folder</span></div>
      <div style={{position: 'absolute', left: 0, top: 80, width: 220, height: d.h - 300, background: '#fff', borderRight: '1px solid #ddd', padding: '8px 0'}}>
        {[['Quick access', 'find'], ['Desktop', 'pc'], ['Downloads', 'folder'], ['Documents', 'folder'], ['Pictures', 'pictures'], ['OneDrive', 'cloud'], ['This PC', 'pc']].map(([n, ic]) => <div key={n} style={{display: 'flex', alignItems: 'center', gap: 8, padding: '5px 16px', background: n === 'Documents' ? '#cce4f7' : 'transparent'}}><Icon n={ic} s={16} />{n}</div>)}
      </div>
      <div style={{position: 'absolute', left: 230, top: 80, right: 10, height: d.h - 300, background: '#fff'}}>
        <div style={{display: 'flex', fontSize: 13, color: '#555', borderBottom: '1px solid #eee', padding: '6px 10px'}}><span style={{width: 420}}>Name</span><span style={{width: 200}}>Date modified</span><span>Type</span></div>
        {(pdf ? [] : [['My Resume.docx', 'Microsoft Word Document'], ['Monthly Report.docx', 'Microsoft Word Document']]).map(([n, ty]) => <div key={n} style={{display: 'flex', fontSize: 14, padding: '6px 10px', alignItems: 'center'}}><span style={{width: 420, display: 'flex', gap: 8, alignItems: 'center'}}><span style={{width: 16, height: 18, background: WBLUE, color: '#fff', fontSize: 10, fontWeight: 800, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>W</span>{n}</span><span style={{width: 200}}>01-12-2026 11:20</span><span>{ty}</span></div>)}
      </div>
      <div style={{position: 'absolute', left: 20, top: d.h - 210, fontSize: 14}}>File name:</div>
      <Field x={240} y={d.h - 214} w={860} value={fn} focus={S.dlgFocus === 'fname'} caret={S.dlgFocus === 'fname' && Math.floor(t * 2) % 2 === 0} />
      <div style={{position: 'absolute', left: 20, top: d.h - 174, fontSize: 14}}>Save as type:</div>
      <Field x={240} y={d.h - 178} w={860} value={(pdf ? 'PDF (*.pdf)' : 'Word Document (*.docx)') + '                                                                                                       ▾'} focus={hover === 'ftype'} />
      {pub && <div style={{position: 'absolute', left: 240, top: d.h - 132, display: 'flex', alignItems: 'center', gap: 8}}><span style={{width: 14, height: 14, border: '1.5px solid #666', background: WBLUE, color: '#fff', fontSize: 11, textAlign: 'center', lineHeight: '14px'}}>✓</span>Open file after publishing</div>}
      {pub && <div style={{position: 'absolute', left: 620, top: d.h - 132}}>Optimize for: <b>◉ Standard (publishing online and printing)</b></div>}
      {!pub && pdf && <>
        <div style={{position: 'absolute', left: 240, top: d.h - 134, display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, padding: '2px 4px', background: hover === 'openAfter' ? '#e5f1fb' : 'transparent'}}><span style={{width: 14, height: 14, border: '1.5px solid #666', background: V.openAfter ? WBLUE : '#fff', color: '#fff', fontSize: 11, textAlign: 'center', lineHeight: '14px'}}>{V.openAfter ? '✓' : ''}</span>Open file after publishing</div>
        <div style={{position: 'absolute', left: 540, top: d.h - 134, fontSize: 14}}>Optimize for:</div>
        <div style={{position: 'absolute', left: 624, top: d.h - 134, fontSize: 14, display: 'flex', flexDirection: 'column', gap: 9}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '0 4px', background: hover === 'optStd' ? '#e5f1fb' : 'transparent'}}><span style={{width: 13, height: 13, borderRadius: 7, border: '1.5px solid #333', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}><span style={{width: 7, height: 7, borderRadius: 4, background: '#222'}} /></span>Standard (publishing online and printing)</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '0 4px'}}><span style={{width: 13, height: 13, borderRadius: 7, border: '1.5px solid #333'}} />Minimum size (publishing online)</div>
          <div style={{marginTop: 2, width: 96, height: 24, border: '1px solid #adadad', background: '#e1e1e1', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Options...</div>
        </div>
      </>}
      {!pdf && <div style={{position: 'absolute', left: 240, top: d.h - 132, color: '#555'}}>Authors: LEARN VEXA        Tags: Add a tag</div>}
      <div style={{position: 'absolute', left: 20, top: d.h - 84, color: '#333'}}>⌃ Hide Folders</div>
      <Btn r={d.items[pub ? 'dlgPublish' : 'dlgSave']} label={pub ? 'Publish' : 'Save'} primary hover={hover === (pub ? 'dlgPublish' : 'dlgSave')} ox={ox} oy={oy} />
      <Btn r={d.items.dlgCancel} label="Cancel" hover={hover === 'dlgCancel'} ox={ox} oy={oy} />
    </DlgFrame>
  );
};
export const typedVal = (v, t) => {
  if (!v) return '';
  if (typeof v === 'string') return v;
  let k = 0;
  for (const tt of v.times) if (v.t0 + tt <= t) k++;
  return v.text.slice(0, k);
};

export const DT_FORMATS = ['05-01-2027', 'Tuesday, 5 January 2027', '5 January 2027', '05/01/27', '2027-01-05', '5-Jan-27', '05.01.2027', '5 Jan. 27', 'January 2027'];
const IMGS = [['img:lab', 'computer-lab.jpg'], ['img:logo', 'learnvexa-logo.png'], ['img:photo', 'priya-photo.jpg']];
export const Dialog = ({name, S, t, hover}) => {
  const d = DLG[name];
  const ox = d.x, oy = d.y + 38;
  const V = S.dlgVals || {};
  if (name === 'saveAs') return <FileDlg d={d} title="Save As" S={S} t={t} hover={hover} />;
  if (name === 'publish') return <FileDlg d={d} title="Publish as PDF or XPS" S={S} t={t} hover={hover} pdf />;
  if (name === 'insertPicture') return (
    <DlgFrame {...d} title="Insert Picture">
      <div style={{position: 'absolute', left: 12, top: 10, right: 12, height: 32, display: 'flex', alignItems: 'center', gap: 10}}><span>←  →  ↑</span><div style={{flex: 1, height: 30, background: '#fff', border: '1px solid #ccc', display: 'flex', alignItems: 'center', paddingLeft: 10}}>This PC  ›  Pictures</div></div>
      <div style={{position: 'absolute', left: 0, top: 56, width: 220, height: 470, background: '#fff', borderRight: '1px solid #ddd', padding: '8px 0'}}>{['Quick access', 'Desktop', 'Downloads', 'Documents', 'Pictures', 'This PC'].map((n) => <div key={n} style={{padding: '6px 16px', background: n === 'Pictures' ? '#cce4f7' : 'transparent'}}>{n}</div>)}</div>
      <div style={{position: 'absolute', left: 230, top: 56, right: 10, height: 470, background: '#fff'}} />
      {IMGS.map(([id, n], i) => {
        const r = d.items[id];
        const sel = V.img === id;
        return <div key={id} style={{position: 'absolute', left: r.x - ox, top: r.y - oy, width: r.w, height: r.h + 30, background: sel ? '#cce4f7' : hover === id ? '#e5f3ff' : 'transparent', border: sel ? '1px solid #99d1ff' : '1px solid transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 8, boxSizing: 'border-box', fontSize: 12}}>
          <div style={{width: 130, height: 90, overflow: 'hidden', border: '1px solid #ddd'}}>{i === 0 ? <svg width="130" height="90"><foreignObject width="130" height="90"><div /></foreignObject></svg> : null}{i === 0 ? null : i === 2 ? <div style={{width: 130, height: 90, background: '#f3f3f3', display: 'flex', justifyContent: 'center'}}><PhotoArt w={70} h={90} /></div> : <div style={{width: 130, height: 90, background: 'linear-gradient(135deg,#19D3B3,#2E6BFF)', color: '#fff', fontWeight: 900, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: UI}}>LV</div>}</div>
          <div style={{marginTop: 8}}>{n}</div>
        </div>;
      })}
      <div style={{position: 'absolute', left: d.items['img:lab'].x - ox + 10, top: d.items['img:lab'].y - oy + 9}}><MiniPic /></div>
      <div style={{position: 'absolute', left: 230, top: 566}}>File name:</div>
      <Field x={320} y={562} w={440} value={(IMGS.find(([k]) => k === V.img) || ['', ''])[1]} />
      <Field x={780} y={562} w={230} value="All Pictures                    ▾" />
      <Btn r={d.items.dlgInsert} label="Insert   ▾" primary hover={hover === 'dlgInsert'} ox={ox} oy={oy} />
      <Btn r={d.items.dlgCancel} label="Cancel" hover={hover === 'dlgCancel'} ox={ox} oy={oy} />
    </DlgFrame>
  );
  if (name === 'pageBorders') return (
    <DlgFrame {...d} title="Borders and Shading">
      {['Borders', 'Page Border', 'Shading'].map((n, i) => <div key={n} style={{position: 'absolute', left: 10 + [0, 92, 204][i], top: 12, padding: '5px 14px', background: i === 1 ? '#fff' : 'transparent', border: i === 1 ? '1px solid #ccc' : '1px solid transparent', borderBottom: 'none'}}>{n}</div>)}
      <div style={{position: 'absolute', left: 10, top: 44, right: 10, bottom: 60, background: '#fff', border: '1px solid #ccc'}} />
      <div style={{position: 'absolute', left: 30, top: 60}}>Setting:</div>
      {['None', 'Box', 'Shadow', '3-D'].map((n) => { const r = d.items['pb:' + n]; const sel = V.pbSetting === n; return <div key={n} style={{position: 'absolute', left: r.x - ox, top: r.y - oy, width: r.w, height: r.h, display: 'flex', alignItems: 'center', gap: 12, paddingLeft: 8, background: sel ? '#cce4f7' : hover === 'pb:' + n ? '#e5f3ff' : 'transparent', border: sel ? '1px solid #3c8de0' : '1px solid transparent', boxSizing: 'border-box'}}><div style={{width: 40, height: 50, border: n === 'None' ? '1px dashed #999' : n === '3-D' ? '3px ridge #555' : '2px solid #333', boxShadow: n === 'Shadow' ? '4px 4px 0 #555' : 'none', background: '#fff'}} />{n}</div>; })}
      <div style={{position: 'absolute', left: 210, top: 60}}>Style:</div>
      <div style={{position: 'absolute', left: 210, top: 88, width: 230, height: 150, border: '1px solid #aaa', background: '#fff'}} />
      {[0, 1, 2, 3, 4].map((i) => { const r = d.items['pb:style' + i]; const sel = V.pbStyle === i; return <div key={i} style={{position: 'absolute', left: r.x - ox, top: r.y - oy, width: r.w, height: r.h, background: sel ? '#0078d7' : 'transparent', display: 'flex', alignItems: 'center', padding: '0 10px', boxSizing: 'border-box'}}><div style={{width: '100%', borderTop: `${[1, 1, 2, 4, 3][i]}px ${['solid', 'dotted', 'dashed', 'double', 'solid'][i]} ${sel ? '#fff' : '#222'}`}} /></div>; })}
      <div style={{position: 'absolute', left: 210, top: 296}}>Color:</div>
      <Field x={210} y={320} w={230} h={30} value={(V.pbColor ? '■ Blue' : 'Automatic') + '                            ▾'} />
      {V.pbColorOpen && <div style={{position: 'absolute', left: 210, top: 352, width: 260, height: 40, background: '#fff', border: '1px solid #aaa', display: 'flex', gap: 4, padding: 8, boxSizing: 'border-box'}}>{STD_COLORS.map(([n, c]) => <div key={n} style={{width: 20, height: 20, background: c, border: n === 'blue' && hover === 'pb:colorBlue' ? '2px solid #f29b00' : '1px solid #999', boxSizing: 'border-box'}} />)}</div>}
      <div style={{position: 'absolute', left: 210, top: 404}}>Width:</div>
      <Field x={210} y={428} w={230} h={30} value="3 pt  ━━━━━━━━━━          ▾" />
      <div style={{position: 'absolute', left: 500, top: 60}}>Preview</div>
      <div style={{position: 'absolute', left: 520, top: 100, width: 220, height: 280, background: '#fff', border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 150, height: 210, border: V.pbSetting === 'Box' ? `${V.pbStyle === 3 ? 4 : 2}px ${V.pbStyle === 3 ? 'double' : 'solid'} ${V.pbColor ? '#0070C0' : '#222'}` : '1px dashed #ccc', padding: 14, boxSizing: 'border-box'}}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{height: 4, background: '#ddd', marginBottom: 10}} />)}</div></div>
      <div style={{position: 'absolute', left: 500, top: 400}}>Apply to: <b>Whole document ▾</b></div>
      <Btn r={d.items.dlgOK} label="OK" primary hover={hover === 'dlgOK'} ox={ox} oy={oy} />
      <Btn r={d.items.dlgCancel} label="Cancel" hover={hover === 'dlgCancel'} ox={ox} oy={oy} />
    </DlgFrame>
  );
  if (name === 'replace') return (
    <DlgFrame {...d} title="Find and Replace">
      {['Find', 'Replace', 'Go To'].map((n, i) => <div key={n} style={{position: 'absolute', left: 14 + [0, 72, 166][i], top: 12, padding: '5px 14px', background: i === 1 ? '#fff' : 'transparent', border: i === 1 ? '1px solid #ccc' : '1px solid transparent', borderBottom: 'none'}}>{n}</div>)}
      <div style={{position: 'absolute', left: 10, top: 44, right: 10, bottom: 10, background: '#fff', border: '1px solid #ccc'}} />
      <div style={{position: 'absolute', left: 30, top: 78}}>Find what:</div>
      <Field x={160} y={72} w={600} h={30} value={typedVal(V.findWhat, t)} focus={S.dlgFocus === 'findWhat'} caret={S.dlgFocus === 'findWhat' && Math.floor(t * 2) % 2 === 0} />
      <div style={{position: 'absolute', left: 30, top: 124}}>Replace with:</div>
      <Field x={160} y={118} w={600} h={30} value={typedVal(V.replaceWith, t)} focus={S.dlgFocus === 'replaceWith'} caret={S.dlgFocus === 'replaceWith' && Math.floor(t * 2) % 2 === 0} />
      {[['fr:more', 'More >>'], ['fr:replace', 'Replace'], ['fr:replaceAll', 'Replace All'], ['fr:findNext', 'Find Next'], ['dlgCancel', 'Cancel']].map(([id, l]) => <Btn key={id} r={d.items[id]} label={l} hover={hover === id} ox={ox} oy={oy} />)}
    </DlgFrame>
  );
  if (name === 'dateTime') return (
    <DlgFrame {...d} title="Date and Time">
      <div style={{position: 'absolute', left: 20, top: 16}}>Available formats:</div>
      <div style={{position: 'absolute', left: 20, top: 42, width: 340, height: 330, background: '#fff', border: '1px solid #a0a0a0'}} />
      {DT_FORMATS.map((f, i) => { const r = d.items['dtf:' + i]; const sel = (V.dtSel || 0) === i; return <div key={i} style={{position: 'absolute', left: r.x - ox, top: r.y - oy, width: r.w, height: r.h, background: sel ? '#0078d7' : hover === 'dtf:' + i ? '#e5f3ff' : 'transparent', color: sel ? '#fff' : '#222', display: 'flex', alignItems: 'center', paddingLeft: 10, boxSizing: 'border-box', fontSize: 15}}>{f}</div>; })}
      <div style={{position: 'absolute', left: 390, top: 16}}>Language:</div>
      <Field x={390} y={42} w={226} h={30} value={'English (India)                  ▾'} />
      <div style={{position: 'absolute', left: 390, top: 332, display: 'flex', alignItems: 'center', gap: 8}}><span style={{width: 14, height: 14, border: '1.5px solid #666', background: '#fff', display: 'inline-block'}} />Update automatically</div>
      <div style={{position: 'absolute', left: 20, top: 436, width: 130, height: 32, border: '1px solid #adadad', background: '#fdfdfd', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 3}}>Set As Default</div>
      <Btn r={d.items.dlgOK} label="OK" primary hover={hover === 'dlgOK'} ox={ox} oy={oy} />
      <Btn r={d.items.dlgCancel} label="Cancel" hover={hover === 'dlgCancel'} ox={ox} oy={oy} />
    </DlgFrame>
  );
  if (name === 'doneMsg') return (
    <DlgFrame {...d} title="Microsoft Word">
      <div style={{position: 'absolute', left: 30, top: 34, display: 'flex', gap: 16, alignItems: 'center', fontSize: 15}}><div style={{width: 34, height: 34, borderRadius: '50%', background: '#1e6fd9', color: '#fff', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20}}>i</div>All done. We made {V.count || 4} replacements.</div>
      <Btn r={d.items.msgOK} label="OK" primary hover={hover === 'msgOK'} ox={ox} oy={oy} />
    </DlgFrame>
  );
  if (name === 'wordCount') return (
    <DlgFrame {...d} title="Word Count">
      <div style={{position: 'absolute', left: 24, top: 20, fontWeight: 700}}>Statistics:</div>
      {[['Pages', V.pages], ['Words', V.words], ['Characters (no spaces)', V.chars], ['Characters (with spaces)', V.charsSp], ['Paragraphs', V.paras], ['Lines', V.lines]].map(([k, v], i) => <div key={k} style={{position: 'absolute', left: 40, top: 56 + i * 34, width: 320, display: 'flex', fontSize: 15, background: hover === 'wc:' + k ? '#fff6c9' : 'transparent'}}><span>{k}</span><span style={{marginLeft: 'auto'}}>{v}</span></div>)}
      <div style={{position: 'absolute', left: 30, top: 270, display: 'flex', alignItems: 'center', gap: 8}}><span style={{width: 14, height: 14, border: '1.5px solid #666', background: WBLUE, color: '#fff', fontSize: 11, textAlign: 'center', lineHeight: '14px'}}>✓</span>Include textboxes, footnotes and endnotes</div>
      <Btn r={d.items.wcClose} label="Close" primary hover={hover === 'wcClose'} ox={ox} oy={oy} />
    </DlgFrame>
  );
  return null;
};
const MiniPic = () => (
  <svg width="130" height="90" viewBox="0 0 300 186"><rect width="300" height="186" fill="#bfe0ff" /><rect y="130" width="300" height="56" fill="#c9b79c" /><rect x="70" y="52" width="160" height="96" rx="6" fill="#2b2f3a" /><rect x="78" y="60" width="144" height="80" fill="#fff" /><rect x="78" y="60" width="144" height="12" fill={WBLUE} /><path d="M50 150h200l14 16H36z" fill="#3a3f4b" /><circle cx="260" cy="40" r="16" fill="#ffd54a" /></svg>
);

// =============================================================== BACKSTAGE (File)
export const BS_NAV = ['Home', 'New', 'Open', 'Info', 'Save', 'Save As', 'Print', 'Share', 'Export', 'Transform', 'Close'];
export const bsNavRect = (n) => { const i = BS_NAV.indexOf(n); return box(0, 120 + i * 46, 230, 44); };
export const BS = {
  back: box(16, 16, 44, 44),
  'sa:onedrive': box(270, 230, 330, 64), 'sa:thispc': box(270, 300, 330, 64), 'sa:addplace': box(270, 370, 330, 64), 'sa:browse': box(270, 440, 330, 64),
  'pr:print': box(270, 180, 120, 120), 'pr:copiesUp': box(560, 208, 22, 18), 'pr:copies': box(480, 204, 100, 34), 'pr:printer': box(270, 352, 420, 70),
  'ex:pdf': box(270, 200, 360, 70), 'ex:changeType': box(270, 280, 360, 70), 'ex:create': box(720, 520, 150, 120),
};
export const Backstage = ({page, S, t, hover, preview}) => {
  const nav = BS_NAV;
  const copies = S.bsVals?.copies || 1;
  return (
    <AbsoluteFill style={{background: '#fff', fontFamily: SEGOE}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 230, height: 1032, background: WBLUE, color: '#fff'}}>
        <div style={{position: 'absolute', left: BS.back.x, top: BS.back.y, width: 44, height: 44, borderRadius: '50%', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, background: hover === 'back' ? 'rgba(255,255,255,0.2)' : 'transparent'}}>←</div>
        {nav.map((n) => { const r = bsNavRect(n); const act = (page === 'saveAs' && n === 'Save As') || (page === 'print' && n === 'Print') || (page === 'export' && n === 'Export'); return <div key={n} style={{position: 'absolute', left: 0, top: r.y, width: 230, height: 44, display: 'flex', alignItems: 'center', paddingLeft: 26, fontSize: 17, background: act ? 'rgba(255,255,255,0.22)' : hover === 'bs:' + n ? 'rgba(255,255,255,0.12)' : 'transparent'}}>{n}</div>; })}
        <div style={{position: 'absolute', bottom: 40, left: 26, fontSize: 16, lineHeight: 2.4}}>Account<br />Feedback<br />Options</div>
      </div>
      <div style={{position: 'absolute', left: 270, top: 50, fontSize: 40, color: '#222', fontWeight: 300}}>{page === 'saveAs' ? 'Save As' : page === 'print' ? 'Print' : 'Export'}</div>
      {page === 'saveAs' && <>
        {[['sa:onedrive', 'OneDrive', 'cloud'], ['sa:thispc', 'This PC', 'pc'], ['sa:addplace', 'Add a Place', 'cloud'], ['sa:browse', 'Browse', 'folder']].map(([id, n, ic]) => { const r = BS[id]; return <div key={id} style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, display: 'flex', alignItems: 'center', gap: 16, paddingLeft: 14, fontSize: 17, background: hover === id ? '#e1ebf8' : id === 'sa:thispc' ? '#f0f5fc' : 'transparent'}}><Icon n={ic} s={34} />{n}</div>; })}
        <div style={{position: 'absolute', left: 660, top: 170, fontSize: 17, color: '#333'}}>📁 Documents</div>
        {['LEARN VEXA', 'Office Files', 'Personal'].map((n, i) => <div key={n} style={{position: 'absolute', left: 660, top: 230 + i * 54, width: 700, display: 'flex', gap: 14, alignItems: 'center', fontSize: 16, color: '#333'}}><Icon n="folder" s={28} />{n}<span style={{marginLeft: 'auto', color: '#888', fontSize: 14}}>0{i + 1}-12-2026</span></div>)}
      </>}
      {page === 'print' && <>
        <div style={{position: 'absolute', left: BS['pr:print'].x, top: BS['pr:print'].y, width: 120, height: 120, border: '1px solid #c8c8c8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, background: hover === 'pr:print' ? '#e1ebf8' : '#fff', fontSize: 15}}><Icon n="printer" s={48} />Print</div>
        <div style={{position: 'absolute', left: 420, top: 212, fontSize: 15}}>Copies:</div>
        <div style={{position: 'absolute', left: 480, top: 204, width: 100, height: 34, border: '1px solid #999', display: 'flex', alignItems: 'center', paddingLeft: 10, fontSize: 16}}>{copies}<span style={{marginLeft: 'auto', fontSize: 9, lineHeight: '14px', textAlign: 'center', width: 22, borderLeft: '1px solid #ccc'}}>▲<br />▼</span></div>
        <div style={{position: 'absolute', left: 270, top: 320, fontSize: 18, fontWeight: 600}}>Printer</div>
        <div style={{position: 'absolute', left: 270, top: 352, width: 420, height: 70, border: '1px solid #ccc', display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 12, background: hover === 'pr:printer' ? '#e1ebf8' : '#fff'}}><Icon n="printer" s={34} /><div><div style={{fontSize: 16}}>HP LaserJet Pro</div><div style={{fontSize: 13, color: '#2a7a2a'}}>Ready</div></div><span style={{marginLeft: 'auto', marginRight: 14}}>▾</span></div>
        <div style={{position: 'absolute', left: 270, top: 446, fontSize: 18, fontWeight: 600}}>Settings</div>
        {[['Print All Pages', 'The whole thing'], ['Print One Sided', 'Only print on one side of the page'], ['Collated', '1,2,3  1,2,3  1,2,3'], [S.page.orient === 'landscape' ? 'Landscape Orientation' : 'Portrait Orientation', ''], ['A4', '21 cm x 29.7 cm'], ['Normal Margins', 'Left: 2.54 cm  Right: 2.54 cm'], ['1 Page Per Sheet', '']].map(([a, b2], i) => <div key={a} style={{position: 'absolute', left: 270, top: 480 + i * 66, width: 420, height: 60, border: '1px solid #ccc', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 14, background: hover === 'pr:set' + i ? '#e1ebf8' : '#fff'}}><div style={{fontSize: 15}}>{a}</div><div style={{fontSize: 12, color: '#666'}}>{b2}</div></div>)}
        <div style={{position: 'absolute', left: 740, top: 0, width: 1180, height: 1032, background: '#e7e7e7'}}>{preview}</div>
        <div style={{position: 'absolute', left: 1250, top: 990, fontSize: 15, color: '#333'}}>◂  1  of 1  ▸</div>
      </>}
      {page === 'export' && <>
        {[['ex:pdf', 'Create PDF/XPS Document', 'pdf'], ['ex:changeType', 'Change File Type', 'blankPage']].map(([id, n, ic]) => { const r = BS[id]; return <div key={id} style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, display: 'flex', alignItems: 'center', gap: 16, paddingLeft: 14, fontSize: 17, background: id === 'ex:pdf' && S.bsVals?.exSel ? '#d3e3f7' : hover === id ? '#e1ebf8' : 'transparent'}}><Icon n={ic} s={38} />{n}</div>; })}
        {S.bsVals?.exSel && <>
          <div style={{position: 'absolute', left: 720, top: 200, fontSize: 24, color: '#222'}}>Create a PDF/XPS Document</div>
          {['Preserves layout, formatting, fonts, and images', 'Content can\'t be easily changed', 'Free viewers are available on the web'].map((s, i) => <div key={s} style={{position: 'absolute', left: 740, top: 260 + i * 40, fontSize: 16, color: '#333'}}>•  {s}</div>)}
          <div style={{position: 'absolute', left: BS['ex:create'].x, top: BS['ex:create'].y, width: 150, height: 120, border: '1px solid #c8c8c8', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, background: hover === 'ex:create' ? '#e1ebf8' : '#fff', fontSize: 15, textAlign: 'center'}}><Icon n="pdf" s={46} />Create<br />PDF/XPS</div>
        </>}
      </>}
    </AbsoluteFill>
  );
};

// =============================================================== START SCREEN / TEMPLATES / MENUS
export const SS = {
  blank: box(330, 170, 190, 246), moreTemplates: box(1340, 128, 200, 30),
  recent0: box(330, 570, 1100, 48), navHome: box(0, 90, 250, 48), navNew: box(0, 138, 250, 48), navOpen: box(0, 186, 250, 48),
  tplBack: box(270, 40, 44, 44), tplBlank: box(330, 260, 200, 300),
};
const SUGG = (() => { let x = 500; return ['Business', 'Cards', 'Flyers', 'Letters', 'Education', 'Resumes and Cover Letters', 'Holiday'].map((n) => { const w = Math.round(n.length * 8.1); const r = {n, x, w}; x += w + 22; return r; }); })();
SS.resumesLink = (() => { const r = SUGG.find((q) => q.n.startsWith('Resumes')); return box(r.x - 4, 178, r.w + 8, 28); })();
const RES_TPLS = [['Modern resume', '#2F5496', 0], ['Simple resume', '#222222', 1], ['Creative resume', '#C55A11', 2], ['Fresher resume', '#00897B', 0], ['Professional CV', '#1F3864', 1], ['Bold resume', '#7030A0', 2], ['Cover letter', '#2F5496', 3], ['Blue resume', '#2E75B6', 0], ['Classic resume', '#404040', 1], ['Clean CV', '#548235', 2]];
const ResArt = ({c, k}) => (
  <div style={{height: '100%', display: 'flex', flexDirection: 'column', gap: 7}}>
    {k === 2 ? <div style={{display: 'flex', gap: 10, height: '100%'}}><div style={{width: 62, background: c, borderRadius: 3, padding: 6}}><div style={{width: 40, height: 40, borderRadius: '50%', background: '#fff', margin: '4px auto 10px'}} />{[0, 1, 2, 3, 4].map((j) => <div key={j} style={{height: 4, background: 'rgba(255,255,255,0.6)', marginBottom: 7}} />)}</div><div style={{flex: 1}}>{Array.from({length: 13}).map((_, j) => <div key={j} style={{height: j % 4 === 0 ? 7 : 4, background: j % 4 === 0 ? c : '#d7dbe3', width: `${[70, 95, 88, 60][j % 4]}%`, marginBottom: 8}} />)}</div></div> : <>
      <div style={{display: 'flex', gap: 10, alignItems: 'center', borderBottom: `3px solid ${c}`, paddingBottom: 8}}>{k !== 3 && <div style={{width: 36, height: 44, background: '#dfe6f3', borderRadius: k === 0 ? '50%' : 2}} />}<div style={{flex: 1}}><div style={{height: 11, background: c, width: '78%', marginBottom: 6}} /><div style={{height: 4, background: '#bbb', width: '55%'}} /></div></div>
      {Array.from({length: 12}).map((_, j) => <div key={j} style={{height: j % 4 === 0 ? 6 : 4, background: j % 4 === 0 ? c : '#d7dbe3', width: `${[45, 95, 88, 72][j % 4]}%`}} />)}</>}
  </div>
);
export const StartScreen = ({hover}) => (
  <AbsoluteFill style={{background: '#fff', fontFamily: SEGOE}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 250, height: 1032, background: WBLUE, color: '#fff'}}>
      <div style={{padding: '26px 24px', fontSize: 26, fontWeight: 600}}>Word</div>
      {[['Home', SS.navHome], ['New', SS.navNew], ['Open', SS.navOpen]].map(([n, r], i) => <div key={n} style={{position: 'absolute', left: 0, top: r.y, width: 250, height: 48, display: 'flex', alignItems: 'center', paddingLeft: 24, fontSize: 18, background: i === 0 ? 'rgba(255,255,255,0.2)' : hover === 'nav' + n ? 'rgba(255,255,255,0.12)' : 'transparent'}}>{n}</div>)}
      <div style={{position: 'absolute', bottom: 30, left: 24, fontSize: 17, lineHeight: 2.2, opacity: 0.9}}>Account<br />Feedback<br />Options</div>
    </div>
    <div style={{position: 'absolute', left: 330, top: 50, fontSize: 34, color: '#222'}}>Good morning</div>
    <div style={{position: 'absolute', left: 330, top: 130, fontSize: 19, color: '#333', fontWeight: 600}}>New</div>
    <div style={{position: 'absolute', left: SS.moreTemplates.x, top: SS.moreTemplates.y, width: 200, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8, fontSize: 16, color: hover === 'moreTemplates' ? '#0f3f8a' : WBLUE, textDecoration: hover === 'moreTemplates' ? 'underline' : 'none'}}>More templates →</div>
    {[['Blank document', 'blank'], ['Welcome to Word', 'tour'], ['Resume', 'resume'], ['Letter', 'letter'], ['Report', 'report']].map(([n, k], i) => (
      <div key={n} style={{position: 'absolute', left: SS.blank.x + i * 220, top: SS.blank.y}}>
        <div style={{width: SS.blank.w, height: SS.blank.h, background: '#fff', border: hover === 'tpl' + i ? '2px solid #9ab7e0' : '1px solid #ccc', boxShadow: '0 1px 4px rgba(0,0,0,0.12)', padding: 18, boxSizing: 'border-box'}}>
          {k === 'tour' && <div style={{height: '100%', background: `linear-gradient(135deg, ${WBLUE}, #4a8ae8)`, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, textAlign: 'center'}}>Take a tour</div>}
          {k !== 'blank' && k !== 'tour' && <TplArt k={k} />}
        </div>
        <div style={{fontSize: 15, color: '#222', marginTop: 10, textAlign: 'center', width: SS.blank.w}}>{n}</div>
      </div>
    ))}
    <div style={{position: 'absolute', left: 330, top: 520, fontSize: 19, color: '#333', fontWeight: 600}}>Recent</div>
    {['Office Leave Application.docx', 'Monthly Report.docx', 'My Resume.docx'].map((n, i) => (
      <div key={n} style={{position: 'absolute', left: 330, top: 570 + i * 58, width: 1100, height: 48, borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', gap: 16, fontSize: 16, color: '#333', background: hover === 'recent' + i ? '#eef3fb' : 'transparent'}}>
        <div style={{width: 22, height: 26, background: WBLUE, borderRadius: 3, color: '#fff', fontSize: 13, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>W</div>{n}<span style={{marginLeft: 'auto', color: '#888'}}>Documents » LEARN VEXA</span><span style={{width: 160, color: '#888', textAlign: 'right', paddingRight: 10}}>0{i + 2}-12-2026</span>
      </div>
    ))}
  </AbsoluteFill>
);
const TplArt = ({k, big}) => {
  const c = {resume: '#2F5496', letter: '#548235', report: '#C55A11', invoice: '#7030A0', calendar: '#C00000', flyer: '#00B0F0', cover: '#1F3864', brochure: '#BF8F00', newsletter: '#2E75B6'}[k] || '#4a6fa5';
  if (k === 'calendar') return <div><div style={{background: c, color: '#fff', fontSize: big ? 18 : 12, padding: 4, fontWeight: 700}}>DECEMBER</div><div style={{display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 2, marginTop: 4}}>{Array.from({length: 35}).map((_, i) => <div key={i} style={{height: big ? 20 : 14, background: i % 7 === 0 ? '#fde7e9' : '#f2f2f2', fontSize: 8, color: '#555'}}>{i < 31 ? i + 1 : ''}</div>)}</div></div>;
  if (k === 'invoice') return <div><div style={{display: 'flex', justifyContent: 'space-between'}}><div style={{color: c, fontWeight: 800, fontSize: big ? 22 : 14}}>INVOICE</div><div style={{width: 30, height: 30, background: c, borderRadius: 4}} /></div>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{display: 'flex', gap: 4, marginTop: 8}}><div style={{flex: 3, height: 6, background: i === 0 ? c : '#ddd'}} /><div style={{flex: 1, height: 6, background: i === 0 ? c : '#ddd'}} /></div>)}</div>;
  return <div>{k === 'resume' && <div style={{display: 'flex', gap: 8, marginBottom: 10}}><div style={{width: 40, height: 40, borderRadius: '50%', background: '#dfe6f3'}} /><div style={{flex: 1}}><div style={{height: 9, background: c, width: '80%', marginBottom: 6}} /><div style={{height: 5, background: '#ccc', width: '60%'}} /></div></div>}{k === 'flyer' && <div style={{height: 60, background: `linear-gradient(135deg, ${c}, #7fd6f7)`, marginBottom: 10}} />}{Array.from({length: 9}).map((_, j) => <div key={j} style={{height: j === 0 ? 9 : 5, background: j === 0 && k !== 'resume' ? c : '#d7dbe3', marginBottom: 9, width: `${[70, 95, 88, 92, 60, 96, 85, 90, 55][j]}%`}} />)}</div>;
};
export const TPLS = [['Blank document', 'blank'], ['Single spaced (blank)', 'blank'], ['Modern resume', 'resume'], ['Cover letter', 'letter'], ['Student report', 'report'], ['Service invoice', 'invoice'], ['Monthly calendar', 'calendar'], ['Event flyer', 'flyer'], ['Business letter', 'letter'], ['Newsletter', 'newsletter']];
export const tplRect = (i) => box(330 + (i % 5) * 300, 250 + Math.floor(i / 5) * 360, 230, 300);
export const TemplatesPage = ({hover, set}) => set === 'resumes' ? (
  <AbsoluteFill style={{background: '#fff', fontFamily: SEGOE}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 250, height: 1032, background: WBLUE, color: '#fff'}}>
      <div style={{padding: '26px 24px', fontSize: 26, fontWeight: 600}}>Word</div>
      {['Home', 'New', 'Open'].map((n, i) => <div key={n} style={{position: 'absolute', left: 0, top: 90 + i * 48, width: 250, height: 48, display: 'flex', alignItems: 'center', paddingLeft: 24, fontSize: 18, background: i === 1 ? 'rgba(255,255,255,0.2)' : hover === 'nav' + n ? 'rgba(255,255,255,0.12)' : 'transparent'}}>{n}</div>)}
    </div>
    <div style={{position: 'absolute', left: 330, top: 50, fontSize: 34, color: '#222'}}>New</div>
    <div style={{position: 'absolute', left: 330, top: 120, width: 700, height: 44, border: `1.5px solid ${WBLUE}`, borderRadius: 4, display: 'flex', alignItems: 'center', paddingLeft: 16, fontSize: 16, color: '#222', gap: 10}}><Icon n="find" s={18} />Resumes and Cover Letters</div>
    <div style={{position: 'absolute', left: 330, top: 182, fontSize: 15, color: '#555'}}>Showing results for <b style={{color: '#222'}}>Resumes and Cover Letters</b>  •  Category: Resumes</div>
    {RES_TPLS.map(([n, c, k], i) => { const r = tplRect(i); return (
      <div key={n} style={{position: 'absolute', left: r.x, top: r.y}}>
        <div style={{width: r.w, height: r.h, background: '#fff', border: hover === 'tpl:' + i ? '2px solid #9ab7e0' : '1px solid #ccc', boxShadow: hover === 'tpl:' + i ? '0 4px 14px rgba(0,0,0,0.18)' : '0 1px 4px rgba(0,0,0,0.12)', padding: 18, boxSizing: 'border-box', transform: hover === 'tpl:' + i ? 'scale(1.03)' : 'none'}}><ResArt c={c} k={k} /></div>
        <div style={{fontSize: 15, color: '#222', marginTop: 10, textAlign: 'center', width: r.w}}>{n}</div>
      </div>
    ); })}
  </AbsoluteFill>
) : (
  <AbsoluteFill style={{background: '#fff', fontFamily: SEGOE}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 250, height: 1032, background: WBLUE, color: '#fff'}}>
      <div style={{padding: '26px 24px', fontSize: 26, fontWeight: 600}}>Word</div>
      {['Home', 'New', 'Open'].map((n, i) => <div key={n} style={{position: 'absolute', left: 0, top: 90 + i * 48, width: 250, height: 48, display: 'flex', alignItems: 'center', paddingLeft: 24, fontSize: 18, background: i === 1 ? 'rgba(255,255,255,0.2)' : hover === 'nav' + n ? 'rgba(255,255,255,0.12)' : 'transparent'}}>{n}</div>)}
    </div>
    <div style={{position: 'absolute', left: 330, top: 50, fontSize: 34, color: '#222'}}>New</div>
    <div style={{position: 'absolute', left: 330, top: 120, width: 700, height: 44, border: '1px solid #999', borderRadius: 4, display: 'flex', alignItems: 'center', paddingLeft: 16, fontSize: 16, color: '#777', gap: 10}}><Icon n="find" s={18} />Search for online templates</div>
    <div style={{position: 'absolute', left: 330, top: 182, fontSize: 15, color: '#333'}}>Suggested searches:</div>
    {SUGG.map((q) => <div key={q.n} style={{position: 'absolute', left: q.x, top: 182, fontSize: 15, color: hover === 'resumesLink' && q.n.startsWith('Resumes') ? '#0f3f8a' : WBLUE, textDecoration: hover === 'resumesLink' && q.n.startsWith('Resumes') ? 'underline' : 'none', whiteSpace: 'nowrap'}}>{q.n}</div>)}
    {TPLS.map(([n, k], i) => { const r = tplRect(i); return (
      <div key={n} style={{position: 'absolute', left: r.x, top: r.y}}>
        <div style={{width: r.w, height: r.h, background: '#fff', border: hover === 'tpl:' + i ? '2px solid #9ab7e0' : '1px solid #ccc', boxShadow: hover === 'tpl:' + i ? '0 4px 14px rgba(0,0,0,0.18)' : '0 1px 4px rgba(0,0,0,0.12)', padding: 20, boxSizing: 'border-box', transform: hover === 'tpl:' + i ? 'scale(1.03)' : 'none'}}>{k !== 'blank' && <TplArt k={k} big />}</div>
        <div style={{fontSize: 15, color: '#222', marginTop: 10, textAlign: 'center', width: r.w}}>{n}</div>
      </div>
    ); })}
  </AbsoluteFill>
);

export const MENU = box(660, 330, 600, 690);
export const RESULT = box(700, 468, 520, 76);
export const StartMenu = ({p, query, hover}) => (
  <div style={{position: 'absolute', left: MENU.x, top: MENU.y + (1 - p) * 60, width: MENU.w, height: MENU.h, opacity: p, background: 'rgba(242,245,250,0.97)', borderRadius: 12, boxShadow: '0 20px 60px rgba(0,0,0,0.45)', fontFamily: SEGOE}}>
    <div style={{margin: 28, height: 50, borderRadius: 25, background: '#fff', border: `2px solid ${WBLUE}`, display: 'flex', alignItems: 'center', paddingLeft: 20, fontSize: 20, color: query ? '#111' : '#888'}}>{query || 'Type here to search'}{query && <span style={{width: 2, height: 24, background: '#111', marginLeft: 2}} />}</div>
    {query.length >= 2 ? (
      <>
        <div style={{marginLeft: 40, fontSize: 15, color: '#555', fontWeight: 600}}>Best match</div>
        <div style={{position: 'absolute', left: RESULT.x - MENU.x, top: RESULT.y - MENU.y, width: RESULT.w, height: RESULT.h, borderRadius: 8, background: hover === 'wordResult' ? '#cfdcf2' : '#dfe8f7', display: 'flex', alignItems: 'center', gap: 18, paddingLeft: 18, boxSizing: 'border-box'}}>
          <div style={{width: 46, height: 46, background: WBLUE, borderRadius: 8, color: '#fff', fontWeight: 800, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: UI}}>W</div>
          <div><div style={{fontSize: 21, fontWeight: 600, color: '#111'}}>Word</div><div style={{fontSize: 14, color: '#555'}}>App</div></div>
        </div>
        {['Wordpad', 'Word documents in Documents'].map((n, i) => <div key={n} style={{position: 'absolute', left: 58, top: 230 + i * 56, fontSize: 17, color: '#333'}}>{n}</div>)}
      </>
    ) : (
      <>
        <div style={{marginLeft: 40, fontSize: 15, color: '#333', fontWeight: 600}}>Pinned</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 18, margin: '18px 36px'}}>{[['Word', WBLUE], ['Excel', '#107C41'], ['PowerPoint', '#C43E1C'], ['Edge', '#0f7bd6'], ['Settings', '#6b6b6b'], ['Photos', '#2b88d8'], ['Mail', '#0a64ad'], ['Calculator', '#444'], ['Paint', '#e3a21a'], ['Files', '#f2c14e']].map(([n, c]) => <div key={n} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, fontSize: 13, color: '#222'}}><div style={{width: 42, height: 42, background: c, borderRadius: 8, color: '#fff', fontFamily: UI, fontWeight: 800, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n[0]}</div>{n}</div>)}</div>
      </>
    )}
  </div>
);
export const Splash = ({p}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: p}}>
    <div style={{width: 640, height: 380, background: WBLUE, boxShadow: '0 20px 60px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, fontFamily: SEGOE, color: '#fff', transform: `scale(${0.94 + 0.06 * p})`}}>
      <div style={{width: 96, height: 96, background: '#fff', color: WBLUE, borderRadius: 14, fontWeight: 900, fontSize: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: UI}}>W</div>
      <div style={{fontSize: 44, fontWeight: 300}}>Word</div>
      <div style={{fontSize: 16, opacity: 0.8}}>Starting...</div>
    </div>
  </AbsoluteFill>
);

// =============================================================== PANES
export const NAV = {search: box(16, 270, 268, 34)};
export const NavPane = ({q, results}) => (
  <div style={{position: 'absolute', left: 0, top: 218, width: 300, height: 786, background: '#fff', borderRight: '1px solid #d6d6d6', fontFamily: SEGOE}}>
    <div style={{padding: '12px 16px', fontSize: 18, color: '#222', display: 'flex'}}>Navigation<span style={{marginLeft: 'auto', fontSize: 14}}>✕</span></div>
    <div style={{position: 'absolute', left: 16, top: 52, width: 268, height: 34, border: `1.5px solid ${WBLUE}`, display: 'flex', alignItems: 'center', paddingLeft: 10, fontSize: 15}}>{q}<span style={{marginLeft: 'auto', marginRight: 10, color: '#666'}}>✕</span></div>
    <div style={{position: 'absolute', left: 16, top: 96, fontSize: 14, color: '#333'}}>{q ? `${results.length} results` : ''}</div>
    <div style={{position: 'absolute', left: 16, top: 124, display: 'flex', gap: 20, fontSize: 14}}><span>Headings</span><span>Pages</span><span style={{color: WBLUE, borderBottom: `2px solid ${WBLUE}`, fontWeight: 700}}>Results</span></div>
    {results.map((r, i) => <div key={i} style={{position: 'absolute', left: 12, top: 164 + i * 70, width: 276, padding: 8, fontSize: 13, color: '#333', background: i === 0 ? '#dde8f7' : 'transparent', boxSizing: 'border-box', lineHeight: 1.35}}>{r[0]}<b style={{background: '#ffef00'}}>{r[1]}</b>{r[2]}</div>)}
  </div>
);
export const ED = {sug: box(1574, 506, 170, 34), ignore: box(1574, 556, 120, 30)};
export const EditorPane = ({done, card}) => (
  <div style={{position: 'absolute', left: 1540, top: 218, width: 380, height: 786, background: '#fff', borderLeft: '1px solid #d6d6d6', fontFamily: SEGOE}}>
    <div style={{padding: '12px 18px', fontSize: 20, color: '#222', display: 'flex'}}>Editor<span style={{marginLeft: 'auto', fontSize: 14}}>✕</span></div>
    {!done ? <>
      <div style={{position: 'absolute', left: 18, top: 62, fontSize: 15, color: '#444'}}>{card ? card.kind : 'Grammar'}</div>
      <div style={{position: 'absolute', left: 18, top: 96, width: 344, padding: 14, boxSizing: 'border-box', border: '1px solid #ddd', borderLeft: `4px solid ${card ? '#d13438' : '#2b6cc4'}`, fontSize: 15, color: '#222', lineHeight: 1.5}}>
        <div style={{fontWeight: 700, marginBottom: 6}}>{card ? card.title : 'Subject-Verb Agreement'}</div>
        {card ? <div>&quot;{card.pre}<span style={{borderBottom: '2px wavy #d13438', textDecoration: 'underline wavy #d13438'}}>{card.bad}</span>{card.post}&quot;</div> : <div>&quot;Admission <span style={{borderBottom: '3px double #2b6cc4'}}>are</span> open for all students.&quot;</div>}
        <div style={{marginTop: 10, color: '#555', fontSize: 13}}>{card ? card.note : "It looks like the verb doesn't agree with the subject."}</div>
      </div>
      {card && <div style={{position: 'absolute', left: 18, top: ED.sug.y - 218 - 30, fontSize: 14, color: '#444'}}>Suggestions</div>}
      <div style={{position: 'absolute', left: ED.sug.x - 1540, top: ED.sug.y - 218, width: ED.sug.w, height: ED.sug.h, border: '1px solid #2b6cc4', background: '#e9f1fc', color: '#1a4f9c', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16}}>{card ? card.sug : 'is'}</div>
      <div style={{position: 'absolute', left: ED.ignore.x - 1540, top: ED.ignore.y - 218, fontSize: 14, color: '#333'}}>Ignore Once</div>
    </> : <div style={{position: 'absolute', left: 18, top: 70, width: 344, fontSize: 16, color: '#2a7a2a', display: 'flex', gap: 10, alignItems: 'center'}}><Icon n="check" s={30} />Your document is all set! No more suggestions.</div>}
  </div>
);
