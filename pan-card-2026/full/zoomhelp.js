// Zoom that FOLLOWS what is being filled: one zoom level, the centre pans from field to field, so the box
// that is being talked about is never cut by the frame edge.
// stops: [[time, selector], ...] -> zoom windows that overlap by R, which zoomfx.py blends into a smooth pan.
const R = 0.45; // must match zoomfx.py
exports.panz = (k, stops, tEnd) => stops.map(([at, sel], i) => ({
  a: at - (i ? R / 2 : 0), z: i < stops.length - 1 ? stops[i + 1][0] + R / 2 : tEnd, sel, k, fit: false,
}));
