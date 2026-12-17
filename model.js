// Dixon-Coles adjusted Poisson model. Ratings blend goals and xG per game, nudged by last-5 form,
// shrunk toward league average; home advantage and (where known) absences adjust expected goals.
const Model = (() => {
  const fac = n => n < 2 ? 1 : n * fac(n - 1);
  const pois = (k, l) => Math.exp(-l) * l ** k / fac(k);
  const pts = c => c === "W" ? 3 : c === "D" ? 1 : 0;
  function ratings(div, o) {
    const T = div.teams.map(t => {
      const f5 = [...t.form].reduce((s, c) => s + pts(c), 0) / t.form.length;
      return { ...t, ppg: t.Pts / t.P, f5 };
    });
    const n = T.length;
    const avgG = T.reduce((s, t) => s + t.GF / t.P, 0) / n;
    const avgX = T.reduce((s, t) => s + t.xgpg, 0) / n;
    const avgXA = T.reduce((s, t) => s + t.xgapg, 0) / n;
    const k = o.shrink, w = o.wxg;
    for (const t of T) {
      const a = w * t.xgpg / avgX + (1 - w) * (t.GF / t.P) / avgG;
      const d = w * t.xgapg / avgXA + (1 - w) * (t.GA / t.P) / avgG;
      const fm = 1 + o.wform * (t.f5 - t.ppg) / 3;
      t.att = (a * t.P + k) / (t.P + k) * fm;
      t.def = (d * t.P + k) / (t.P + k) / fm;
    }
    return { T, avgG, by: Object.fromEntries(T.map(t => [t.code, t])) };
  }
  function absent(div, code, date, o) {
    let atk = 0, def = 0; const who = [];
    if (!o.inj || !div.absences) return { atk, def, who };
    for (const [c, p, until, kind, size, doubt] of div.absences) {
      if (c !== code || date >= until) continue;
      const s = size * (doubt ? .5 : 1);
      kind === "atk" ? atk += s : def += s;
      who.push(p + (doubt ? " (doubt)" : ""));
    }
    return { atk, def, who };
  }
  function predict(div, R, f, o) {
    const [rd, date, time, hc, ac] = f, h = R.by[hc], a = R.by[ac];
    const ih = absent(div, hc, date, o), ia = absent(div, ac, date, o);
    const ha = 1 + o.home;
    const lh = R.avgG * h.att * (1 - ih.atk) * a.def * (1 + ia.def) * Math.sqrt(ha);
    const la = R.avgG * a.att * (1 - ia.atk) * h.def * (1 + ih.def) / Math.sqrt(ha);
    const rho = o.rho, N = 9, M = [];
    let H = 0, Dr = 0, A = 0, btts = 0, o25 = 0, tot = 0;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      let p = pois(i, lh) * pois(j, la);
      if (i === 0 && j === 0) p *= 1 - lh * la * rho;
      else if (i === 0 && j === 1) p *= 1 + lh * rho;
      else if (i === 1 && j === 0) p *= 1 + la * rho;
      else if (i === 1 && j === 1) p *= 1 - rho;
      M.push([i, j, p]); tot += p;
    }
    const best = { H: [1, 0, 0], D: [0, 0, 0], A: [0, 1, 0] };
    for (const m of M) {
      m[2] /= tot; const [i, j, p] = m;
      const r = i > j ? "H" : i < j ? "A" : "D";
      if (r === "H") H += p; else if (r === "D") Dr += p; else A += p;
      if (p > best[r][2]) best[r] = [i, j, p];
      if (i && j) btts += p; if (i + j > 2) o25 += p;
    }
    const top = [...M].sort((x, y) => y[2] - x[2]).slice(0, 3);
    const res = H >= Dr && H >= A ? "H" : A >= Dr ? "A" : "D";
    return { rd, date, time, h, a, lh, la, H, D: Dr, A, btts, o25, top, ih, ia, pick: best[res] };
  }
  return { ratings, predict };
})();
if (typeof module !== "undefined") module.exports = Model;
