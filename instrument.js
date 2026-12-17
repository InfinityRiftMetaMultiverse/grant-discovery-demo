const views = {
  "grant-discovery": [
    "Grant calendar",
    "Days remaining",
    "#80ceff",
    "Opportunities",
    "Compare the submission window with the eligibility checks.",
  ],
};
function instrument(p, k, selected = -1) {
  const [title, label, a] = views[p.slug],
    st = {},
    rs = p.rows,
    results = rs.map((r) => p.f(r, k, st)),
    ink = "#e7eef6",
    muted = "#9aafbf",
    tone = (i) =>
      ({ auto: a, block: "#ff918c", review: "#ffd887" })[results[i].r];
  const text = (x, y, t, c = ink, z = 13, anchor = "start") =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${z}" fill="${c}">${t}</text>`,
    line = (x, y, u, v, c = muted, w = 1, d = "") =>
      `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}" stroke-linecap="round"/>`,
    box = (x, y, w, h, c = a, r = 4) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,
    dot = (x, y, r, c = a) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
    each = (f) =>
      rs
        .map((r, i) => {
          let y = 30 + 34 * i;
          return `<g data-point="${i}" opacity="${selected < 0 || i === selected ? 1 : 0.54}">${f(r, i, y)}</g>`;
        })
        .join(""),
    arc = (x, y, v, r = 25) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${a}" stroke-width="6" transform="rotate(-90 ${x} ${y})" pathLength="100" stroke-dasharray="${v} 100"/>`;
  let art = "";

  art =
    each(
      (r, i, y) =>
        text(8, y + 4, r.id) +
        line(76, y, 305, y, "#31404b", 2) +
        dot(76 + 3.8 * r.d, y, 7, tone(i)) +
        text(331, y + 4, r.d + " d"),
    ) + line(76 + 3.8 * k, 8, 76 + 3.8 * k, 178, a, 2, "3 4");
  return `<svg viewBox="0 0 380 194" role="img" aria-label="${label}">${art}</svg>`;
}
