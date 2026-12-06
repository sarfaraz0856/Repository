// Steps after the token, shown on Protean's official Guidelines / Instructions pages
// (the online form itself only opens after a real submission, which this project never does).
const s = (L, i, off = 0) => L[i].start + off;
const e = (L, i, off = 0) => L[i].end + off;
const G = 'https://tinpan.proteantech.in/services/pan/form-form_93-form_94.html';
const I = 'https://tinpan.proteantech.in/services/pan/instructions-form_93-form_94.html';
const INTRO = 'https://tinpan.proteantech.in/services/pan/pan-introduction.html';
// Widen + enlarge only the site's content column (hide side columns) so the text is easy to read. Overlay is untouched.
const prep = async (p) => {
  for (const t of ['text=STEPS FOR ONLINE APPLICATION', 'text=Guidelines for Filling Form 93']) {
    const l = p.locator(t).first();
    if (await l.count()) {
      await l.evaluate((el) => {
        const col = el.closest('[class*="col-"]'); if (!col) return;
        for (const sib of col.parentElement.children) if (sib !== col) sib.style.display = 'none';
        col.style.width = '100%'; col.style.maxWidth = '100%'; col.style.flex = '0 0 100%'; col.style.zoom = 1.25;
      });
    }
  }
};

module.exports = {
  F: (L) => ({
    url: G,
    prep,
    hover: false,
    steps: [{ at: 0.2, v: ['STEP 7', 'Token ke baad ka form'] }],
    actions: [{ at: s(L, 4, -0.25), goto: I }],
    scrolls: [
      { a: 0.3, z: 1.2, sel: 'text=STEPS FOR ONLINE APPLICATION', frac: 0.35 },
      { a: s(L, 1, 0), z: s(L, 1, 0.7), sel: 'text=Applicant can select any one of the four options', frac: 0.4 },
      { a: s(L, 2, 0), z: s(L, 2, 1.0), sel: 'text=there is no need to send physical documents', frac: 0.4 },
      { a: s(L, 3, 0), z: s(L, 3, 1.0), sel: 'text=If Physical PAN Card is required', frac: 0.4 },
      { a: s(L, 4, 0.1), z: s(L, 4, 0.9), sel: 'text=Guidelines for Filling Form 93', frac: 0.35 },
      { a: s(L, 4, 2.2), z: s(L, 4, 3.0), sel: 'text=5. Residence Address', frac: 0.35 },
      { a: s(L, 5, 0), z: s(L, 5, 0.8), sel: 'text=16. AO Details', frac: 0.4 },
    ],
    hl: [
      { a: 1.2, z: e(L, 0, 0.2), sel: 'li:has-text("A token number will be generated")' },
      { a: s(L, 1, 0.7), z: e(L, 1, 0.3), sel: 'li:has-text("Applicant can select any one of the four options")' },
      { a: s(L, 2, 1.0), z: e(L, 2, 0.3), sel: 'p:has-text("there is no need to send physical documents")', color: '#0B7A3E' },
      { a: s(L, 3, 1.0), z: e(L, 3, 0.3), sel: 'text=If Physical PAN Card is required' },
      { a: s(L, 4, 0.9), z: s(L, 4, 2.2), sel: 'text=1. Name & Name as per Aadhaar', color: '#0B7A3E' },
      { a: s(L, 4, 3.0), z: e(L, 4, 0.3), sel: ['text=5. Residence Address', 'text=10. Contact Details'], color: '#0B7A3E' },
      { a: s(L, 5, 0.8), z: e(L, 5, 0.5), sel: 'text=16. AO Details' },
    ],
    calls: [
      { a: 1.5, z: e(L, 0, 0.2), sel: 'li:has-text("A token number will be generated")', pos: 'below', ox: 40, cls: 'b', html: 'Official Guidelines page<small>Token ke baad form mein yahi steps aate hain</small>' },
      { a: s(L, 1, 0.9), z: e(L, 1, 0.3), sel: 'li:has-text("Applicant can select any one of the four options")', pos: 'below', ox: 40, html: '4 options<small>e-KYC & e-Sign • e-Sign (scanned) • DSC (scanned) • Physical</small>' },
      { a: s(L, 2, 1.2), z: e(L, 2, 0.3), sel: 'p:has-text("there is no need to send physical documents")', pos: 'below', ox: 40, cls: 'g', html: 'e-KYC & e-Sign = Paperless<small>Koi kaagaz bhejna nahi padta</small>' },
      { a: s(L, 3, 1.2), z: e(L, 3, 0.3), sel: 'text=If Physical PAN Card is required', pos: 'below', ox: 40, cls: 'b', html: 'Physical PAN Card ya sirf e-PAN<small>Form mein ye option chunna hota hai</small>' },
      { a: s(L, 4, 1.0), z: s(L, 4, 2.2), sel: 'text=1. Name & Name as per Aadhaar', pos: 'below', ox: 40, cls: 'g', html: 'Naam + Name as per Aadhaar' },
      { a: s(L, 4, 3.1), z: e(L, 4, 0.3), sel: 'text=10. Contact Details', pos: 'above', ox: 420, cls: 'g', html: 'Address + Contact Details' },
      { a: s(L, 5, 1.0), z: e(L, 5, 0.5), sel: 'text=16. AO Details', pos: 'below', ox: 40, html: 'AO Details<small>Area Code • AO Type • Range Code • AO Number</small>' },
    ],
    cursor: [
      { at: 1.2, sel: 'li:has-text("A token number will be generated")', dx: 200 },
      { at: s(L, 1, 0.6), sel: 'li:has-text("Applicant can select any one of the four options")', dx: 200 },
      { at: s(L, 2, 1.0), sel: 'p:has-text("there is no need to send physical documents")', dx: 200 },
      { at: s(L, 3, 1.0), sel: 'text=If Physical PAN Card is required', dx: 120 },
      { at: s(L, 4, 0.9), sel: 'text=1. Name & Name as per Aadhaar', dx: 200 },
      { at: s(L, 4, 3.0), sel: 'text=10. Contact Details', dx: 200 },
      { at: s(L, 5, 0.8), sel: 'text=16. AO Details', dx: 200 },
    ],
  }),

  F2: (L) => ({
    url: G,
    prep,
    hover: false,
    steps: [{ at: 0.2, v: ['STEP 9', 'Payment & Acknowledgement'] }],
    actions: [{ at: s(L, 5, -0.25), goto: INTRO }],
    scrolls: [
      { a: 0.2, z: 0.3, sel: 'li:has-text("a confirmation screen with data filled")', frac: 0.35 },
      { a: s(L, 1, 0), z: s(L, 1, 1.0), sel: 'li:has-text("then the payment can be made only through Credit Card")', frac: 0.35 },
      { a: s(L, 2, 0), z: s(L, 2, 1.0), sel: 'li:has-text("an acknowledgment screen with downloadable")', frac: 0.3 },
      { a: s(L, 4, 0), z: s(L, 4, 1.0), sel: 'li:has-text("If Physical mode of submission is selected")', frac: 0.38 },
      { a: s(L, 4, 4.0), z: s(L, 4, 4.8), sel: 'li:has-text("should reach Protean within 15 days")', frac: 0.5 },
      { a: s(L, 5, 0.1), z: s(L, 5, 0.9), sel: 'p:has-text("Normally two weeks are required")', frac: 0.4 },
    ],
    hl: [
      { a: 0.5, z: e(L, 0, 0.3), sel: 'li:has-text("a confirmation screen with data filled")' },
      { a: s(L, 1, 1.0), z: e(L, 1, 0.3), sel: 'li:has-text("then the payment can be made only through Credit Card")', color: '#0B7A3E' },
      { a: s(L, 2, 1.0), z: e(L, 3, 0.3), sel: 'li:has-text("an acknowledgment screen with downloadable")' },
      { a: s(L, 4, 1.0), z: s(L, 4, 4.0), sel: 'li:has-text("If Physical mode of submission is selected")' },
      { a: s(L, 4, 4.8), z: e(L, 4, 0.3), sel: 'li:has-text("should reach Protean within 15 days")' },
      { a: s(L, 5, 0.9), z: e(L, 5, 0.5), sel: 'p:has-text("Normally two weeks are required")', color: '#0B7A3E' },
    ],
    calls: [
      { a: 0.7, z: e(L, 0, 0.3), sel: 'li:has-text("a confirmation screen with data filled")', pos: 'below', ox: 40, cls: 'b', html: 'Form check → Confirm → Payment' },
      { a: s(L, 1, 1.2), z: e(L, 1, 0.3), sel: 'li:has-text("then the payment can be made only through Credit Card")', pos: 'below', ox: 40, cls: 'g', html: 'Credit Card • Debit Card • Net Banking' },
      { a: s(L, 2, 1.2), z: e(L, 2, 0.3), sel: 'li:has-text("an acknowledgment screen with downloadable")', pos: 'below', ox: 40, html: 'Acknowledgement<small>15 ankon ka Acknowledgement Number</small>' },
      { a: s(L, 3, 0.1), z: e(L, 3, 0.3), sel: 'li:has-text("an acknowledgment screen with downloadable")', pos: 'below', ox: 40, cls: 'b', html: 'PDF email par bhi aati hai' },
      { a: s(L, 4, 1.2), z: e(L, 4, 0.3), sel: 'li:has-text("should reach Protean within 15 days")', pos: 'below', ox: 40, html: 'Physical mode: 15 din ke andar<small>Signed acknowledgement + photo + documents → Protean, Pune</small>' },
      { a: s(L, 5, 1.1), z: e(L, 5, 0.5), sel: 'p:has-text("Normally two weeks are required")', pos: 'below', ox: 40, cls: 'g', html: 'Dispatch: aam taur par ~2 hafte' },
    ],
    cursor: [
      { at: 0.5, sel: 'li:has-text("a confirmation screen with data filled")', dx: 200 },
      { at: s(L, 1, 1.0), sel: 'li:has-text("then the payment can be made only through Credit Card")', dx: 200 },
      { at: s(L, 2, 1.0), sel: 'li:has-text("an acknowledgment screen with downloadable")', dx: 200 },
      { at: s(L, 4, 1.0), sel: 'li:has-text("If Physical mode of submission is selected")', dx: 200 },
      { at: s(L, 4, 4.8), sel: 'li:has-text("should reach Protean within 15 days")', dx: 200 },
      { at: s(L, 5, 0.9), sel: 'p:has-text("Normally two weeks are required")', dx: 200 },
    ],
  }),
};
