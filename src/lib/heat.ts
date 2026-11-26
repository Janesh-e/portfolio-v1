// The heat ramp: weight 0..1 to a colour. Colour on this site only ever means weight.
const STOPS: [number, number, number][] = [
  [42, 127, 134], // h1 #2a7f86
  [63, 184, 175], // h2 #3fb8af
  [158, 211, 106], // h3 #9ed36a
  [227, 214, 88], // h4 #e3d658
  [245, 168, 59], // h5 #f5a83b
];

export function heatRGB(w: number): [number, number, number] {
  const t = Math.min(1, Math.max(0, w)) * (STOPS.length - 1);
  const i = Math.min(STOPS.length - 2, Math.floor(t));
  const f = t - i;
  const a = STOPS[i];
  const b = STOPS[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}

export function heat(w: number, alpha = 1): string {
  const [r, g, b] = heatRGB(w);
  return `rgba(${r | 0}, ${g | 0}, ${b | 0}, ${alpha})`;
}

// Small deterministic PRNG so generated figures look the same every visit
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
