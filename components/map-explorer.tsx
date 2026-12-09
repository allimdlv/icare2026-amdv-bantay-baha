"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Drilldown } from "@/components/board";
import { evalFlags, provinces } from "@/lib/data";
import geo from "@/app_data/province_geo.json";
import outline from "@/app_data/ph_outline.json";
import { cn, num, php, titleCase } from "@/lib/utils";
import { tr, type Lang } from "@/lib/i18n";

type Projects = { provinces: string[]; fy: number[]; lat: number[]; lon: number[]; v: number[]; st: number[]; p: number[]; t: string[]; d: string[] };
type Hit = { kind: "prov"; name: string } | { kind: "proj"; i: number } | null;
export type Highlight = null | "C" | "A" | "multi";

const GEO = geo as Record<string, { lat: number; lon: number; n: number }>;
const LAT0 = 21.3, LON0 = 116.6, K = Math.cos((12.5 * Math.PI) / 180);
const wx = (lon: number) => (lon - LON0) * K;
const wy = (lat: number) => LAT0 - lat;
const W_MAX = wx(127), H_MAX = wy(4.6);

const YEARS = [2021, 2022, 2023, 2024, 2025];
const YEAR_COLORS: Record<number, string> = { 2021: "#60a5fa", 2022: "#22d3ee", 2023: "#34d399", 2024: "#bef264", 2025: "#fbbf24" };
const GROUPS = ["General flood works", "Drainage and pumping", "Slope and shore protection", "River works"];
const GROUP_COLORS = ["#94a3b8", "#22d3ee", "#fbbf24", "#a78bfa"];
const TYPE_GROUP: Record<string, number> = {
  "Flood-control works": 0, Drainage: 1, Canal: 1, Culvert: 1, "Pumping station": 1,
  Seawall: 2, "Slope protection": 2, Revetment: 2, Dike: 3, "River wall": 3, Waterway: 3, Spillway: 3, Dredging: 3,
};
const STATUS = ["Completed", "On-going", "Terminated"];
const FLAG_COLORS = ["#64748b", "#fbbf24", "#fb923c", "#f43f5e"];

type View = { s: number; tx: number; ty: number };

export function MapExplorer({
  lang, selected, onSelect, highlight, setHighlight,
}: { lang: Lang; selected: string | null; onSelect: (p: string | null) => void; highlight: Highlight; setHighlight: (h: Highlight) => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ w: 900, h: 620 });
  const [data, setData] = useState<Projects | null>(null);
  const [err, setErr] = useState(false);
  const [view, setView] = useState<View>({ s: 30, tx: 0, ty: 0 });
  const [years, setYears] = useState<number[]>(YEARS);
  const [colorBy, setColorBy] = useState<"year" | "type">("year");
  const [showProv, setShowProv] = useState(true);
  const [pick, setPick] = useState<number | null>(null);
  const [hover, setHover] = useState<{ x: number; y: number; text: string } | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; vx: number; vy: number; moved: number } | null>(null);

  const fit = useCallback((w: number, h: number): View => {
    const s = Math.min(w / W_MAX, h / H_MAX) * 0.95;
    return { s, tx: (w - W_MAX * s) / 2, ty: (h - H_MAX * s) / 2 };
  }, []);

  // load project file from our own origin (works offline)
  useEffect(() => {
    fetch("/data/projects.json").then((r) => r.json()).then(setData).catch(() => setErr(true));
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth, h = el.clientHeight;
      setSize({ w, h });
      setView((v) => (v.tx === 0 && v.ty === 0 ? fit(w, h) : v));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [fit]);

  const xs = useMemo(() => (data ? Float32Array.from(data.lon, wx) : new Float32Array()), [data]);
  const ys = useMemo(() => (data ? Float32Array.from(data.lat, wy) : new Float32Array()), [data]);
  const provIdx = useMemo(() => (data ? data.provinces.indexOf(selected ?? "") : -1), [data, selected]);

  const markers = useMemo(
    () => provinces.filter((p) => GEO[p.province]).map((p) => ({ p, g: GEO[p.province], f: evalFlags(p) })),
    []
  );
  const isHot = useCallback(
    (m: (typeof markers)[number]) => highlight === "C" ? m.f.c : highlight === "A" ? m.f.a : highlight === "multi" ? m.f.count >= 2 : false,
    [highlight]
  );

  // draw
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    c.width = size.w * dpr; c.height = size.h * dpr;
    const ctx = c.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = ctx.createLinearGradient(0, 0, 0, size.h);
    g.addColorStop(0, "#0b1b33"); g.addColorStop(1, "#06101f");
    ctx.fillStyle = g; ctx.fillRect(0, 0, size.w, size.h);
    // faint graticule every 2 degrees
    ctx.strokeStyle = "rgba(148,163,184,0.07)"; ctx.lineWidth = 1; ctx.beginPath();
    for (let lat = 6; lat <= 20; lat += 2) { const y = wy(lat) * view.s + view.ty; ctx.moveTo(0, y); ctx.lineTo(size.w, y); }
    for (let lon = 118; lon <= 127; lon += 2) { const x = wx(lon) * view.s + view.tx; ctx.moveTo(x, 0); ctx.lineTo(x, size.h); }
    ctx.stroke();

    // land outline (Natural Earth, public domain): background only, no province borders
    ctx.beginPath();
    for (const ring of outline.rings) {
      ring.forEach(([lon, lat], k) => {
        const x = wx(lon) * view.s + view.tx, y = wy(lat) * view.s + view.ty;
        if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
    }
    ctx.fillStyle = "rgba(37,68,110,0.45)"; ctx.fill();
    ctx.strokeStyle = "rgba(147,180,220,0.45)"; ctx.lineWidth = 1; ctx.stroke();

    if (data) {
      const r = Math.max(1, Math.min(2.6, view.s / 40));
      const dim = selected !== null || highlight !== null;
      const glow = view.s < 90;
      ctx.globalCompositeOperation = glow ? "lighter" : "source-over";
      for (let i = 0; i < xs.length; i++) {
        const yr = data.fy[i];
        if (!years.includes(yr)) continue;
        const x = xs[i] * view.s + view.tx, y = ys[i] * view.s + view.ty;
        if (x < -4 || y < -4 || x > size.w + 4 || y > size.h + 4) continue;
        const inSel = data.p[i] === provIdx;
        const base = glow ? 0.22 : 0.8;
        ctx.globalAlpha = dim ? (inSel ? 0.8 : base * 0.35) : base;
        ctx.fillStyle = colorBy === "year" ? YEAR_COLORS[yr] : GROUP_COLORS[TYPE_GROUP[data.t[i]] ?? 0];
        const rr = inSel ? r * 1.25 : r;
        ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2);
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    }

    if (showProv) {
      for (const m of markers) {
        const x = wx(m.g.lon) * view.s + view.tx, y = wy(m.g.lat) * view.s + view.ty;
        if (x < -20 || y < -20 || x > size.w + 20 || y > size.h + 20) continue;
        const hot = isHot(m), faded = highlight !== null && !hot;
        const rad = hot ? 10 : 7.5;
        ctx.globalAlpha = faded ? 0.25 : 1;
        ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(6,16,31,0.78)"; ctx.fill();
        ctx.lineWidth = hot || m.p.province === selected ? 3 : 2;
        ctx.strokeStyle = m.p.province === selected ? "#ffffff" : FLAG_COLORS[m.f.count];
        ctx.stroke();
        ctx.fillStyle = "#fff"; ctx.font = "bold 10px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(String(m.f.count), x, y + 0.5);
      }
      ctx.globalAlpha = 1;
    }
  }, [size, view, data, xs, ys, years, colorBy, showProv, markers, selected, provIdx, highlight, isHot]);

  const hitTest = useCallback((mx: number, my: number): Hit => {
    if (showProv) {
      let best: string | null = null, bd = 10;
      for (const m of markers) {
        const d = Math.hypot(wx(m.g.lon) * view.s + view.tx - mx, wy(m.g.lat) * view.s + view.ty - my);
        if (d < bd) { bd = d; best = m.p.province; }
      }
      if (best) return { kind: "prov", name: best };
    }
    if (data) {
      let bi = -1, bd = 8;
      for (let i = 0; i < xs.length; i++) {
        if (!years.includes(data.fy[i])) continue;
        const d = Math.hypot(xs[i] * view.s + view.tx - mx, ys[i] * view.s + view.ty - my);
        if (d < bd) { bd = d; bi = i; }
      }
      if (bi >= 0) return { kind: "proj", i: bi };
    }
    return null;
  }, [showProv, markers, data, xs, ys, years, view]);

  const zoomAt = useCallback((mx: number, my: number, factor: number) => {
    setView((v) => {
      const s = Math.max(fit(size.w, size.h).s * 0.8, Math.min(v.s * factor, 4000));
      const f = s / v.s;
      return { s, tx: mx - (mx - v.tx) * f, ty: my - (my - v.ty) * f };
    });
  }, [fit, size]);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const b = c.getBoundingClientRect();
      zoomAt(e.clientX - b.left, e.clientY - b.top, e.deltaY < 0 ? 1.25 : 0.8);
    };
    c.addEventListener("wheel", onWheel, { passive: false });
    return () => c.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  // zoom to a province when one is selected
  useEffect(() => {
    if (!selected || !GEO[selected]) return;
    const g = GEO[selected];
    const s = Math.max(fit(size.w, size.h).s * 4, 120);
    setView({ s, tx: size.w / 2 - wx(g.lon) * s, ty: size.h / 2 - wy(g.lat) * s });
    setPick(null);
    // bring the audit trail to the top of the window so all three rules are in frame
    const r = panel.current?.getBoundingClientRect();
    if (r && (r.top > 120 || r.top < 0)) panel.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  function down(e: React.PointerEvent) {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, vx: view.tx, vy: view.ty, moved: 0 };
  }
  function move(e: React.PointerEvent) {
    const b = canvas.current!.getBoundingClientRect();
    const d = drag.current;
    if (d) {
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      d.moved = Math.max(d.moved, Math.hypot(dx, dy));
      if (d.moved > 4) { setHover(null); setView((v) => ({ ...v, tx: d.vx + dx, ty: d.vy + dy })); return; }
    }
    const h = hitTest(e.clientX - b.left, e.clientY - b.top);
    if (!h) return setHover(null);
    const x = e.clientX - b.left, y = e.clientY - b.top;
    if (h.kind === "prov") {
      const m = markers.find((k) => k.p.province === h.name)!;
      setHover({ x, y, text: `${titleCase(h.name)} · ${m.f.count} flag${m.f.count === 1 ? "" : "s"}` });
    } else if (data) setHover({ x, y, text: `${data.t[h.i]} · ${titleCase(data.d[h.i])} · FY${data.fy[h.i]}` });
  }
  function up(e: React.PointerEvent) {
    const d = drag.current; drag.current = null;
    if (!d || d.moved > 4) return;
    const b = canvas.current!.getBoundingClientRect();
    const h = hitTest(e.clientX - b.left, e.clientY - b.top);
    if (!h) { setPick(null); return; }
    if (h.kind === "prov") { setPick(null); onSelect(h.name); }
    else setPick(h.i);
  }

  const toggleYear = (y: number) => setYears((a) => (a.includes(y) ? (a.length > 1 ? a.filter((x) => x !== y) : a) : [...a, y].sort()));
  const sel = selected ? provinces.find((p) => p.province === selected) ?? null : null;

  const quick = useMemo(() => {
    if (highlight === "C") return [...provinces].sort((a, b) => b.unspent_php - a.unspent_php).slice(0, 5).map((p) => ({ p, note: `${php(p.unspent_php)} unspent` }));
    if (highlight === "A") return [...provinces].sort((a, b) => b.missing_value_php - a.missing_value_php).slice(0, 5).map((p) => ({ p, note: `${php(p.missing_value_php)} not in registry` }));
    if (highlight === "multi") return provinces.filter((p) => evalFlags(p).count >= 2).sort((a, b) => b.n_flags - a.n_flags).slice(0, 6).map((p) => ({ p, note: `${evalFlags(p).count} flags` }));
    return [];
  }, [highlight]);

  const provStats = useMemo(() => {
    if (!data || provIdx < 0) return null;
    const byYear = YEARS.map(() => ({ n: 0, v: 0 }));
    for (let i = 0; i < data.p.length; i++) if (data.p[i] === provIdx) { const k = data.fy[i] - 2021; byYear[k].n++; byYear[k].v += data.v[i] * 1000; }
    return byYear;
  }, [data, provIdx]);

  return (
    <section id="map" className="bg-slate-950 py-8 text-slate-100">
      <div className="mx-auto max-w-7xl space-y-4 px-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">{tr(lang, "fig_map")}: {tr(lang, "map_title")}</h2>
          <p className="mt-1 max-w-4xl text-sm text-slate-400">{tr(lang, "map_sub")}</p>
          <p className="mt-1.5 max-w-5xl text-[11px] leading-snug text-cyan-200/70">{tr(lang, "src_map")}</p>
          <p className="mt-0.5 max-w-5xl text-[11px] leading-snug text-slate-300">{tr(lang, "map_def")}</p>
          <p className="mt-0.5 max-w-5xl text-[11px] leading-snug text-slate-500">{tr(lang, "vintage")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">{tr(lang, "years")}</span>
            {YEARS.map((y) => (
              <button key={y} type="button" onClick={() => toggleYear(y)}
                className={cn("rounded-full border px-2.5 py-1 font-medium", years.includes(y) ? "border-slate-300 bg-slate-100 text-slate-900" : "border-slate-600 text-slate-400")}>
                FY{y}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">{tr(lang, "color_by")}</span>
            {(["year", "type"] as const).map((k) => (
              <button key={k} type="button" onClick={() => setColorBy(k)}
                className={cn("rounded-full border px-2.5 py-1 font-medium", colorBy === k ? "border-slate-300 bg-slate-100 text-slate-900" : "border-slate-600 text-slate-400")}>
                {tr(lang, k === "year" ? "by_year" : "by_type")}
              </button>
            ))}
          </div>
          <label className="flex cursor-pointer items-center gap-1.5 text-slate-300">
            <input type="checkbox" checked={showProv} onChange={(e) => setShowProv(e.target.checked)} /> {tr(lang, "show_prov")}
          </label>
          <button type="button" className="rounded-full border border-slate-600 px-2.5 py-1 text-slate-300 hover:bg-slate-800"
            onClick={() => { setView(fit(size.w, size.h)); onSelect(null); setPick(null); setHighlight(null); }}>
            {tr(lang, "reset")}
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div ref={wrap} className="relative h-[560px] overflow-hidden rounded-xl border border-slate-700 lg:h-[680px]">
            <canvas
              ref={canvas}
              style={{ width: size.w, height: size.h, touchAction: "none" }}
              className="block cursor-grab active:cursor-grabbing"
              onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={() => setHover(null)}
              aria-label="Map of flood-control contracts in the Philippines"
            />
            {!data && !err && <p className="absolute inset-0 flex items-center justify-center text-sm text-slate-400">Loading map…</p>}
            {err && <p className="absolute inset-0 flex items-center justify-center text-sm text-red-300">Could not load /data/projects.json</p>}
            {hover && (
              <div className="pointer-events-none absolute rounded-md bg-slate-900/95 px-2 py-1 text-xs text-white shadow ring-1 ring-slate-600"
                style={{ left: Math.min(hover.x + 12, size.w - 230), top: Math.max(hover.y - 34, 4) }}>
                {hover.text}
              </div>
            )}
            <div className="absolute right-3 top-3 flex flex-col gap-1">
              <button type="button" aria-label="Zoom in" onClick={() => zoomAt(size.w / 2, size.h / 2, 1.5)} className="h-8 w-8 rounded-md bg-slate-800/90 text-lg text-white hover:bg-slate-700">+</button>
              <button type="button" aria-label="Zoom out" onClick={() => zoomAt(size.w / 2, size.h / 2, 1 / 1.5)} className="h-8 w-8 rounded-md bg-slate-800/90 text-lg text-white hover:bg-slate-700">−</button>
            </div>
            <div className="pointer-events-none absolute bottom-3 left-3 max-w-[70%] space-y-1 rounded-lg bg-slate-900/85 p-2.5 text-[11px] text-slate-300 ring-1 ring-slate-700">
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {colorBy === "year"
                  ? YEARS.map((y) => <span key={y} className="flex items-center gap-1"><i className="inline-block h-2 w-2" style={{ background: YEAR_COLORS[y] }} />FY{y}</span>)
                  : GROUPS.map((g, i) => <span key={g} className="flex items-center gap-1"><i className="inline-block h-2 w-2" style={{ background: GROUP_COLORS[i] }} />{g}</span>)}
              </div>
              {showProv && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>{tr(lang, "legend_flags")}:</span>
                  {FLAG_COLORS.map((c, i) => <span key={i} className="flex items-center gap-1"><i className="inline-block h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: c }} />{i}</span>)}
                </div>
              )}
              <p className="text-slate-400">{tr(lang, "dot_unit")} {tr(lang, "hint")}</p>
            </div>
          </div>

          <div ref={panel} className="space-y-3">
            {pick !== null && data ? (
              <Card className="border-slate-300">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">{tr(lang, "project")}</p>
                      <CardTitle className="text-base text-slate-900">{data.t[pick]}</CardTitle>
                      <CardDescription>{titleCase(data.d[pick])}</CardDescription>
                    </div>
                    <Button onClick={() => setPick(null)}>Close</Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 text-xs text-slate-700">
                  <dl className="space-y-1">
                    <Row k="Province" v={titleCase(data.provinces[data.p[pick]])} />
                    <Row k={tr(lang, "fy")} v={`FY${data.fy[pick]}`} />
                    <Row k={tr(lang, "status")} v={STATUS[data.st[pick]]} />
                    <Row k={tr(lang, "value")} v={`PHP ${num(data.v[pick] * 1000)}`} />
                  </dl>
                  <p className="rounded-md bg-slate-100 p-2 text-slate-600">{tr(lang, "proj_note")}</p>
                  <p className="text-[11px] text-slate-500">{tr(lang, "source")}</p>
                </CardContent>
              </Card>
            ) : sel ? (
              <>
                <Drilldown p={sel} lang={lang} onClose={() => onSelect(null)} />
                {provStats && (
                  <Card>
                    <CardHeader><CardTitle>{tr(lang, "province_stats")}</CardTitle><CardDescription>Published contracts with valid coordinates</CardDescription></CardHeader>
                    <CardContent>
                      <table className="w-full text-xs">
                        <tbody>
                          {provStats.map((r, i) => (
                            <tr key={i} className="border-b border-slate-100 last:border-0"><td className="py-1">FY{2021 + i}</td><td className="tabular-nums">{num(r.n)} contracts</td><td className="text-right tabular-nums">{php(r.v)}</td></tr>
                          ))}
                        </tbody>
                      </table>
                    </CardContent>
                  </Card>
                )}
              </>
            ) : (
              <Card>
                <CardHeader><CardTitle>{tr(lang, "pick_title")}</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                  {([["C", "pick_c"], ["A", "pick_a"], ["multi", "pick_multi"]] as const).map(([k, key]) => (
                    <button key={k} type="button" onClick={() => setHighlight(highlight === k ? null : k)}
                      className={cn("w-full rounded-lg border px-3 py-2 text-left text-xs font-medium", highlight === k ? "border-amber-500 bg-amber-50" : "border-slate-200 hover:bg-slate-50")}>
                      {tr(lang, key)}
                    </button>
                  ))}
                  {quick.length > 0 && (
                    <ul className="divide-y divide-slate-100 pt-1 text-xs">
                      {quick.map(({ p, note }) => (
                        <li key={p.province}>
                          <button type="button" onClick={() => onSelect(p.province)} className="flex w-full items-center justify-between py-1.5 text-left hover:text-amber-700">
                            <span className="font-medium">{titleCase(p.province)}</span><span className="text-slate-500">{note}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="pt-1 text-[11px] text-slate-500">{tr(lang, "disclaimer")}</p>
                  <p className="text-[11px] text-slate-500">{tr(lang, "qrf_note")}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return <div className="flex gap-2"><dt className="w-24 shrink-0 text-slate-500">{k}</dt><dd className="font-medium tabular-nums">{v}</dd></div>;
}
