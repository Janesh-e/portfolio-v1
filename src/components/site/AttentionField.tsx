import { useEffect, useRef } from "react";
import { heatRGB } from "@/lib/heat";

type Props = {
  className?: string;
  /** called with the denoising step while the field resolves, then with -1 */
  onStep?: (t: number) => void;
  /** called with the live top-k when the pointer is the query */
  onQuery?: (info: { x: number; y: number; k: number; live: boolean }) => void;
};

const GAP = 24;
const SIGMA = 120;
const TOP_K = 7;
const LINK_RADIUS = 230;
const DENOISE_MS = 2200;

type Dot = { gx: number; gy: number; nx: number; ny: number; seed: number };

/**
 * The hero's token field. On load the dots are noise and denoise into a grid.
 * The pointer is the query: nearby dots take weight, coloured by the heat ramp,
 * and attention lines draw to the top-k. With no pointer, the query drifts.
 */
export default function AttentionField({ className, onStep, onQuery }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const stepRef = useRef(onStep);
  const queryRef = useRef(onQuery);
  stepRef.current = onStep;
  queryRef.current = onQuery;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let w = 0;
    let h = 0;
    let dots: Dot[] = [];
    let raf = 0;
    let running = true;
    let visible = true;
    const start = performance.now();
    const pointer = { x: 0, y: 0, active: false };
    const q = { x: -9999, y: -9999 };
    let lastStep = -2;
    let lastReport = 0;

    const layout = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.ceil(w / GAP) + 1;
      const rows = Math.ceil(h / GAP) + 1;
      const ox = (w - (cols - 1) * GAP) / 2;
      const oy = (h - (rows - 1) * GAP) / 2;
      dots = [];
      for (let r2 = 0; r2 < rows; r2++) {
        for (let c = 0; c < cols; c++) {
          const gx = ox + c * GAP;
          const gy = oy + r2 * GAP;
          // noise: a gaussian-ish scatter around the grid point
          const a = Math.random() * Math.PI * 2;
          const rad = (Math.random() + Math.random() + Math.random()) * 70;
          dots.push({ gx, gy, nx: gx + Math.cos(a) * rad, ny: gy + Math.sin(a) * rad, seed: Math.random() });
        }
      }
      if (q.x < -999) {
        q.x = w * 0.72;
        q.y = h * 0.42;
      }
    };

    const idleQuery = (t: number) => ({
      x: w * (0.68 + 0.17 * Math.sin(t / 5200)),
      y: h * (0.42 + 0.22 * Math.sin(t / 3900 + 1.3)),
    });

    const top: { d2: number; x: number; y: number; wt: number }[] = [];

    const frame = (now: number) => {
      raf = 0;
      if (!running) return;
      const elapsed = now - start;
      const p = reduce ? 1 : Math.min(1, elapsed / DENOISE_MS);
      const ease = 1 - Math.pow(1 - p, 4);
      const noise = 1 - ease;

      // diffusion-style step counter for the meter
      const step = p < 1 ? Math.round(1000 * noise) : -1;
      if (step !== lastStep && (step === -1 || Math.abs(step - lastStep) >= 8)) {
        lastStep = step;
        stepRef.current?.(step);
      }

      // the query: pointer when present, otherwise a slow drift
      const target = pointer.active ? pointer : reduce ? { x: w * 0.72, y: h * 0.42 } : idleQuery(now);
      const follow = pointer.active ? 0.22 : 0.05;
      q.x += (target.x - q.x) * follow;
      q.y += (target.y - q.y) * follow;

      // queries only switch on once the field has mostly resolved
      const qOn = Math.min(1, Math.max(0, (p - 0.55) / 0.45));

      ctx.clearRect(0, 0, w, h);
      top.length = 0;

      const inv2s2 = 1 / (2 * SIGMA * SIGMA);
      const jitterAmp = 9 * noise;

      // first pass: positions, weights, top-k
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let x = d.gx + (d.nx - d.gx) * noise;
        let y = d.gy + (d.ny - d.gy) * noise;
        if (jitterAmp > 0.05) {
          x += Math.sin(now / 90 + d.seed * 40) * jitterAmp;
          y += Math.cos(now / 110 + d.seed * 31) * jitterAmp;
        }
        const dx = x - q.x;
        const dy = y - q.y;
        const d2 = dx * dx + dy * dy;
        const wt = Math.exp(-d2 * inv2s2) * qOn;

        // attention score: proximity times how well this dot's key matches the query.
        // keys drift slowly, so the links re-route as the query moves.
        if (d2 < LINK_RADIUS * LINK_RADIUS && d2 > 40 * 40 && qOn > 0) {
          const key = 0.5 + 0.5 * Math.sin(d.seed * 997 + now / 1800);
          const score = Math.exp(-d2 / (2 * 160 * 160)) * key * key * key;
          if (top.length < TOP_K) {
            top.push({ d2: -score, x, y, wt: Math.max(wt, score) });
            top.sort((a, b) => a.d2 - b.d2);
          } else if (-score < top[top.length - 1].d2) {
            top[top.length - 1] = { d2: -score, x, y, wt: Math.max(wt, score) };
            top.sort((a, b) => a.d2 - b.d2);
          }
        }

        // draw dot
        if (wt > 0.015) {
          const [r, g, b] = heatRGB(wt);
          ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${0.25 + wt * 0.75})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.1 + wt * 1.9, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const base = 0.09 + 0.1 * noise;
          ctx.fillStyle = `rgba(232,236,239,${base})`;
          ctx.fillRect(x - 0.9, y - 0.9, 1.8, 1.8);
        }
      }

      // attention lines from the query to its top-k
      if (qOn > 0 && top.length) {
        ctx.lineWidth = 1;
        for (let i = 0; i < top.length; i++) {
          const t = top[i];
          const k = 1 - i / top.length;
          const [r, g, b] = heatRGB(Math.max(t.wt, 0.25));
          ctx.strokeStyle = `rgba(${r | 0},${g | 0},${b | 0},${(0.18 + 0.62 * k) * qOn})`;
          ctx.beginPath();
          ctx.moveTo(q.x, q.y);
          // a slight curve reads as drawn rather than ruled
          const mx = (q.x + t.x) / 2 + (t.y - q.y) * 0.12;
          const my = (q.y + t.y) / 2 - (t.x - q.x) * 0.12;
          ctx.quadraticCurveTo(mx, my, t.x, t.y);
          ctx.stroke();
          ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${qOn})`;
          ctx.beginPath();
          ctx.arc(t.x, t.y, 2.2 + 1.2 * k, 0, Math.PI * 2);
          ctx.fill();
        }
        // the query itself
        ctx.strokeStyle = `rgba(245,168,59,${0.9 * qOn})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(q.x, q.y, 6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(245,168,59,${qOn})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (now - lastReport > 120) {
        lastReport = now;
        queryRef.current?.({ x: Math.round(q.x), y: Math.round(q.y), k: top.length, live: pointer.active });
      }

      const settled = p >= 1;
      // under reduced motion, draw only when something changes
      if (reduce && settled && !pointer.active) return;
      if (visible) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!raf && visible && running) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && !finePointer) return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      pointer.active = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      pointer.x = x;
      pointer.y = y;
      kick();
    };
    const onLeave = () => {
      pointer.active = false;
      kick();
    };

    layout();
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(() => {
      layout();
      kick();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    });
    io.observe(canvas);

    const onVis = () => {
      running = !document.hidden;
      if (running) kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
