import { useEffect, useMemo, useRef, useState } from "react";
import { clientPlaces, type ClientPlace } from "@/data/content";
import { WORLD } from "@/data/worldDots";
import { heatRGB } from "@/lib/heat";
import { useInView, usePrefersReducedMotion } from "@/hooks/use-motion";

/* How far a client's heat spreads. Nearby cities add up, so a region with
   several clients glows hotter than a single city with the same count. */
const SPREAD_KM = 180;
const CUTOFF = 0.06;
const REVEAL_MS = 1900;

type Cell = { r: number; c: number; lat: number; lon: number; w: number; d: number; place: number };

function km(lat1: number, lon1: number, lat2: number, lon2: number) {
  const rad = Math.PI / 180;
  const a =
    Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon1) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

/** Land cells with their weight: a gaussian sum of every client place, normalised to 0..1. */
function buildCells(places: ClientPlace[]) {
  const cells: Cell[] = [];
  let max = 0;
  WORLD.land.forEach((row, r) => {
    const bits = atob(row);
    for (let c = 0; c < WORLD.cols; c++) {
      if (!(bits.charCodeAt(c >> 3) & (1 << (c & 7)))) continue;
      const lat = WORLD.lat0 - (r + 0.5) * WORLD.step;
      const lon = WORLD.lon0 + (c + 0.5) * WORLD.step;
      let raw = 0;
      let nearest = Infinity;
      let place = -1;
      places.forEach((p, i) => {
        const d = km(lat, lon, p.lat, p.lon);
        raw += p.clients * Math.exp(-(d * d) / (2 * SPREAD_KM * SPREAD_KM));
        if (d < nearest) {
          nearest = d;
          place = i;
        }
      });
      max = Math.max(max, raw);
      cells.push({ r, c, lat, lon, w: raw, d: nearest, place });
    }
  });
  for (const cell of cells) cell.w = max ? cell.w / max : 0;
  return cells;
}

const toX = (lon: number) => ((lon - WORLD.lon0) / 360) * 100;
const toY = (lat: number) => ((WORLD.lat0 - lat) / (WORLD.rows * WORLD.step)) * 100;

export default function ClientMap() {
  const cells = useMemo(() => buildCells(clientPlaces), []);
  const hot = useMemo(() => cells.filter((c) => c.w >= CUTOFF), [cells]);
  const maxDist = useMemo(() => Math.max(...hot.map((c) => c.d), 1), [hot]);
  const [active, setActive] = useState<string | null>(null);
  const activeRef = useRef<string | null>(null);
  activeRef.current = active;

  const reduce = usePrefersReducedMotion();
  const [wrapRef, inView] = useInView<HTMLDivElement>({ threshold: 0.25 });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const startRef = useRef<number | null>(null);
  const drawRef = useRef<((now: number) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const css = getComputedStyle(document.documentElement);
    const base = css.getPropertyValue("--line-strong").trim() || "#36404a";
    let w = 0;
    let h = 0;
    let pitch = 0;
    let stride = 1;
    let land: HTMLCanvasElement | null = null;
    let raf = 0;

    const layout = () => {
      w = wrap.clientWidth;
      stride = w / WORLD.cols < 2.6 ? 2 : 1;
      pitch = (w / WORLD.cols) * stride;
      h = (w / WORLD.cols) * WORLD.rows;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // the quiet land layer, drawn once
      land = document.createElement("canvas");
      land.width = canvas.width;
      land.height = canvas.height;
      const lctx = land.getContext("2d")!;
      lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lctx.fillStyle = base;
      const r = Math.max(0.6, pitch * 0.26);
      for (const cell of cells) {
        if (cell.r % stride || cell.c % stride) continue;
        lctx.beginPath();
        lctx.arc((cell.c + 0.5) * (w / WORLD.cols), (cell.r + 0.5) * (w / WORLD.cols), r, 0, Math.PI * 2);
        lctx.fill();
      }
    };

    const draw = (now: number) => {
      if (!land) return;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(land, 0, 0, w, h);
      const unit = w / WORLD.cols;
      const started = startRef.current;
      const progress = reduce ? 1 : started === null ? 0 : Math.min(1, (now - started) / REVEAL_MS);
      const front = (1 - (1 - progress) ** 3) * maxDist;
      const focus = activeRef.current;
      for (const cell of hot) {
        if (cell.r % stride || cell.c % stride) continue;
        if (cell.d > front) continue;
        // a slow ripple out from each client city once the map has settled
        const ripple = reduce || progress < 1 ? 0 : 0.5 + 0.5 * Math.sin(now / 900 - cell.d / 140);
        const dim = focus && clientPlaces[cell.place].id !== focus ? 0.7 : 1;
        const [cr, cg, cb] = heatRGB(0.5 + 0.5 * cell.w);
        ctx.fillStyle = `rgba(${cr | 0}, ${cg | 0}, ${cb | 0}, ${(0.7 + 0.3 * cell.w - ripple * 0.25 * (1 - cell.w)) * dim})`;
        ctx.beginPath();
        ctx.arc((cell.c + 0.5) * unit, (cell.r + 0.5) * unit, Math.max(0.9, pitch * (0.3 + 0.16 * cell.w)), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    drawRef.current = draw;
    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    layout();
    draw(performance.now());
    const ro = new ResizeObserver(() => {
      layout();
      draw(performance.now());
    });
    ro.observe(wrap);

    if (inView) {
      if (startRef.current === null) startRef.current = performance.now();
      if (reduce) draw(performance.now());
      else raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [cells, hot, maxDist, inView, reduce, wrapRef]);

  // the loop picks up the highlight by itself; without motion, redraw once
  useEffect(() => {
    if (reduce || !inView) drawRef.current?.(performance.now());
  }, [active, reduce, inView]);

  const countries = new Set(clientPlaces.map((p) => p.country)).size;
  const total = clientPlaces.reduce((n, p) => n + p.clients, 0);

  return (
    <section id="clients" className="section" aria-labelledby="clients-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="clients-title" className="t-h2">
            Clients so far
          </h2>
          <p className="t-lead">
            {total} businesses across {countries} countries. The colour shows where the work clusters, so cities close
            to each other add up.
          </p>
        </header>

        <div className="cmap">
          <div
            className="cmap__map"
            ref={wrapRef}
            onPointerLeave={() => setActive(null)}
            onPointerMove={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - box.left) / box.width) * 100;
              const y = ((e.clientY - box.top) / box.height) * 100;
              let best: string | null = null;
              let bestD = 2.2;
              for (const p of clientPlaces) {
                const d = Math.hypot(toX(p.lon) - x, (toY(p.lat) - y) * (box.height / box.width));
                if (d < bestD) {
                  bestD = d;
                  best = p.id;
                }
              }
              if (best !== active) setActive(best);
            }}
          >
            <canvas ref={canvasRef} className="cmap__canvas" aria-hidden="true" />
            {clientPlaces.map((p) => (
              <span
                key={p.id}
                className="cmap__pin"
                data-active={active === p.id}
                style={{ left: `${toX(p.lon)}%`, top: `${toY(p.lat)}%` }}
                aria-hidden="true"
              >
                <span className="cmap__label">
                  {p.city} · {p.clients} client{p.clients === 1 ? "" : "s"}
                </span>
              </span>
            ))}
          </div>

          <div className="cmap__side">
            <ul className="cmap__list" aria-label="Where my clients are">
              {clientPlaces.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    className="cmap__place"
                    data-active={active === p.id}
                    onMouseEnter={() => setActive(p.id)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(p.id)}
                    onBlur={() => setActive(null)}
                  >
                    <span className="cmap__city">{p.city}</span>
                    <span className="cmap__country">{p.country}</span>
                    <span className="cmap__count">{p.clients}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="cmap__legend" aria-hidden="true">
              <span className="cmap__ramp" />
              <span className="cmap__ends">
                <span>Fewer nearby</span>
                <span>More nearby</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
