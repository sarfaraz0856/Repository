
  // ===================================================================== EP03 — COVER LETTER & JOB APPLICATION
  const NS = {after: 0, ls: 1.0};
  const GREEN = '#19D3B3';
  const scrollToBlock = (t0, t1, pid, yScreen = 420) => {
    set(t0, (S, tt) => {
      const from = S.scrollAnim ? S.scrollAnim.to : S.scroll; S.scroll = from;
      const L = layoutDoc(S, tt + 99); const pl = L.blocks.find((x) => x.b.id === pid);
      const to = Math.max(0, from + (pl.y - yScreen));
      S.scrollAnim = {t0, t1, from, to};
    });
  };
  // rectangle that covers several paragraphs
  const parasRect = (ids, padX = 8) => (S, tt) => {
    const a = resolveRect('para:' + ids[0], S, tt), z = resolveRect('para:' + ids[ids.length - 1], S, tt);
    return R(a.x - padX, a.y - 2, a.w + 2 * padX, z.y + z.h - a.y + 4);
  };
  // zoom on the page so typed text is readable (cy = screen y of the area of interest)
  const docCam = (t, cy = 500, s = 1.5) => cam(t, R(380, cy - 240, 1040, 480), s);
  // type `word` at the start of a paragraph, in front of `rest`
  const typeAt0 = (t, pid, word, rest, cps = 10) => {
    const times = typingTimes(word, cps, hash(pid + word));
    times.forEach((tt, i) => set(t + tt, (S) => { blk(S, pid).text = word.slice(0, i + 1) + rest; S.sel = null; S.caret = {pid, pos: i + 1}; }));
    E.keysfx(t, times);
    return t + times[times.length - 1] + 0.06;
  };
  const enter = (t, id, where, style = {}) => { set(t, (S) => { insertBlock(S, {id, type: 'p', text: '', style: {...style}, marks: []}, where); S.caret = {pid: id}; S.sel = null; }); E.sfx.push({t, k: 'key'}); };

  // ===================================================================== INTRO (cards)
  card(0, 'hook');
  card(B('h2').s - 0.15, 'why');
  card(B('h3').s - 0.15, 'brand');
  card(B('h4').s - 0.2, 'agenda');
  card(B('w1').s - 0.2, 'what');
  chip('w1', 1, 'What is a Cover Letter?');
  card(B('st1').s - 0.2, 'structure');
  chip('st1', 2, 'Letter Format');

  // ===================================================================== 3. BLANK DOCUMENT + MARGINS
  chip('bd1', 3, 'Blank Document and Margins');
  set(B('bd1').s - 0.2, (S) => { S.screen = 'start'; S.wordOpen = true; });
  E.move(B('bd1').at(0.15), {x: 900, y: 520});
  const tBlank = W('bd1', 'क्लिक') + 0.1;
  call(B('bd1').at(0.3), tBlank + 0.1, 'BLANK DOCUMENT', 'ss:blank', {dir: 'right'});
  E.click(tBlank, 'ss:blank');
  set(tBlank + 0.25, (S) => { S.screen = 'word'; S.title = 'Document1 - Word'; S.doc.blocks = [{id: 'nm', type: 'p', text: '', style: {}, marks: []}]; S.caret = {pid: 'nm'}; });
  need('bd2', tBlank + 0.5);
  const tLay = Math.max(tBlank + 0.9, B('bd2').s + 0.3);
  tab(tLay, 'Layout');
  cam(tLay - 0.2, R(0, 50, 700, 170), 1.8);
  const tMg = Math.max(tLay + 0.7, W('bd2', 'मार्जिन्स') + 0.15);
  E.click(tMg, 'rb:margins');
  openDD(tMg + 0.05, 'margins'); checkDD(tMg + 0.05, ['mg:Normal']);
  cam(tMg + 0.1, R(10, 100, 380, 460), 1.6);
  const tNr = Math.max(tMg + 0.6, W('bd2', 'नॉर्मल') + 0.1);
  E.move(tNr, 'dd:mg:Normal');
  call(tNr + 0.1, B('bd2').e - 0.2, 'NORMAL  =  2.54 cm', 'dd:mg:Normal', {dir: 'right'});
  const tMc = Math.max(tNr + 1.2, W('bd2', 'लेटर के') + 0.5);
  E.click(tMc, 'dd:mg:Normal');
  closeDD(tMc + 0.05);
  full(tMc + 0.15);
  need('sd1', tMc + 0.4);

  // ===================================================================== 4. NAME + CONTACT
  chip('sd1', 4, 'Your Name and Contact Details');
  const tHm = Math.max(tMc + 0.5, W('sd1', 'होम') + 0.1);
  tab(tHm, 'Home');
  const tN0 = Math.max(tHm + 1.0, W('sd1', 'नाम') + 0.1);
  E.click(tN0 - 0.4, 'pagebox:', {off: [-300, -360]});
  caretAt(tN0 - 0.35, 'nm');
  let te = typeP(tN0, 'nm', 'PRIYA SHARMA', 9);
  E.move(tN0 + 0.4, {x: 1500, y: 700});
  enter(te + 0.25, 'a1', 'after:nm');                                   // Enter BEFORE formatting, so the next line stays normal
  need('sd2', te + 0.4);
  const tSN = Math.max(te + 0.6, B('sd2').s);
  selPara(tSN, tSN + 0.5, 'nm');
  cam(tSN + 0.4, R(260, 90, 760, 420), 1.5);
  const tBo = Math.max(tSN + 0.9, W('sd2', 'बोल्ड'));
  E.click(tBo, 'rb:bold'); fmt(tBo, {bold: true}); active(tBo, {bold: true});
  keys(tBo, ['Ctrl', 'B'], 1.0);
  const tSzA = Math.max(tBo + 0.8, W('sd2', 'साइज़') + 0.1);
  E.click(tSzA, 'rb:fontSize', {off: [18, 0]});
  openDD(tSzA + 0.05, 'size'); checkDD(tSzA + 0.05, ['size:11']);
  E.move(tSzA + 0.45, 'dd:size:12');
  const t16 = Math.max(tSzA + 0.95, W('sd2', 'सोलह') + 0.2);
  E.click(t16, 'dd:size:16');
  closeDD(t16 + 0.05); fmt(t16 + 0.05, {size: 16}); rv(t16 + 0.05, {fontSize: '16'});
  call(t16 + 0.1, t16 + 1.6, 'BOLD  +  FONT SIZE 16', 'rb:fontSize', {dir: 'right'});
  full(t16 + 0.9);
  need('sd3', t16 + 1.0);
  // sd3 address + contact line (typed on the line that already exists below the name)
  const tCt = Math.max(t16 + 1.3, W('sd3', 'पता') - 0.4);
  E.click(tCt - 0.35, (S, tt) => { const r = resolveRect('para:a1', S, tt); return {x: r.x + 30, y: r.y + 12}; });
  set(tCt - 0.3, (S) => { S.sel = null; S.caret = {pid: 'a1'}; S.active = {}; S.rv = {fontName: 'Calibri (Body)', fontSize: '11'}; });
  docCam(tCt - 0.25, 470);
  te = typeP(tCt, 'a1', 'Salt Lake, Kolkata, West Bengal - 700064', 24);
  te = typeSeq(te, [['a1', ''], ['a2', 'Phone: +91 98765 43210 | Email: priya.sharma@email.com', {where: 'after:a1'}], ['e0', '', {where: 'after:a2'}]], 24);
  ff(tCt, te, '⏩ 3x Speed');
  E.move(tCt + 0.5, {x: 1500, y: 720});
  need('sd4', te);
  // sd4 No Spacing
  const tSel3 = Math.max(B('sd4').s, te + 0.2);
  selParas(tSel3, tSel3 + 0.7, ['nm', 'a1', 'a2']);
  const tNS = Math.max(tSel3 + 1.1, W('sd4', 'नो') + 0.1);
  cam(tNS - 0.4, R(980, 90, 700, 140), 1.6);
  E.click(tNS, 'rb:style1');
  paraStyle(tNS + 0.05, ['nm', 'a1', 'a2'], NS);
  call(tNS, B('sd4').e + 0.2, 'NO SPACING STYLE', 'rb:style1', {dir: 'below'});
  full(B('sd4').e - 0.6);
  set(B('sd4').e + 0.1, (S) => { S.sel = null; S.caret = {pid: 'a2'}; });
  // sd5 bottom border
  const tC3 = Math.max(B('sd4').e + 0.3, B('sd5').at(0.1));
  clickText(tC3, 'a2', 20);
  const tBA = Math.max(tC3 + 0.7, W('sd5', 'बॉर्डर्स') + 0.1);
  cam(tBA - 0.5, R(640, 90, 560, 470), 1.6);
  E.click(tBA, 'rb:bordersArrow');
  openDD(tBA + 0.05, 'borders');
  E.move(tBA + 0.5, 'dd:bd:top');
  const tBB = Math.max(tBA + 1.0, W('sd5', 'बॉटम') + 0.25);
  E.click(tBB, 'dd:bd:bottom');
  closeDD(tBB + 0.05); paraStyle(tBB + 0.05, ['a2'], {bdrB: {color: '#111', w: 1.5}});
  full(tBB + 0.15);
  const tLk = Math.max(tBB + 0.5, W('sd5', 'इससे'));
  hl(tLk, B('sd5').e + 0.3, parasRect(['nm', 'a2']), {color: GREEN});
  call(tLk, B('sd5').e + 0.3, 'LETTERHEAD LOOK', 'para:a2', {dir: 'below'});
  docCam(tLk - 0.2, 480);
  E.move(tLk, {x: 1300, y: 640});
  need('dt1', tLk + 0.6);

  // ===================================================================== 5. DATE
  chip('dt1', 5, 'Insert Date Automatically');
  const tE0 = W('dt1', 'खाली') + 0.1;
  E.click(tE0, (S, tt) => { const r = resolveRect('para:e0', S, tt); return {x: r.x + 40, y: r.y + 12}; });
  caretAt(tE0, 'e0');
  const tIn = W('dt2', 'इन्सर्ट') + 0.1;
  tab(tIn, 'Insert');
  const bDT = rbR('Insert', 'dateTimeI');
  const tDT = Math.max(tIn + 0.8, W('dt2', 'डेट एंड टाइम') + 0.4);
  cam(tDT - 0.7, R(bDT.x - 300, 90, 560, 150), 1.9);
  hl(tDT - 0.5, tDT + 0.1, 'rb:dateTimeI');
  E.click(tDT, 'rb:dateTimeI');
  dlg(tDT + 0.1, 'dateTime', {dtSel: 0});
  cam(tDT + 0.15, R(640, 220, 640, 520), 1.35);
  need('dt3', tDT + 0.4);
  E.move(Math.max(tDT + 0.6, B('dt3').at(0.05)), 'dlg:dtf:1');
  const tFm = Math.max(tDT + 1.3, W('dt3', 'फ़ॉर्मेट') + 0.1);
  E.click(tFm, 'dlg:dtf:2');
  set(tFm + 0.03, (S) => { S.dlgVals = {...S.dlgVals, dtSel: 2}; });
  const tOK = Math.max(tFm + 1.0, W('dt3', 'ओके') + 0.3);
  call(tFm + 0.1, tOK, '5 January 2027', 'dlg:dtf:2', {dir: 'right'});
  E.click(tOK, 'dlg:dlgOK');
  closeDlg(tOK + 0.05);
  set(tOK + 0.06, (S) => { blk(S, 'e0').text = '5 January 2027'; S.caret = {pid: 'e0'}; });
  docCam(tOK + 0.15, 500);
  const tAj = Math.max(tOK + 0.5, W('dt3', 'आज'));
  hl(tAj, B('dt3').e + 0.3, 'word:e0:5 January 2027', {color: GREEN});
  call(tAj, B('dt3').e + 0.3, "TODAY'S DATE ✓", 'para:e0', {dir: 'below'});
  need('dt4', tAj + 0.8);
  keys(W('dt4', 'ऑल्ट'), ['Alt', 'Shift', 'D'], 1.8);
  E.move(B('dt4').at(0.2), {x: 1300, y: 680});

  // ===================================================================== 6. COMPANY ADDRESS (Shift + Enter)
  chip('rv1', 6, "Company's Address with Shift + Enter");
  full(B('rv1').s - 0.5, 0.5);
  tab(B('rv1').s + 0.2, 'Home');
  const tTo0 = B('rv1').at(0.22);
  docCam(tTo0 - 0.1, 520);
  E.click(tTo0, 'txt:e0:end');
  caretAt(tTo0, 'e0');
  const tTo = Math.max(tTo0 + 0.6, W('rv1', 'सबसे पहले') + 0.2);
  enter(tTo - 0.35, 'to1', 'after:e0', NS);
  te = typeP(tTo, 'to1', 'To,', 6);
  E.move(tTo + 0.3, {x: 1300, y: 720});
  need('rv2', te + 0.2);
  const tSE = Math.max(te + 0.4, W('rv2', 'शिफ़्ट'));
  keys(tSE, ['Shift', 'Enter'], 2.2);
  enter(tSE + 0.6, 'to2', 'after:to1', NS);
  call(tSE + 0.2, B('rv3').e + 0.2, 'SHIFT + ENTER  =  NEW LINE, NO EXTRA SPACE', {x: 960, y: 760}, {dir: 'above'});
  const tR4 = Math.max(B('rv3').e + 0.3, B('rv4').at(0.08));
  te = typeP(tR4, 'to2', 'The HR Manager,', 14);
  E.sfx.push({t: te + 0.1, k: 'key'});
  te = typeSeq(te + 0.1, [['to2', ''], ['to3', 'Sunrise Enterprises Pvt. Ltd.,', {where: 'after:to2', style: NS}], ['to4', 'Park Street, Kolkata - 700016', {where: 'after:to3'}]], 20);
  ff(tR4, te, '⏩ 2x Speed');
  hl(te + 0.2, B('rv4').e + 0.5, parasRect(['to1', 'to4']), {color: GREEN});
  need('sb1', te + 0.4);

  // ===================================================================== 7. SUBJECT
  chip('sb1', 7, 'Subject Line');
  const tSb = Math.max(te + 0.5, W('sb1', 'सब्जेक्ट') - 0.2);
  te = typeSeq(tSb, [['to4', ''], ['sub', 'Subject: Application for the post of Accounts Assistant', {where: 'after:to4'}]], 20);
  ff(tSb + 0.3, te, '⏩ 2x Speed');
  E.move(tSb + 0.4, {x: 1300, y: 760});
  enter(te + 0.25, 'gr', 'after:sub');                                   // Enter BEFORE bold/underline
  call(Math.max(te + 0.4, W('sb1', 'इसमें')), B('sb1').e + 0.2, 'WRITE THE POST NAME CLEARLY', 'para:sub', {dir: 'below'});
  need('sb2', te + 0.5);
  const tSS = Math.max(te + 0.6, B('sb2').s);
  selPara(tSS, tSS + 0.7, 'sub');
  const tB2 = Math.max(tSS + 1.1, W('sb2', 'बोल्ड'));
  cam(tB2 - 0.4, R(240, 90, 560, 130), 2.0);
  E.click(tB2, 'rb:bold'); fmt(tB2, {bold: true}); active(tB2, {bold: true});
  const tU = Math.max(tB2 + 0.8, W('sb2', 'अंडरलाइन'));
  E.click(tU, 'rb:underline'); fmt(tU, {underline: true}); active(tU, {underline: true});
  call(tU + 0.1, tU + 1.5, 'BOLD  +  UNDERLINE', 'rb:underline', {dir: 'below'});
  const tKB = Math.max(tU + 1.0, W('sb2', 'कंट्रोल बी'));
  docCam(tKB - 0.3, 560);
  keys(tKB, ['Ctrl', 'B'], 0.9);
  keys(Math.max(tKB + 1.05, W('sb2', 'कंट्रोल यू')), ['Ctrl', 'U'], 1.2);
  hl(tKB, B('sb2').e + 0.3, 'para:sub', {color: GREEN});
  set(B('sb2').e + 0.3, (S) => { S.sel = null; S.caret = {pid: 'sub'}; S.active = {}; });

  // ===================================================================== 8. GREETING
  chip('gr1', 8, 'Greeting');
  const tGr = Math.max(B('sb2').e + 0.6, W('gr1', 'डियर') - 0.4);
  E.click(tGr - 0.4, (S, tt) => { const r = resolveRect('para:gr', S, tt); return {x: r.x + 30, y: r.y + 12}; });
  caretAt(tGr - 0.35, 'gr');
  te = typeP(tGr, 'gr', 'Dear Sir/Madam,', 8);
  scrollShow(tGr - 0.3, tGr + 0.4, 240);
  call(W('gr1', 'कॉमा') - 0.3, B('gr1').e + 0.3, 'COMMA AFTER THE GREETING', 'para:gr', {dir: 'below'});
  E.move(te + 0.2, {x: 1300, y: 780});
  need('b1', te + 0.2);

  // ===================================================================== 9. BODY
  chip('b1', 9, 'Body: Three Short Paragraphs');
  docCam(B('b1').s, 620, 1.45);
  call(B('b1').at(0.3), B('b1').e, 'BODY  =  3 SHORT PARAGRAPHS', {x: 960, y: 860}, {dir: 'above'});
  const P1 = 'I am writing to apply for the post of Accounts Assistant at Sunrise Enterprises Pvt. Ltd., as advertised on your company website. I have completed my B.Com from the University of Calcutta in 2025.';
  const P2 = 'I have good knowledge of Tally Prime with GST, MS Excel and MS Word. I have also completed a three-month internship as an Accounts Assistant at ABC Traders, Kolkata, where I handled daily vouchers, bills and bank entries.';
  const P3 = 'I have attached my resume for your kind consideration. I would be grateful for an oportunity to attend an interview. Thank you for your time.';
  const body = (id, bid, prev, text, label, extra = {}) => {
    const t0 = Math.max(te + 0.3, B(bid).at(0.06));
    scrollShow(t0 - 0.2, t0 + 0.5, 190);
    const t1 = typeSeq(t0, [[prev, ''], [id, text, {where: 'after:' + prev, ...extra}]], 46);
    ff(t0 + 0.3, t1, '⏩ 4x Speed');
    E.move(t0 + 0.4, {x: 1400, y: 560});
    call(Math.min(t1 + 0.1, B(bid).e - 1.2), B(bid).e + 0.2, label, 'para:' + id, {dir: 'below'});
    return t1;
  };
  te = body('p1', 'b2', 'gr', P1, '1.  WHICH POST  +  WHERE YOU SAW THE JOB');
  need('b3', te + 0.2);
  te = body('p2', 'b3', 'p1', P2, '2.  EDUCATION, SKILLS, EXPERIENCE');
  need('b4', te + 0.2);
  te = body('p3', 'b4', 'p2', P3, '3.  RESUME ATTACHED  +  THANK YOU', {squig: [{w: 'oportunity', kind: 'spell'}]});
  need('f1', te + 0.3);

  // ===================================================================== 10. JUSTIFY + LINE SPACING
  chip('f1', 10, 'Justify and Line Spacing');
  const tSel = Math.max(te + 0.3, B('f1').s + 0.1);
  selParas(tSel, tSel + 0.9, ['p1', 'p2', 'p3']);
  const tJ = Math.max(tSel + 1.4, W('f1', 'जस्टिफ़ाई'));
  cam(tJ - 0.4, R(640, 90, 500, 130), 2.0);
  E.click(tJ, 'rb:alignJ'); paraStyle(tJ, ['p1', 'p2', 'p3'], {align: 'justify'}); active(tJ, {alignJ: true});
  call(tJ, tJ + 1.3, 'JUSTIFY', 'rb:alignJ', {dir: 'below'});
  const tKJ = Math.max(tJ + 0.9, W('f1', 'कंट्रोल'));
  docCam(tKJ - 0.2, 620, 1.45);
  keys(tKJ, ['Ctrl', 'J'], 1.2);
  need('f2', tKJ + 1.0);
  const tLS = Math.max(tKJ + 1.2, W('f2', 'लाइन') + 0.2);
  cam(tLS - 0.4, R(700, 130, 460, 420), 1.7);
  E.click(tLS, 'rb:lineSpacing');
  openDD(tLS + 0.05, 'lineSpacing');
  E.move(tLS + 0.5, 'dd:ls:1.0');
  const t115 = Math.max(tLS + 1.1, W('f2', 'फ़ाइव') + 0.1);
  E.click(t115, 'dd:ls:1.15');
  closeDD(t115 + 0.05); paraStyle(t115 + 0.05, ['p1', 'p2', 'p3'], {ls: 1.15});
  call(t115 + 0.1, t115 + 1.5, 'LINE SPACING 1.15', 'rb:lineSpacing', {dir: 'below'});
  docCam(t115 + 0.3, 620, 1.45);
  hl(t115 + 0.8, B('f2').e + 0.3, parasRect(['p1', 'p3']), {color: GREEN});
  set(B('f2').e + 0.3, (S) => { S.sel = null; S.caret = {pid: 'p3'}; S.active = {}; });
  need('cl1', t115 + 1.2);

  // ===================================================================== 11. CLOSING
  chip('cl1', 11, 'Closing and Signature');
  const tCl = Math.max(B('f2').e + 0.5, W('cl1', 'योर्स') - 0.3);
  E.click(tCl - 0.5, 'txt:p3:end');
  caretAt(tCl - 0.45, 'p3');
  scrollShow(tCl - 0.3, tCl + 0.4, 330);
  te = typeSeq(tCl - 0.25, [['p3', ''], ['cl', 'Yours faithfully,', {where: 'after:p3'}]], 9);
  E.move(tCl + 0.3, {x: 1400, y: 560});
  need('cl2', te + 0.2);
  const tSg = Math.max(te + 0.3, W('cl2', 'थोड़ी') - 0.2);
  te = typeSeq(tSg, [['cl', ''], ['s1', '', {where: 'after:cl'}], ['s2', '', {where: 'after:s1'}]], 9);
  hl(te + 0.1, W('cl2', 'नीचे') + 0.4, parasRect(['s1', 's2']), {color: GREEN});
  call(te + 0.1, W('cl2', 'नीचे') + 0.4, 'SPACE FOR SIGNATURE', 'para:s1', {dir: 'right'});
  const tNm = Math.max(te + 0.6, W('cl2', 'नीचे') + 0.5);
  enter(tNm - 0.3, 'sg', 'after:s2');
  te = typeP(tNm, 'sg', 'Priya Sharma', 9);
  need('cl3', te + 0.2);
  const tEn = Math.max(te + 0.3, W('cl3', 'एनक्लोज़र') - 0.2);
  enter(tEn - 0.3, 'en', 'after:sg');
  te = typeP(tEn, 'en', 'Enclosure:', 9);
  te = typeP(Math.max(te + 0.3, W('cl3', 'जैसे') + 0.1), 'en', ' Resume', 9);
  call(W('cl3', 'यानी'), B('cl3').e + 0.3, 'ENCLOSURE  =  WHAT YOU SEND WITH THE LETTER', 'para:en', {dir: 'above'});
  need('sp1', te + 0.3);

  // ===================================================================== 12. SPELLING
  chip('sp1', 12, 'Spelling Check with F7');
  E.move(B('sp1').at(0.1), {x: 1400, y: 520});
  const tRed = W('sp1', 'एक छोटी');
  hl(tRed, B('sp1').e + 0.3, 'word:p3:oportunity', {color: '#e3242b'});
  call(tRed, B('sp1').e + 0.3, 'RED LINE  =  SPELLING MISTAKE', 'word:p3:oportunity', {dir: 'below'});
  const tRv = W('sp2', 'रिव्यू') + 0.35;
  full(tRv - 0.7, 0.5);
  tab(tRv, 'Review');
  const tSp = Math.max(tRv + 0.8, W('sp2', 'स्पेलिंग') + 0.6);
  cam(tSp - 0.6, R(0, 90, 520, 130), 2.0);
  E.click(tSp, 'rb:spelling');
  set(tSp + 0.1, (S) => { S.pane = 'editor'; S.editorDone = false; S.editorCard = {kind: 'Spelling', title: 'Not in Dictionary', pre: 'I would be grateful for an ', bad: 'oportunity', post: ' to attend an interview.', note: 'Pick the correct spelling from the suggestions.', sug: 'opportunity'}; });
  full(tSp + 0.3);
  keys(Math.max(tSp + 0.9, W('sp2', 'एफ़')), ['F7'], 1.4);
  need('sp3', tSp + 1.2);
  cam(B('sp3').s + 0.1, R(1300, 218, 620, 420), 1.6);
  hl(B('sp3').at(0.08), W('sp3', 'सही'), R(1558, 314, 344, 156), {color: '#e3242b'});
  const tFx = Math.max(B('sp3').s + 1.4, W('sp3', 'क्लिक') + 0.1);
  E.move(W('sp3', 'सही'), 'ed:sug');
  E.click(tFx, 'ed:sug');
  set(tFx + 0.05, (S) => { const b = blk(S, 'p3'); b.text = b.text.replace('oportunity', 'opportunity'); b.squig = []; S.editorDone = true; });
  full(tFx + 0.3);
  hl(tFx + 0.7, B('sp3').e + 0.4, 'word:p3:opportunity', {color: GREEN});
  call(tFx + 0.7, B('sp3').e + 0.4, 'SPELLING FIXED ✓', 'word:p3:opportunity', {dir: 'below'});
  need('sv1', tFx + 1.6);

  // ===================================================================== 13. SAVE + PDF
  chip('sv1', 13, 'Save as Word File and PDF');
  const tCS = Math.max(tFx + 1.7, W('sv1', 'कंट्रोल'));
  set(tCS - 0.3, (S) => { S.pane = null; S.tab = 'Home'; });
  keys(tCS, ['Ctrl', 'S']);
  set(tCS + 0.35, (S) => { S.backstage = 'saveAs'; S.bsVals = {}; });
  const tBr = tCS + 1.5;
  call(tCS + 0.6, tBr + 0.1, 'BROWSE', 'bs:sa:browse', {dir: 'right'});
  E.click(tBr, 'bs:sa:browse');
  set(tBr + 0.1, (S) => { S.backstage = null; S.dlg = 'saveAs'; S.dlgVals = {fname: 'PRIYA SHARMA'}; S.dlgFolder = 'LEARN VEXA'; });
  cam(tBr + 0.2, R(380, 150, 1160, 720), 1.15);
  const tFN = Math.max(tBr + 0.8, W('sv1', 'नाम में') - 0.3);
  E.click(tFN, 'dlg:fname');
  const tFNe = dlgType(tFN + 0.35, 'fname', 'Priya Sharma Cover Letter', 11);
  const tSv = Math.max(tFNe + 0.4, B('sv1').e);
  E.click(tSv, 'dlg:dlgSave');
  set(tSv + 0.05, (S) => { S.dlg = null; S.title = 'Priya Sharma Cover Letter - Word'; });
  full(tSv + 0.1);
  call(tSv + 0.3, tSv + 2.2, 'SAVED: Priya Sharma Cover Letter.docx', R(740, 8, 440, 34), {dir: 'below'});
  need('sv2', tSv + 0.6);
  // sv2 File > Save As > Browse > PDF
  const tF = Math.max(tSv + 1.2, W('sv2', 'फ़ाइल,') - 0.1);
  E.click(tF, 'tab:File');
  set(tF + 0.1, (S) => { S.backstage = 'saveAs'; S.bsVals = {}; });
  const tSA = Math.max(tF + 0.7, W('sv2', 'सेव ऐज़'));
  E.click(tSA, 'bs:nav:Save As');
  const tBr2 = tSA + 0.8;
  E.click(tBr2, 'bs:sa:browse');
  set(tBr2 + 0.1, (S) => { S.backstage = null; S.dlg = 'saveAs'; S.dlgVals = {fname: 'Priya Sharma Cover Letter'}; S.dlgFolder = 'LEARN VEXA'; });
  cam(tBr2 + 0.2, R(380, 150, 1160, 720), 1.15);
  const tLT = Math.max(tBr2 + 0.8, W('sv2', 'टाइप') - 0.1);
  E.click(tLT, 'dlg:ftype');
  set(tLT + 0.05, (S) => { S.dd = {name: 'saveType'}; });
  cam(tLT + 0.1, R(620, 640, 600, 380), 1.5);
  const tPD = Math.max(tLT + 0.9, W('sv2', 'पीडीएफ़ चुनिए'));
  E.move(tPD - 0.5, 'dd:ft:4');
  call(tPD - 0.4, tPD + 0.7, 'PDF (*.pdf)', 'dd:ft:4', {dir: 'right'});
  E.click(tPD, 'dd:ft:4');
  set(tPD + 0.05, (S) => { S.dd = null; S.dlgVals = {...S.dlgVals, ftype: 'pdf'}; });
  cam(tPD + 0.2, R(380, 150, 1160, 720), 1.15);
  const tSv2 = tPD + 1.3;
  E.click(tSv2, 'dlg:dlgSave');
  set(tSv2 + 0.05, (S) => { S.dlg = null; S.dd = null; S.publishing = {t0: tSv2 + 0.05}; });
  full(tSv2 + 0.1);
  need('sv3', tSv2 + 1.3);
  const tPdf = Math.max(tSv2 + 1.3, B('sv3').s);
  set(tPdf, (S) => { S.screen = 'pdf'; S.pdfOpen = true; S.publishing = null; S.pdfName = 'Priya Sharma Cover Letter.pdf'; });
  call(tPdf + 0.5, B('sv3').e + 0.4, 'PDF READY ✓', {x: 250, y: 44}, {dir: 'below'});
  E.move(tPdf + 0.6, {x: 1400, y: 600});

  // ===================================================================== 14. FIND & REPLACE
  chip('fr1', 14, 'Reuse the Letter: Find and Replace');
  set(B('fr1').s - 0.1, (S) => { S.screen = 'word'; });
  scrollToBlock(B('fr1').s, B('fr1').s + 0.8, 'e0', 330);
  docCam(B('fr1').s + 0.1, 540, 1.4);
  E.move(B('fr1').at(0.15), {x: 1400, y: 820});
  const tOld = W('fr1', 'दूसरी');
  hl(tOld, B('fr1').e + 0.2, 'word:to3:Sunrise Enterprises', {color: '#F5B301'});
  hl(tOld, B('fr1').e + 0.2, 'word:p1:Sunrise Enterprises', {color: '#F5B301'});
  call(tOld, B('fr1').e + 0.2, 'COMPANY NAME  (2 PLACES)', 'word:to3:Sunrise Enterprises Pvt. Ltd.,', {dir: 'right'});
  const tH = W('fr2', 'कंट्रोल') + 0.1;
  keys(tH, ['Ctrl', 'H'], 1.4);
  dlg(tH + 0.5, 'replace', {});
  cam(tH + 0.5, R(560, 300, 800, 360), 1.5);
  need('fr3', tH + 1.0);
  const tFW = Math.max(tH + 1.3, W('fr3', 'पुरानी') - 0.3);
  E.click(tFW - 0.3, 'dlg:findWhat');
  const tFWe = dlgType(tFW, 'findWhat', 'Sunrise Enterprises', 12);
  const tRW = Math.max(tFWe + 0.5, W('fr3', 'नई') - 0.4);
  E.click(tRW - 0.3, 'dlg:replaceWith');
  const tRWe = dlgType(tRW, 'replaceWith', 'Bluestar Industries', 12);
  need('fr4', tRWe + 0.2);
  const tRA = Math.max(tRWe + 0.5, W('fr4', 'क्लिक') - 0.2);
  E.click(tRA, 'dlg:fr:replaceAll');
  set(tRA + 0.1, (S) => { S.doc.blocks.forEach((b) => { delete b.typing; if (b.type === 'p') b.text = b.text.replace(/Sunrise Enterprises/g, 'Bluestar Industries'); }); S.dlg = 'doneMsg'; S.dlgVals = {count: 2}; });
  const tOK2 = Math.max(tRA + 1.4, W('fr4', 'देखिए') - 0.1);
  E.click(tOK2, 'dlg:msgOK');
  set(tOK2 + 0.05, (S) => { S.dlg = null; S.dlgFocus = null; });
  docCam(tOK2 + 0.1, 540, 1.4);
  hl(tOK2 + 0.4, B('fr4').e + 0.4, 'word:to3:Bluestar Industries', {color: GREEN});
  hl(tOK2 + 0.4, B('fr4').e + 0.4, 'word:p1:Bluestar Industries', {color: GREEN});
  call(tOK2 + 0.5, B('fr4').e + 0.4, 'NEW COMPANY NAME ✓', 'word:to3:Bluestar Industries Pvt. Ltd.,', {dir: 'right'});
  E.move(tOK2 + 0.6, {x: 1400, y: 820});
  need('fr5', tOK2 + 1.2);
  hl(W('fr5', 'पता'), W('fr5', 'और फ़ाइल'), 'para:to4', {color: '#F5B301'});
  hl(W('fr5', 'पोस्ट'), W('fr5', 'और फ़ाइल') + 0.2, 'para:sub', {color: '#F5B301'});
  call(W('fr5', 'नए नाम') - 0.2, B('fr5').e + 0.3, 'F12  =  SAVE AS  (NEW FILE NAME)', {x: 900, y: 856}, {dir: 'above'});

  // ===================================================================== 15. JOB APPLICATION
  chip('ja1', 15, 'Job Application Format');
  call(B('ja1').at(0.12), B('ja1').e, 'JOB APPLICATION', {x: 960, y: 330}, {dir: 'below'});
  E.move(B('ja1').at(0.2), {x: 1400, y: 800});
  call(B('ja2').at(0.1), B('ja2').e + 0.1, 'SAME FORMAT  +  2 SMALL CHANGES', {x: 900, y: 856}, {dir: 'above'});
  const tDr = W('ja3', 'डियर') - 0.2;
  selWord(tDr, tDr + 0.45, 'gr', 'Dear');
  const tRs = Math.max(tDr + 1.0, W('ja3', 'रिस्पेक्टेड') - 0.2);
  te = typeAt0(tRs, 'gr', 'Respected', ' Sir/Madam,');
  set(te + 0.05, (S) => { S.caret = {pid: 'gr'}; });
  E.move(te + 0.1, {x: 1400, y: 820});
  hl(te + 0.1, B('ja3').e + 0.4, 'word:gr:Respected Sir/Madam,', {color: GREEN});
  call(te + 0.1, B('ja3').e + 0.4, 'CHANGE 1:  RESPECTED', 'word:gr:Respected Sir/Madam,', {dir: 'right'});
  need('ja4', te + 0.5);
  // ja4 enclosures list
  const tJ4 = Math.max(te + 0.6, B('ja4').s);
  scrollToBlock(tJ4, tJ4 + 0.9, 'p3', 330);
  const tEc = Math.max(tJ4 + 1.2, W('ja4', 'एनक्लोज़र्स') - 0.2);
  selPara(tEc, tEc + 0.5, 'en');
  const tE2 = tEc + 1.0;
  set(tE2 - 0.01, (S) => { blk(S, 'en').text = ''; S.sel = null; S.caret = {pid: 'en'}; });
  te = typeP(tE2, 'en', 'Enclosures:', 12);
  te = typeSeq(Math.max(te + 0.2, W('ja4', 'जैसे') - 0.2), [['en', ''], ['n1', 'Resume', {where: 'after:en', style: NS}], ['n2', 'Copy of Marksheets', {where: 'after:n1', style: NS}], ['n3', 'ID Proof', {where: 'after:n2', style: NS}]], 11);
  call(tE2 + 0.2, B('ja4').e + 0.2, 'CHANGE 2:  FULL LIST OF ENCLOSURES', 'para:en', {dir: 'above'});
  E.move(tE2 + 0.5, {x: 1400, y: 520});
  need('ja5', te + 0.3);
  const tSl = Math.max(te + 0.3, B('ja5').s);
  selParas(tSl, tSl + 0.7, ['n1', 'n2', 'n3']);
  const tNu = Math.max(tSl + 1.1, W('ja5', 'नंबरिंग') + 0.2);
  cam(tNu - 0.4, R(640, 90, 420, 140), 2.0);
  E.click(tNu, 'rb:numbering'); paraStyle(tNu, ['n1', 'n2', 'n3'], {list: 'number'}); active(tNu, {numbering: true});
  call(tNu, tNu + 1.4, 'NUMBERING', 'rb:numbering', {dir: 'below'});
  const tEk = Math.max(tNu + 1.0, W('ja5', 'एक,') - 0.2);
  docCam(tEk - 0.2, 620, 1.45);
  hl(tEk + 0.3, B('ja5').e + 0.5, parasRect(['n1', 'n3']), {color: GREEN});
  call(tEk + 0.3, B('ja5').e + 0.5, '1.  2.  3.   LIST READY ✓', 'para:n2', {dir: 'right'});
  set(B('ja5').e + 0.5, (S) => { S.sel = null; S.caret = {pid: 'n3'}; S.active = {}; });
  full(B('ja5').e + 0.6);
  need('tp1', tEk + 1.5);

  // ===================================================================== 16. TIPS / 17. RECAP
  chip('tp1', 16, 'Cover Letter Tips');
  card(B('tp1').s - 0.15, 'tips');
  chip('rc1', 17, 'Recap and Next Video');
  card(B('rc1').s - 0.1, 'recap');
  card(B('rc4').s - 0.1, 'next');
  card(B('rc5').s - 0.1, 'outro');

  if (globalThis.__NEED_ONLY) return E;
  E.finalize();
  return E;
}
