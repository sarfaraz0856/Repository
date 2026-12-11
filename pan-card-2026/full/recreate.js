// RECREATION of the PAN application screens that appear AFTER the token number.
// These screens only open after a real submission (captcha, Aadhaar OTP, payment), so they are rebuilt here
// from the applicant-side flow (same fields, in the same order) using the site's own stylesheet.
// Every recreated screen carries a visible "Recreation" label. Nothing is sent anywhere.
// Runs inside the page: window.__rc.show(name)
module.exports = () => {
  const SHOW_LABEL = false; // on-screen label removed on request (disclosure stays in the description)
  const $ = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d; };
  const esc = (s) => String(s);
  // v3: fictional details are shown clearly; only email and mobile stay blurred (they could belong to a real person)
  const B = (t) => t;
  const BL = (t) => `<span style="filter:blur(5px)">${t}</span>`;
  const sec = (t) => `<div class="tab-sub-head"><h5 class="panel-title">${t}</h5></div>`;
  const box = (inner) => `<div class="light-bg"><div class="panel-body">${inner}</div></div>`;
  const row = (...cols) => `<div class="row">${cols.join('')}</div>`;
  const col = (n, inner) => `<div class="col-sm-${n}">${inner}</div>`;
  const fld = (label, id, val = '', o = {}) => `<div class="form-group" id="${id}_g"><label class="mainlabel">${label}${o.req ? '<span class="text-danger">*</span>' : ''}</label>` +
    (o.opts ? `<select id="${id}" class="form-control">${o.opts.map((x) => `<option${x === val ? ' selected' : ''}>${x}</option>`).join('')}</select>`
      : `<input id="${id}" class="form-control" type="${o.type || 'text'}" value="${esc(val)}" autocomplete="off" ${o.ro ? 'readonly style="background:#f5f5f5' + (o.blur ? ';filter:blur(5px)' : '') + '"' : (o.blur ? 'style="filter:blur(5px)"' : '')}>`) + `</div>`;
  const rad = (name, id, label, on) => `<div style="margin:7px 0"><label style="font-size:14px;color:#333;font-weight:400;cursor:pointer"><input type="radio" name="${name}" id="${id}" ${on ? 'checked' : ''} style="margin-right:8px;transform:scale(1.2)">${label}</label></div>`;
  const chk = (id, label, on) => `<label style="font-size:14px;color:#333;font-weight:400;margin-right:26px;cursor:pointer"><input type="checkbox" id="${id}" ${on ? 'checked' : ''} style="margin-right:7px;transform:scale(1.2)">${label}</label>`;
  const btns = (...b) => `<div class="tab-sub-head"><div class="text-left">${b.map(([t, id, c]) => `<button class="btn btn-primary" type="button" id="${id}" style="margin-right:8px;${c || ''}">${t}</button>`).join('')}</div></div>`;
  const TABS = ['Guidelines', 'Personal Details', 'Contact & other details', 'AO Code', 'Document details'];
  const tabs = (a) => `<div style="display:flex;gap:0;margin-bottom:14px;border-bottom:1px solid #ddd">${TABS.map((t, i) => `<div style="padding:13px 20px;font-size:14px;color:#fff;background:${i === a ? '#FFA200' : '#00728F'};${i === a ? 'color:#222;' : ''}">${t}</div>`).join('')}</div>`;
  const msg = (t, c = '#0B7A3E') => `<div style="font-size:16px;color:${c};padding:14px 4px;line-height:1.6">${t}</div>`;
  const tbl = (rows, head) => `<table class="table table-bordered" style="background:#fff;font-size:13px;margin:8px 0 4px"><tbody>${head ? `<tr>${head.map((h) => `<th style="background:#f3efe2">${h}</th>`).join('')}</tr>` : ''}${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

  const P = {};
  P.token = () => msg(`Congratulations! Your token number <b>${B('0047 8821 93')}</b> has been successfully generated and it has been sent to the provided Email ID.`) +
    `<div style="padding:6px 4px 20px"><button class="btn btn-primary" id="tok_continue">Continue with PAN Application Form</button></div>`;

  P.mode = () => tabs(1) +
    sec('How do you want to submit your PAN application documents?') + box(
      rad('m', 'm1', '<b>Submit digitally through e-KYC &amp; e-Sign (Paperless)</b> — Aadhaar based; photo, date of birth, gender &amp; address are taken from Aadhaar') +
      rad('m', 'm2', '<b>Submit scanned images through e-Sign</b> — scan &amp; upload photo, signature and supporting documents') +
      rad('m', 'm3', '<b>Forward application documents physically</b> — send signed acknowledgement with documents by post')) +
    sec('Whether Physical PAN Card is required?') + box(
      rad('c', 'c1', 'Yes — Physical PAN card at your address + e-PAN on your email (Fees applicable)') +
      rad('c', 'c2', 'No — only e-PAN on your email (Fees applicable)') +
      `<div id="feebox" style="display:none">${tbl([['Physical PAN Card (paperless mode, Indian address)', '₹ 101'], ['e-PAN only (paperless mode)', '₹ 66']], ['Particulars', 'Fees (inclusive of taxes)'])}</div>`) +
    sec('Applicant details') + box(
      row(col(4, fld('Aadhaar Number (last 4 digits)', 'aad4', '', { req: 1 })), col(8, fld('Name as per Aadhaar', 'aadname', '', { req: 1 }))) +
      row(col(3, fld('Title', 'title', '----Please Select------', { req: 1, opts: ['----Please Select------', 'Shri', 'Smt', 'Kumari'] })), col(3, fld('Last Name / Surname', 'p_l', 'VERMA', { req: 1, ro: 1 })), col(3, fld('First Name', 'p_f', 'AMIT', { ro: 1 })), col(3, fld('Middle Name', 'p_m', 'KUMAR', { ro: 1 }))) +
      row(col(4, fld('Date of Birth (DD/MM/YYYY)', 'p_dob', '12/04/1996', { req: 1, ro: 1 })), col(8, `<div class="form-group"><label class="mainlabel">Gender<span class="text-danger">*</span></label><div style="display:flex;gap:26px">${rad('g', 'g1', 'Male')}${rad('g', 'g2', 'Female')}${rad('g', 'g3', 'Transgender')}</div></div>`)) +
      `<div class="form-group"><label class="mainlabel">Have you ever been known by any other name?</label><div style="display:flex;gap:26px">${rad('on', 'on1', 'Yes')}${rad('on', 'on2', 'No', 1)}</div></div>`) +
    sec('Details of Parents') + box(
      `<div class="form-group"><label class="mainlabel">Whether mother is a single parent and you wish to apply for PAN by furnishing the name of your mother only?</label><div style="display:flex;gap:26px">${rad('sp', 'sp1', 'Yes')}${rad('sp', 'sp2', 'No', 1)}</div></div>` +
      `<div style="font-size:14px;color:#00728F;margin:6px 0">Father's Name</div>` +
      row(col(4, fld('Last Name / Surname', 'f_l', '', { req: 1 })), col(4, fld('First Name', 'f_f')), col(4, fld('Middle Name', 'f_m'))) +
      `<div style="font-size:14px;color:#00728F;margin:6px 0">Mother's Name (optional)</div>` +
      row(col(4, fld('Last Name / Surname', 'mo_l')), col(4, fld('First Name', 'mo_f')), col(4, fld('Middle Name', 'mo_m'))) +
      `<div class="form-group"><label class="mainlabel">Select the name of either father or mother which you may like to be printed on PAN card<span class="text-danger">*</span></label><div style="display:flex;gap:26px">${rad('pp', 'pp1', "Father's Name")}${rad('pp', 'pp2', "Mother's Name")}</div></div>`) +
    btns(['Back', 'b_back'], ['Save Draft', 'b_save'], ['Next', 'b_next']);

  P.contact = () => tabs(2) +
    sec('Source of Income') + box(`<div style="line-height:2.4">${chk('si1', 'Salary')}${chk('si2', 'Income from Business / Profession')}${chk('si3', 'Income from House property')}${chk('si4', 'Capital Gains')}${chk('si5', 'Income from Other sources')}${chk('si6', 'No income')}</div>`) +
    sec('Address for Communication') + box(`<div style="display:flex;gap:26px">${rad('ac', 'ac1', 'Residence', 1)}${rad('ac', 'ac2', 'Office')}</div>`) +
    sec('Residence Address') + box(
      row(col(4, fld('Flat / Room / Door / Block No.', 'a1')), col(4, fld('Name of Premises / Building / Village', 'a2')), col(4, fld('Road / Street / Lane / Post Office', 'a3'))) +
      row(col(4, fld('Area / Locality / Taluka / Sub-Division', 'a4', '', { req: 1 })), col(4, fld('Town / City / District', 'a5', '', { req: 1 })), col(4, fld('Country', 'a6', 'INDIA', { req: 1, opts: ['INDIA'] }))) +
      row(col(4, fld('State / Union Territory', 'st', '----Please Select------', { req: 1, opts: ['----Please Select------', 'BIHAR', 'DELHI', 'MAHARASHTRA', 'UTTAR PRADESH', 'WEST BENGAL'] })), col(4, fld('PIN Code', 'pin', '', { req: 1 })))) +
    sec('Telephone Number &amp; Email ID details') + box(
      row(col(3, fld('Country code', 'cc', 'India (+91)', { req: 1, opts: ['India (+91)'] })), col(4, fld('Telephone / Mobile number', 'mob', '9876543210', { req: 1, ro: 1, blur: 1 })), col(5, fld('Email ID', 'em', 'AMIT.VERMA1996@GMAIL.COM', { req: 1, ro: 1, blur: 1 }))) +
      `<div class="form-group"><label class="mainlabel">Do you wish to appoint a Representative Assessee?</label><div style="display:flex;gap:26px">${rad('ra', 'ra1', 'Yes')}${rad('ra', 'ra2', 'No', 1)}</div></div>`) +
    btns(['Back', 'b_back'], ['Save Draft', 'b_save'], ['Next', 'b_next']);

  P.ao = () => tabs(3) +
    sec('Assessing Officer (AO Code)') + box(
      row(col(3, fld('Area Code', 'ao1', '', { req: 1, ro: 1 })), col(3, fld('AO Type', 'ao2', '', { req: 1, ro: 1 })), col(3, fld('Range Code', 'ao3', '', { req: 1, ro: 1 })), col(3, fld('AO Number', 'ao4', '', { req: 1, ro: 1 }))) +
      `<div style="font-size:13px;color:#666;margin:4px 0 10px">For help in selecting AO Code, select from the following:</div>` +
      `<div style="display:flex;gap:26px;flex-wrap:wrap">${rad('aoc', 'aoc1', 'Indian Citizens')}${rad('aoc', 'aoc2', 'NRI &amp; Foreign Citizens')}${rad('aoc', 'aoc3', 'Defence Employees')}${rad('aoc', 'aoc4', 'Government Category')}</div>` +
      `<div id="aosel" style="display:none;margin-top:10px">${row(col(4, fld('State', 'aost', '----Please Select------', { opts: ['----Please Select------', 'BIHAR', 'DELHI', 'MAHARASHTRA', 'UTTAR PRADESH', 'WEST BENGAL'] })), col(4, fld('City', 'aocity', '----Please Select------', { opts: ['----Please Select------', 'PATNA', 'GAYA', 'MUZAFFARPUR', 'BHAGALPUR'] })))}</div>` +
      `<div id="aotbl" style="display:none">${tbl([
        ['aor1', 'DC/AC, CIRCLE 1, PATNA', 'Business / profession income', 'PTN', 'C', '21', '1'],
        ['aor2', 'ITO WARD 1(1), PATNA', 'Profession income • below Rs. 10 lakh • first name A to M', 'PTN', 'W', '21', '1'],
        ['aor3', 'DC/AC CIRCLE 4, PATNA', 'Other than business income • Rs. 10 lakh and above', 'PTN', 'C', '24', '1'],
        ['aor4', 'ITO WARD 4(1), PATNA', 'Other than business income • below Rs. 10 lakh • District Patna • first name begins with A', 'PTN', 'W', '24', '1'],
      ].map(([id, d, n, ...c]) => [`<input type="radio" name="aor" id="${id}" style="transform:scale(1.2)">`, `<b>${d}</b><div style="font-size:12px;color:#777">${n}</div>`, ...c.map((x, i) => `<span id="${id}_c${i}">${x}</span>`)]), ['Select', 'Description / Additional Description', 'Area Code', 'AO Type', 'Range Code', 'AO Number'])}</div>`) +
    btns(['Back', 'b_back'], ['Save Draft', 'b_save'], ['Next', 'b_next']);

  const PS = '----Please Select------';
  const POI = [PS, 'AADHAAR Card issued by the Unique Identification Authority of India', 'Indian Passport', 'Driving licence', "Elector's photo identity card", 'Ration card having photograph of the applicant', 'Photo identity card issued by Central / State Government or PSU', 'Pensioner card having photograph of the applicant', 'CGHS / ECHS photo card', 'Transgender Identity Card', 'Certificate of identity signed by MP / MLA / Municipal Councillor / Gazetted Officer', 'Bank certificate with attested photograph'];
  const POA = [PS, 'AADHAAR Card issued by the Unique Identification Authority of India', 'Indian Passport', 'Driving licence', "Elector's photo identity card", 'Post office passbook having address of the applicant', 'Domicile certificate issued by the Government', 'Electricity bill (not more than three months old)', 'Landline telephone or broadband bill (not more than three months old)', 'Water bill (not more than three months old)', 'Consumer gas connection card or piped gas bill', 'Bank account statement (not more than three months old)', 'Credit card statement (not more than three months old)', 'Property registration document', 'Latest property tax assessment order', 'Indian Passport of the spouse', 'Employer certificate'];
  const PDOB = [PS, 'Indian Passport', 'Driving licence', "Elector's photo identity card", 'Matriculation certificate or mark sheet of recognised board', 'Birth certificate issued by municipal authority', 'Photo identity card issued by Central / State Government or PSU', 'Domicile certificate issued by the Government', 'Pension payment order', 'Marriage certificate issued by the Registrar of Marriages', 'CGHS / ECHS photo card', 'Affidavit sworn before a magistrate stating the date of birth'];
  P.docs = () => tabs(4) +
    sec('Documents submitted as proof of Identity (POI), Address (POA) and Date of Birth (DOB)') + box(
      row(col(4, fld('Proof of Identity', 'poi', PS, { req: 1, opts: POI })), col(4, fld('Proof of Address', 'poa', PS, { req: 1, opts: POA })), col(4, fld('Proof of Date of Birth', 'pdob', PS, { req: 1, opts: PDOB })))) +
    sec('Declaration') + box(
      row(col(4, fld('I / We, the applicant, in the capacity of', 'decl', '----Please Select------', { req: 1, opts: ['----Please Select------', 'HIMSELF / HERSELF', 'REPRESENTATIVE ASSESSEE'] })), col(4, fld('Place', 'place', '', { req: 1 })), col(4, fld('Date', 'ddate', '07/12/2026', { ro: 1 })))) +
    sec('Upload Photo, Signature &amp; Supporting Documents') + box(
      [['Photo', 'upP', 'JPEG, 200 DPI, 3.5 x 2.5 cm, max 50 KB'], ['Signature', 'upS', 'JPEG, 200 DPI, 2 x 4.5 cm, max 50 KB'], ['Supporting Documents', 'upD', 'PDF, max 300 KB per page']].map(([t, id, spec]) =>
        `<div style="display:flex;align-items:center;gap:14px;padding:9px 0;border-bottom:1px solid #e3dfd0"><div style="width:190px;font-size:14px;color:#333">${t}</div><button type="button" class="btn btn-default" id="${id}" style="border:1px solid #bbb;background:#fff">Choose File</button><span id="${id}_n" style="font-size:13px;color:#888;width:210px">No file chosen</span><span style="font-size:12px;color:#888">${spec}</span></div>`).join('')) +
    btns(['Back', 'b_back'], ['Save Draft', 'b_save'], ['Submit', 'b_next']);

  P.preview = () => msg('Please verify the details entered by you. If everything is correct, click <b>Proceed</b>; to change anything, click <b>Edit</b>.', '#333') +
    sec('Application summary') + box(tbl([['Application type', 'New PAN – Form No. 93 (Indian Citizen)'], ['Name', 'AMIT KUMAR VERMA'], ['Name as per Aadhaar', 'AMIT KUMAR VERMA'], ['Date of Birth', '12/04/1996'], ["Father's Name", B('RAJESH KUMAR VERMA')], ['Address', '24, SHANTI NIWAS, MAIN ROAD, RAJENDRA NAGAR, PATNA, BIHAR – 800016'], ['Mobile / Email', BL('9876543210 / AMIT.VERMA1996@GMAIL.COM')], ['AO Code', 'PTN / W / 24 / 1'], ['Proof of Identity / Address', 'AADHAAR Card'], ['Proof of Date of Birth', 'Matriculation certificate'], ['Physical PAN Card', 'Yes']])) +
    btns(['Edit', 'b_edit', 'background:#3a9d3a;border-color:#3a9d3a'], ['Proceed', 'b_next']);

  P.pay = () => sec('Mode of Payment') + box(
    rad('pm', 'pm1', 'Demand Draft') + rad('pm', 'pm2', 'Online payment (Credit Card / Debit Card / Net Banking / UPI)') +
    tbl([['Application fee', '₹ 86.00'], ['GST (18%)', '₹ 15.48'], ['e-Sign charges (incl. taxes)', '₹ 5.90'], ['<b>Total amount payable</b>', '<b>₹ 106.90</b>']], ['Particulars', 'Amount']) +
    `<div style="margin-top:10px">${chk('terms', 'I agree to the Terms of Service')}</div>`) +
    btns(['Proceed to Payment', 'b_next']);

  P.gateway = () => `<div style="max-width:760px;margin:10px auto;background:#fff;border:1px solid #ddd;border-radius:8px;overflow:hidden">
    <div style="background:#0f4c81;color:#fff;padding:14px 20px;font-size:17px;display:flex;justify-content:space-between"><span>Secure Online Payment</span><span>₹ 106.90</span></div>
    <div style="display:flex">
      <div style="flex:1;padding:8px 0">${[['UPI', 'Pay using any UPI app / QR', 'gw1'], ['Debit &amp; Credit Cards', 'Visa, Mastercard, RuPay', 'gw2'], ['Net Banking', 'All major banks', 'gw3']].map(([t, s, id]) => `<div id="${id}" style="padding:14px 20px;border-bottom:1px solid #eee"><div style="font-size:15px;color:#222">${t}</div><div style="font-size:12px;color:#888">${s}</div></div>`).join('')}</div>
      <div style="width:250px;border-left:1px solid #eee;padding:18px;text-align:center"><div style="width:150px;height:150px;margin:0 auto;background:repeating-conic-gradient(#222 0 25%,#fff 0 50%) 0 0/18px 18px;filter:blur(4px)"></div><div style="font-size:12px;color:#888;margin-top:10px">Scan QR with any UPI app</div></div>
    </div></div>`;

  P.receipt = () => sec('Payment Receipt') + box(tbl([['Transaction Status', '<b style="color:#1a9a3a">SUCCESS</b>'], ['Transaction Reference Number', B('TXN2026120700481993')], ['Amount', '₹ 106.90'], ['Token Number', B('0047882193')]])) + btns(['Continue', 'b_next']);

  P.auth = () => sec('Aadhaar Authentication') + box(
    `<div style="font-size:14px;color:#333;margin-bottom:10px">Authenticate your Aadhaar to proceed further.</div><div style="line-height:1.7">${chk('ac_ok', 'I hereby give my consent to use my Aadhaar details for the purpose of PAN application and authentication with UIDAI.')}</div>`) +
    btns(['Authenticate', 'b_next']);

  P.otp = () => sec('OTP Verification') + box(
    row(col(4, fld('Token Number', 'o1', '0047882193', { ro: 1 })), col(4, fld('Applicant Name', 'o2', 'AMIT KUMAR VERMA', { ro: 1 })), col(4, fld('Aadhaar', 'o3', 'XXXX XXXX 4521', { ro: 1 }))) +
    row(col(4, fld('Enter OTP', 'otp', '', { req: 1, type: 'password' })), col(4, `<div style="padding-top:30px;font-size:13px"><a id="regen" style="color:#1565c0;text-decoration:underline">Regenerate OTP</a></div>`))) +
    btns(['Submit', 'b_next']);

  P.esign = () => msg('Aadhaar authentication successful. Please e-Sign your application to complete the submission.', '#333') +
    `<div style="padding:4px 4px 16px"><button class="btn" id="b_esign" style="background:#FFC400;color:#222;font-weight:500">Continue with e-Sign</button></div>` +
    `<div id="esdlg" style="display:none;max-width:560px;background:#fff;border:1px solid #ccc;border-radius:6px;box-shadow:0 8px 30px rgba(0,0,0,.2);padding:20px;margin:4px">
      <div style="font-size:16px;color:#222;margin-bottom:10px">Electronic Signature Service</div>
      <div style="line-height:1.6">${chk('es_ok', 'I hereby authorize the e-Sign service provider to use my Aadhaar / Virtual ID details for e-Sign of my PAN application.')}</div>
      <div style="margin-top:12px">${fld('VID / Aadhaar', 'es_a', 'XXXX XXXX 4521', { ro: 1 })}</div>
      <div id="es_otp" style="display:none">${fld('Enter OTP', 'es_o', '', { type: 'password' })}</div>
      <button class="btn" id="es_send" style="background:#F27A12;color:#fff;margin-right:8px">Send OTP</button><button class="btn" id="es_ver" style="background:#3a9d3a;color:#fff;display:none;margin-right:8px">Verify OTP</button><button class="btn btn-default" style="border:1px solid #bbb">Cancel</button></div>`;

  P.ack = () => sec('Acknowledgement') + box(
    msg('Thank you for using the online facility for PAN application. Your application has been submitted successfully.') +
    tbl([['Acknowledgement Number (15 digits)', B('881030219876543')], ['Applicant Name', 'AMIT KUMAR VERMA'], ['Mode', 'e-Sign (paperless) — no need to send physical documents']]) +
    `<div style="font-size:13px;color:#555;margin:8px 0 12px">The acknowledgement PDF is password protected. Password = Date of Birth in <b>DDMMYYYY</b> format.</div><button class="btn btn-primary" id="b_dl">Download PDF</button>`);


  // ---- e-PAN download: screens that open only after a real Submit + OTP (rebuilt from Protean's own description of the flow) ----
  const EPAN = 'ABCPV0000F'; // fictional PAN (serial 0000 is never allotted)
  P.ep_details = () => box(
    `<div style="font-size:15px;color:#333;margin-bottom:10px">Please verify the details and select the mode to receive the One Time Password (OTP).</div>` +
    `<table class="table table-bordered" style="background:#fff;font-size:14px;margin:8px 0 14px;max-width:640px"><tbody>
      <tr id="ep_pan"><th style="background:#f3efe2;width:230px">PAN</th><td>${EPAN}</td></tr>
      <tr id="ep_mob"><th style="background:#f3efe2">Mobile Number</th><td>98XXXXXX10</td></tr>
      <tr id="ep_em"><th style="background:#f3efe2">E-mail ID</th><td>amXXXXXXXXXX96@gmail.com</td></tr></tbody></table>` +
    `<div id="ep_modes" style="display:inline-block;padding:2px 14px 2px 2px"><div class="mainlabel" style="font-size:14px;color:#333;margin-bottom:2px">Select any one option to receive the OTP<span class="text-danger">*</span></div>` +
    `<div style="display:flex;gap:34px">${rad('om', 'om1', 'E-mail ID')}${rad('om', 'om2', 'Mobile Number')}${rad('om', 'om3', 'Both')}</div></div>` +
    `<div style="margin:12px 0 4px;line-height:1.6;max-width:600px">${chk('ep_decl', 'I hereby declare that the mobile number and e-mail ID shown above belong to me, and I agree to receive the OTP on the selected option.')}</div>`) +
    btns(['Generate OTP', 'b_next']);

  P.ep_otp = () => box(
    `<div><div id="ep_sent" style="display:inline-block;max-width:560px;font-size:15px;color:#0B7A3E;margin-bottom:14px;line-height:1.5">OTP has been sent to your mobile number 98XXXXXX10 and e-mail ID amXXXXXXXXXX96@gmail.com.</div></div>` +
    row(col(4, fld('PAN', 'eo1', EPAN, { ro: 1 })), col(4, fld('Enter OTP', 'otp', '', { req: 1, type: 'password' })))) +
    btns(['Validate', 'b_next']);

  P.ep_dl = () => box(
    msg('OTP validated successfully. Your e-PAN card is ready.') +
    `<table class="table table-bordered" style="background:#fff;font-size:14px;margin:4px 0 14px;max-width:640px"><tbody>
      <tr><th style="background:#f3efe2;width:230px">PAN</th><td>${EPAN}</td></tr>
      <tr><th style="background:#f3efe2">Charges</th><td>Free of cost (PAN allotted within last 30 days)</td></tr></tbody></table>` +
    `<button class="btn btn-primary" id="b_dl">Download PDF</button>` +
    `<div id="ep_mail" style="visibility:hidden;font-size:14px;color:#333;margin-top:16px;padding:10px 14px;background:#fff;border:1px solid #d8d2bd;border-radius:4px;max-width:640px">e-PAN card has also been sent to the e-mail ID registered in your PAN application: <b>amXXXXXXXXXX96@gmail.com</b></div>`);

  P.ep_pay = () => box(
    `<div id="ep_note" style="font-size:15px;color:#333;margin-bottom:10px;max-width:640px;line-height:1.5">PAN was allotted / changes in PAN data were confirmed by ITD prior to 30 days. Charges are applicable to get the e-PAN card.</div>` +
    `<div style="max-width:640px" id="ep_fee">${tbl([['e-PAN card charges', '₹ 7.00'], ['GST (18%)', '₹ 1.26'], ['<b>Total amount payable (inclusive of taxes)</b>', '<b>₹ 8.26</b>']], ['Particulars', 'Amount'])}</div>` +
    `<div id="ep_pm" style="display:flex;gap:12px;margin:12px 0 4px;max-width:640px">${[['UPI', 'Any UPI app'], ['Debit / Credit Card', 'Visa, Mastercard, RuPay'], ['Net Banking', 'All major banks']].map(([t, s2]) => `<div style="flex:1;background:#fff;border:1px solid #d8d2bd;border-radius:4px;padding:10px 14px"><div style="font-size:14px;color:#222">${t}</div><div style="font-size:12px;color:#888">${s2}</div></div>`).join('')}</div>`) +
    btns(['Continue with paid e-PAN download facility', 'b_next']);

  // ---- PAN change / correction request (form PAN CR-01): screens that open only after the token number ----
  // Rebuilt from the official form PAN CR-01 (same items, same order, a tick box on the left of every item).
  const CTABS = ['Guidelines', 'Personal Details', 'Contact & other details', 'Document details'];
  const ctabs = (a) => `<div style="display:flex;gap:0;margin-bottom:14px;border-bottom:1px solid #ddd">${CTABS.map((t, i) => `<div style="padding:13px 20px;font-size:14px;color:#fff;background:${i === a ? '#FFA200' : '#00728F'};${i === a ? 'color:#222;' : ''}">${t}</div>`).join('')}</div>`;
  const tick = (id, inner, on) => `<div id="${id}_row" style="display:flex;gap:6px;align-items:flex-start;padding:8px 0 2px;border-bottom:1px solid #e3dfd0"><div style="width:52px;padding-top:27px;text-align:center"><span id="${id}_b" style="display:inline-block;padding:5px 8px 2px"><input type="checkbox" id="${id}" ${on ? 'checked' : ''} style="transform:scale(1.55);cursor:pointer"></span></div><div style="flex:1">${inner}</div></div>`;
  const tickHead = `<div style="display:flex;gap:6px;font-size:12px;color:#666;padding:0 0 4px;border-bottom:1px solid #e3dfd0"><div id="tk_head" style="width:52px;text-align:center;line-height:1.2">Tick<br>Box</div><div style="flex:1;padding-top:7px">Select the box on the left of the detail in which change / correction is required</div></div>`;
  const radrow = (label, items, req) => `<div class="form-group"><label class="mainlabel">${label}${req ? '<span class="text-danger">*</span>' : ''}</label><div style="display:flex;gap:26px">${items.join('')}</div></div>`;
  const CRPAN = 'ABCPV0000F';

  P.cr_mode = () => ctabs(1) +
    sec('How do you want to submit your PAN application documents?') + box(
      `<div id="cr_modes">` +
      rad('m', 'm1', '<b>Submit digitally through e-KYC &amp; e-Sign (Paperless)</b> — Aadhaar based') +
      rad('m', 'm2', '<b>Submit scanned images through e-Sign</b> — scan &amp; upload photo, signature and supporting documents') +
      rad('m', 'm3', '<b>Submit scanned images through Digital Signature Certificate (DSC)</b> — for applicants who hold a DSC') +
      rad('m', 'm4', '<b>Forward application documents physically</b> — send signed acknowledgement with photographs and documents by post') + `</div>`) +
    sec('Whether Physical PAN Card is required?') + box(
      `<div id="cr_card">` + rad('c', 'c1', 'Yes — Physical PAN card at your address + e-PAN on your email (Fees applicable)') +
      rad('c', 'c2', 'No — only e-PAN on your email (Fees applicable)') + `</div>`) +
    btns(['Back', 'b_back'], ['Save Draft', 'b_save'], ['Next', 'b_next']);

  P.cr_form = () => ctabs(1) +
    sec('Permanent Account Number (PAN) &amp; Aadhaar') + box(
      row(col(4, fld('Permanent Account Number (PAN)', 'c_pan', CRPAN, { req: 1, ro: 1 })), col(4, fld('Aadhaar Number', 'c_aad', '', { req: 1 })))) +
    sec('Personal Information') + box(tickHead +
      tick('tk_name', row(col(3, fld('Title', 'title', 'Shri', { req: 1, opts: ['Shri', 'Smt', 'Kumari'] })), col(3, fld('Last Name / Surname', 'p_l', 'VERMA', { req: 1 })), col(3, fld('First Name', 'p_f', 'AMIT')), col(3, fld('Middle Name', 'p_m', 'KUMAR')))) +
      tick('tk_aname', row(col(9, fld('Name as per Aadhaar', 'c_aname', '', { req: 1 })))) +
      tick('tk_gen', radrow('Gender', [rad('g', 'g1', 'Male'), rad('g', 'g2', 'Female'), rad('g', 'g3', 'Transgender')], 1)) +
      tick('tk_dob', row(col(4, fld('Date of Birth (DD/MM/YYYY)', 'p_dob', '12/04/1996', { req: 1 }))))) +
    sec('Details of Parents') + box(
      tick('tk_fa', `<div style="font-size:14px;color:#00728F;margin:2px 0 4px">Father's Name</div>` + row(col(4, fld('Last Name / Surname', 'f_l', '', { req: 1 })), col(4, fld('First Name', 'f_f')), col(4, fld('Middle Name', 'f_m')))) +
      tick('tk_mo', `<div style="font-size:14px;color:#00728F;margin:2px 0 4px">Mother's Name (optional)</div>` + row(col(4, fld('Last Name / Surname', 'mo_l')), col(4, fld('First Name', 'mo_f')), col(4, fld('Middle Name', 'mo_m')))) +
      `<div id="cr_print" style="padding:10px 0 0 58px">${radrow('Name of parent to be printed on the PAN card', [rad('pp', 'pp1', "Father's Name"), rad('pp', 'pp2', "Mother's Name")], 1)}</div>`) +
    btns(['Back', 'b_back'], ['Save Draft', 'b_save'], ['Next', 'b_next']);

  P.cr_addr = () => ctabs(2) +
    sec('Address for Communication') + box(
      tick('tk_addr', `<div id="cr_addr_in">` + `<div style="display:flex;gap:26px">${rad('ac', 'ac1', 'Residence', 1)}${rad('ac', 'ac2', 'Office')}</div>` +
        row(col(4, fld('Flat / Door / Building', 'a1', '', { req: 1 })), col(4, fld('Road / Street / Block / Sector', 'a2')), col(4, fld('Post Office', 'a3'))) +
        row(col(4, fld('Area / Locality / Town / City', 'a4', '', { req: 1 })), col(4, fld('District', 'a5', '', { req: 1 })), col(4, fld('State / Union Territory', 'st', '----Please Select------', { req: 1, opts: ['----Please Select------', 'BIHAR', 'DELHI', 'MAHARASHTRA', 'UTTAR PRADESH', 'WEST BENGAL'] }))) +
        row(col(4, fld('Country / Region', 'a6', 'INDIA', { req: 1, opts: ['INDIA'] })), col(4, fld('PIN / ZIP Code', 'pin', '', { req: 1 }))) + `</div>`, 1)) +
    sec('Contact Details') + box(
      tick('tk_con', row(col(3, fld('Country code', 'cc', 'India (+91)', { req: 1, opts: ['India (+91)'] })), col(4, fld('Mobile Number', 'mob', '9876543210', { req: 1, ro: 1, blur: 1 })), col(5, fld('Email ID', 'em', 'AMIT.VERMA1996@GMAIL.COM', { req: 1, ro: 1, blur: 1 }))))) +
    btns(['Back', 'b_back'], ['Save Draft', 'b_save'], ['Next', 'b_next']);

  const PPAN = [PS, 'Copy of PAN card', 'Copy of intimation letter issued by the Income Tax Department in lieu of PAN card'];
  const PCHG = [PS, 'Proof of identity containing corrected data (spelling correction / expansion of initials)', 'Marriage certificate', 'Marriage invitation card', "Publication of name-change in official gazette", 'Certificate from a gazetted officer stating name change', "Copy of passport showing husband's name", 'Document issued by competent authority containing the correct date of birth'];
  P.cr_docs = () => ctabs(3) +
    sec('Documents submitted as Proof of Identity, Proof of Address, Proof of Date of Birth, Proof of Change &amp; Copy of PAN') + box(
      `<div id="cr_proofs">` + row(col(4, fld('Proof of Identity', 'poi', PS, { req: 1, opts: POI })), col(4, fld('Proof of Address', 'poa', PS, { req: 1, opts: POA })), col(4, fld('Proof of Date of Birth', 'pdob', PS, { req: 1, opts: PDOB }))) +
      row(col(6, fld('Documentary proof in support of changes requested', 'pchg', PS, { opts: PCHG })), col(6, fld('Proof of PAN', 'ppan', PS, { req: 1, opts: PPAN }))) + `</div>`) +
    sec('Upload Photo, Signature &amp; Supporting Documents') + box(
      `<div id="cr_up">` + [['Photo', 'upP', 'JPEG, 200 DPI, max 50 KB'], ['Signature', 'upS', 'JPEG, 200 DPI, max 50 KB'], ['Supporting Documents', 'upD', 'PDF, max 300 KB per page']].map(([t, id, spec]) =>
        `<div id="${id}_row" style="display:flex;align-items:center;gap:14px;padding:9px 0;border-bottom:1px solid #e3dfd0"><div style="width:190px;font-size:14px;color:#333">${t}</div><button type="button" class="btn btn-default" id="${id}" style="border:1px solid #bbb;background:#fff">Choose File</button><span id="${id}_n" style="font-size:13px;color:#888;width:210px">No file chosen</span><span style="font-size:12px;color:#888">${spec}</span></div>`).join('') + `</div>`) +
    btns(['Back', 'b_back'], ['Save Draft', 'b_save'], ['Submit', 'b_next']);

  P.cr_preview = () => msg('Please verify the details entered by you. If everything is correct, click <b>Proceed</b>; to change anything, click <b>Edit</b>.', '#333') +
    sec('Application summary') + box(`<div id="cr_sum">` + tbl([['Application type', 'Changes or Correction in existing PAN Data'], ['PAN', CRPAN], ['Change / correction requested in', 'Name, Date of Birth'], ['Name', 'AMIT KUMAR VERMA'], ['Date of Birth', '12/04/1996'], ["Father's Name", 'RAJESH KUMAR VERMA'], ['Address for Communication', '24, SHANTI NIWAS, ROAD NO. 6, NEAR CITY PARK, RAJENDRA NAGAR, PATNA, BIHAR – 800016'], ['Mobile / Email', BL('9876543210 / AMIT.VERMA1996@GMAIL.COM')], ['Physical PAN Card', 'Yes']]) + `</div>`) +
    btns(['Edit', 'b_edit', 'background:#3a9d3a;border-color:#3a9d3a'], ['Proceed', 'b_next']);

  P.cr_pay = () => sec('Mode of Payment') + box(
    `<div id="cr_pm">` + rad('pm', 'pm2', 'Online payment — Credit Card / Debit Card / Net Banking') + `</div>` +
    `<div id="cr_fee" style="max-width:640px">${tbl([['Physical PAN Card – paperless mode (Indian communication address)', '₹ 101'], ['<b>Total amount payable (inclusive of taxes)</b>', '<b>₹ 101</b>']], ['Particulars', 'Amount'])}</div>` +
    `<div style="margin-top:10px">${chk('terms', 'I agree to the Terms of Service')}</div>`) +
    btns(['Proceed to Payment', 'b_next']);

  P.cr_ack = () => sec('Acknowledgement') + box(
    msg('Thank you for using the online facility for PAN application. Your request for changes or correction in PAN data has been submitted successfully.') +
    `<div id="cr_ackt" style="max-width:720px">` + tbl([['Acknowledgement Number (15 digits)', `<b id="cr_ackn" style="font-size:16px;letter-spacing:.5px">881030219876543</b>`], ['PAN', CRPAN], ['Applicant Name', 'AMIT KUMAR VERMA'], ['Acknowledgement receipt', '<span id="cr_ackm">PDF sent to your Email ID</span>'], ['Mode', '<span id="cr_ackp">e-Sign (paperless) — no need to send physical documents</span>']]) + `</div>` +
    `<div style="padding:8px 0 4px"><button class="btn btn-primary" id="b_dl">Download PDF</button></div>`);

  // ---- Reprint of PAN card: the screens that open only after a real Submit (captcha + OTP + payment).
  // Rebuilt from Protean's own reprint page and from "Guidelines for reprint of PAN card through separate online
  // link" (same steps, same order). No OTP is ever requested and no payment is ever made.
  P.rp_otp = () => box(
    `<div style="font-size:15px;color:#333;margin-bottom:10px">Please verify the details below and select the mode on which you want to receive the One Time Password (OTP).</div>` +
    `<table class="table table-bordered" style="background:#fff;font-size:14px;margin:8px 0 14px;max-width:660px"><tbody>
      <tr id="rp_pan"><th style="background:#f3efe2;width:280px">PAN</th><td>${EPAN}</td></tr>
      <tr id="rp_nm"><th style="background:#f3efe2">Applicant Name</th><td>AMIT KUMAR VERMA</td></tr>
      <tr id="rp_mob"><th style="background:#f3efe2">Mobile Number (as per ITD records)</th><td>98XXXXXX10</td></tr>
      <tr id="rp_em"><th style="background:#f3efe2">E-mail ID (as per ITD records)</th><td>amXXXXXXXXXX96@gmail.com</td></tr></tbody></table>` +
    `<div id="rp_modes" style="display:inline-block;padding:2px 14px 2px 2px"><div class="mainlabel" style="font-size:14px;color:#333;margin-bottom:2px">Select any one option to receive the OTP<span class="text-danger">*</span></div>` +
    `<div style="display:flex;gap:34px">${rad('om', 'om1', 'E-mail ID')}${rad('om', 'om2', 'Mobile Number')}${rad('om', 'om3', 'Both')}</div></div>` +
    `<div id="rp_note" style="font-size:14px;color:#9a2222;background:#fff;border:1px solid #e0c3c3;border-radius:4px;padding:10px 14px;margin:12px 0 4px;max-width:660px;line-height:1.5">Mobile number / e-mail ID must be available in the PAN database of the Income Tax Department. If neither is available, this facility cannot be used &mdash; a change request has to be made in the PAN data.</div>` +
    `<div style="margin:10px 0 4px;line-height:1.6;max-width:660px">${chk('rp_decl', 'I hereby declare that the mobile number and e-mail ID shown above belong to me, and I agree to receive the OTP on the selected option.')}</div>`) +
    btns(['Generate OTP', 'b_next']);

  P.rp_otp2 = () => box(
    `<div><div id="rp_sent" style="display:inline-block;max-width:580px;font-size:15px;color:#0B7A3E;margin-bottom:14px;line-height:1.5">OTP has been sent to your mobile number 98XXXXXX10 and e-mail ID amXXXXXXXXXX96@gmail.com. The OTP is valid for 10 minutes.</div></div>` +
    row(col(4, fld('PAN', 'ro1', EPAN, { ro: 1 })), col(4, fld('Enter OTP', 'otp', '', { req: 1, type: 'password' })))) +
    btns(['Validate', 'b_next']);

  P.rp_pay = () => box(
    `<div id="rp_pnote" style="font-size:15px;color:#333;margin-bottom:10px;max-width:660px;line-height:1.5">OTP validated successfully. Your communication address as per the latest records of the Income Tax Department is an Indian address.</div>` +
    `<div style="max-width:660px" id="rp_fee">${tbl([['Reprint of PAN card &mdash; dispatch within India', '&#8377; 50.00'], ['<b>Total amount payable (inclusive of taxes)</b>', '<b>&#8377; 50.00</b>']], ['Particulars', 'Amount'])}</div>` +
    `<div id="rp_pm" style="display:flex;gap:12px;margin:12px 0 4px;max-width:660px">${[['Debit Card', 'Visa, Mastercard, RuPay'], ['Credit Card', 'Visa, Mastercard, RuPay'], ['Net Banking', 'All major banks']].map(([t, s2]) => `<div style="flex:1;background:#fff;border:1px solid #d8d2bd;border-radius:4px;padding:10px 14px"><div style="font-size:14px;color:#222">${t}</div><div style="font-size:12px;color:#888">${s2}</div></div>`).join('')}</div>` +
    `<div style="margin-top:10px">${chk('terms', 'I agree to the Terms of Service')}</div>`) +
    btns(['Proceed to Payment', 'b_next']);

  P.rp_ack = () => sec('Acknowledgement') + box(
    msg('Your request for reprint of PAN card has been registered successfully. The PAN card will be dispatched to the communication address available with the Income Tax Department.') +
    `<div id="rp_ackt" style="max-width:720px">` + tbl([['Acknowledgement Number', `<b id="rp_ackn" style="font-size:16px;letter-spacing:.5px">881030247715208</b>`], ['PAN', EPAN], ['Applicant Name', 'AMIT KUMAR VERMA'], ['Amount Paid', '&#8377; 50.00'], ['e-PAN card', '<span id="rp_ackm">will be sent to the e-mail ID available in the PAN records: amXXXXXXXXXX96@gmail.com</span>']]) + `</div>` +
    `<div style="padding:8px 0 4px"><button class="btn btn-primary" id="b_dl">Download Receipt</button></div>`);

  const TITLES = { token: 'Online PAN application', gateway: 'Payment', receipt: 'Online PAN application', ep_details: 'Get e-PAN Card', ep_otp: 'Get e-PAN Card', ep_dl: 'Get e-PAN Card', ep_pay: 'Get e-PAN Card', rp_otp: 'Request for Reprint of PAN Card', rp_otp2: 'Request for Reprint of PAN Card', rp_pay: 'Request for Reprint of PAN Card', rp_ack: 'Request for Reprint of PAN Card' };
  window.__rc = {
    show(name) {
      const host = document.querySelector('.tabbable') || document.querySelector('.panel-body-');
      this.close();
      host.innerHTML = P[name]();
      host.style.fontFamily = 'Roboto, "Helvetica Neue", Helvetica, Arial, sans-serif';
      document.querySelectorAll('.page-header-content center, .scroll-notice').forEach((e) => (e.style.display = 'none'));
      // hide the registration-page notes that sit between the title and the form
      const pc = document.querySelector('.panel.panel-flat');
      if (pc) for (const k of [...pc.parentElement.children]) if (k !== pc) k.style.display = 'none';
      // hide the registration-page notes (they belong to the first page only)
      for (const el of document.querySelectorAll('p, font, div, center, span')) {
        if (el.closest('.tabbable') || el.id === 'ov' || el.closest('#ov')) continue;
        const t = (el.textContent || '').trim();
        if ((t.startsWith('If Name as per Aadhaar contains initials') || t.startsWith('As per ITD guidelines')) && t.length < 700) el.style.display = 'none';
      }
      const h = document.querySelector('.page-title h1 span'); if (h) h.textContent = TITLES[name] || 'Online PAN application';
      window.scrollTo(0, 0);
      if (SHOW_LABEL && !document.getElementById('rc-label')) {
        const l = document.createElement('div'); l.id = 'rc-label';
        l.style.cssText = 'position:fixed;right:12px;top:54px;z-index:2147483647;background:rgba(10,26,51,.88);color:#fff;font:600 12.5px Inter,Arial,sans-serif;padding:5px 10px;border-radius:6px;letter-spacing:.4px';
        l.textContent = 'RECREATION • asli site par aisa hi page milta hai';
        document.body.appendChild(l);
      }
    },
    open(id) {
      this.close();
      const sl = document.getElementById(id); const r = sl.getBoundingClientRect();
      const d = document.createElement('div'); d.id = 'rc-list';
      d.style.cssText = `position:absolute;left:${r.left + window.scrollX}px;top:${r.bottom + window.scrollY}px;min-width:${Math.max(r.width, 300)}px;background:#fff;border:1px solid #767676;box-shadow:0 4px 14px rgba(0,0,0,.25);z-index:2147483000;font:13px Roboto,Arial,sans-serif;color:#111`;
      d.innerHTML = [...sl.options].map((o, i) => `<div id="${id}_o${i}" style="padding:2px 10px;white-space:nowrap;${i === sl.selectedIndex ? 'background:#1967d2;color:#fff' : ''}">${o.text}</div>`).join('');
      document.body.appendChild(d);
      const q = d.getBoundingClientRect(); // keep the open list inside the window, like a real browser does
      if (q.right > innerWidth - 8) d.style.left = (r.left + window.scrollX - (q.right - innerWidth + 8)) + 'px';
      if (q.bottom > innerHeight - 8) d.style.top = Math.max(window.scrollY + 50, r.bottom + window.scrollY - (q.bottom - innerHeight + 8)) + 'px';
    },
    hover(id, i) { const d = document.getElementById('rc-list'); if (!d) return; [...d.children].forEach((c, k) => { c.style.background = k === i ? '#1967d2' : ''; c.style.color = k === i ? '#fff' : ''; }); },
    pick(id, i) { document.getElementById(id).selectedIndex = i; this.close(); },
    close() { const d = document.getElementById('rc-list'); if (d) d.remove(); },
    file(id, name) { const n = document.getElementById(id + '_n'); n.innerHTML = name + ' <b style="color:#1a9a3a">✔ Uploaded</b>'; n.style.color = '#333'; },
    set(id, v) { const e = document.getElementById(id); e.value = v; },
    showEl(id, d = 'block') { document.getElementById(id).style.display = d; },
    vis(id) { document.getElementById(id).style.visibility = 'visible'; },
    // browser-style "download finished" bubble under the address bar
    dlDone(name) {
      const d = document.createElement('div'); d.id = 'rc-dl';
      d.style.cssText = 'position:fixed;right:14px;top:50px;z-index:2147483000;background:#fff;border:1px solid #dadce0;border-radius:10px;box-shadow:0 6px 22px rgba(0,0,0,.22);padding:12px 16px;display:flex;gap:12px;align-items:center;font:13px Roboto,Arial,sans-serif;color:#202124';
      d.innerHTML = `<div style="width:30px;height:38px;border-radius:4px;background:#E53935;color:#fff;font:700 10px Arial;display:flex;align-items:flex-end;justify-content:center;padding-bottom:5px">PDF</div><div><div style="font-size:14px">${name}</div><div style="font-size:12px;color:#5f6368;margin-top:2px">Download complete</div></div>`;
      document.body.appendChild(d);
    },
  };
};
