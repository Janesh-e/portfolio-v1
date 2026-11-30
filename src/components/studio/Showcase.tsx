import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { studioSites, type StudioSite } from "@/data/content";
import { useInView, usePrefersReducedMotion } from "@/hooks/use-motion";

/**
 * One site: a list of what it does beside the site itself. The selected
 * feature draws an attention line from its row to the place on the screen
 * where that feature lives.
 */
function Site({ site, flip }: { site: StudioSite; flip: boolean }) {
  const n = site.features.length;
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [scanKey, setScanKey] = useState(0);
  const reduce = usePrefersReducedMotion();
  const [rootRef, inView] = useInView<HTMLElement>({ threshold: 0.3 });

  const anchorRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const screenRef = useRef<HTMLDivElement>(null);
  const underRef = useRef<SVGPathElement>(null);
  const wireRef = useRef<SVGPathElement>(null);
  const gradRef = useRef<SVGLinearGradientElement>(null);

  const feature = site.features[active];
  const screenId = feature.screen;
  const screen = site.screens.find((s) => s.id === screenId);

  // the idle walk through the features, until the visitor takes over
  useEffect(() => {
    if (touched || !inView || reduce) return;
    const t = setInterval(() => setActive((i) => (i + 1) % n), 3800);
    return () => clearInterval(t);
  }, [touched, inView, reduce, n]);

  // sweep the scan line whenever the screen changes
  const lastScreen = useRef(screenId);
  useEffect(() => {
    if (lastScreen.current !== screenId) {
      lastScreen.current = screenId;
      setScanKey((k) => k + 1);
    }
  }, [screenId]);

  // keep the line attached while rows open, the frame sticks and the page scrolls
  useLayoutEffect(() => {
    if (!inView) return;
    let raf = 0;
    let last = "";
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const root = rootRef.current;
      const a = anchorRefs.current[active];
      const s = screenRef.current;
      if (!root || !a || !s || !wireRef.current) return;
      const R = root.getBoundingClientRect();
      const A = a.getBoundingClientRect();
      const S = s.getBoundingClientRect();
      const fx = (flip ? A.left : A.right) - R.left;
      const fy = A.top + A.height / 2 - R.top;
      const tx = S.left + (S.width * feature.spot[0]) / 100 - R.left;
      const ty = S.top + (S.height * feature.spot[1]) / 100 - R.top;
      const dx = Math.max(56, Math.abs(tx - fx) * 0.42) * (flip ? -1 : 1);
      const d = `M${fx.toFixed(1)},${fy.toFixed(1)} C${(fx + dx).toFixed(1)},${fy.toFixed(1)} ${(tx - dx).toFixed(1)},${ty.toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)}`;
      if (d !== last) {
        last = d;
        wireRef.current.setAttribute("d", d);
        underRef.current?.setAttribute("d", d);
        const g = gradRef.current;
        if (g) {
          g.setAttribute("x1", String(fx));
          g.setAttribute("y1", String(fy));
          g.setAttribute("x2", String(tx));
          g.setAttribute("y2", String(ty));
        }
      }
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [active, inView, flip, feature.spot, rootRef]);

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let next = -1;
    if (e.key === "ArrowDown") next = (i + 1) % n;
    if (e.key === "ArrowUp") next = (i - 1 + n) % n;
    if (next >= 0) {
      e.preventDefault();
      pick(next);
      (e.currentTarget.closest(".feats")?.querySelectorAll<HTMLButtonElement>(".feat__btn")[next])?.focus();
    }
  };

  const gradId = `wire-${site.id}`;

  return (
    <article
      id={site.id}
      ref={rootRef}
      className={`site${flip ? " site--flip" : ""}`}
      aria-labelledby={`${site.id}-name`}
    >
      <svg className="site__wire" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} ref={gradRef} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--h2)" />
            <stop offset="1" stopColor="var(--h5)" />
          </linearGradient>
        </defs>
        <g key={feature.id}>
          <path ref={underRef} className="site__wire-under" pathLength={1} />
          <path ref={wireRef} className="site__wire-line" pathLength={1} stroke={`url(#${gradId})`} />
        </g>
      </svg>

      <div className="site__copy">
        <div className="site__head">
          <h3 id={`${site.id}-name`} className="t-h3">
            {site.name}
          </h3>
          <span className="case__live">
            <span className="pulse-dot" aria-hidden="true" />
            Live · {site.kind}
          </span>
        </div>
        <p className="t-body ink">{site.line}</p>

        <ul className="feats" aria-label={`What ${site.name} does`}>
          {site.features.map((f, i) => (
            <li key={f.id} className="feat" data-active={i === active}>
              <button
                type="button"
                className="feat__btn"
                aria-expanded={i === active}
                aria-controls={`${site.id}-${f.id}`}
                onClick={() => pick(i)}
                onMouseEnter={() => pick(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className="feat__dot" ref={flip ? (el) => (anchorRefs.current[i] = el) : undefined} />
                <span className="feat__label">{f.label}</span>
                <span className="feat__end" ref={flip ? undefined : (el) => (anchorRefs.current[i] = el)} />
              </button>
              <div className="feat__detail" id={`${site.id}-${f.id}`}>
                <div>
                  <p className="feat__text">{f.detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="site__links">
          <a href={site.url} target="_blank" rel="noreferrer" className="btn btn-primary">
            Open the live site
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a href={site.code} target="_blank" rel="noreferrer" className="text-link">
            <SiGithub aria-hidden="true" />
            <span>Code</span>
          </a>
          {site.extra && (
            <a href={site.extra.href} target="_blank" rel="noreferrer" className="text-link">
              <span>{site.extra.label}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          )}
          <span className="site__stack">{site.stack}</span>
        </div>
      </div>

      <div className="browser">
        <div className="browser__frame">
          <div className="browser__bar">
            <Lock aria-hidden="true" className="browser__lock" />
            <span className="browser__url">{screen?.url ?? site.urlLabel}</span>
            <a
              href={site.url}
              target="_blank"
              rel="noreferrer"
              className="browser__open"
              aria-label={`Open ${site.name} in a new tab`}
            >
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="browser__screen" ref={screenRef}>
            {site.screens.map((s) => (
              <div key={s.id} className="frame__pane" data-active={s.id === screenId} aria-hidden={s.id !== screenId}>
                <img src={s.src} alt={s.alt} loading="lazy" decoding="async" width={1440} height={900} />
              </div>
            ))}
            <span
              key={feature.id}
              className="spot"
              style={{ left: `${feature.spot[0]}%`, top: `${feature.spot[1]}%` }}
              aria-hidden="true"
            />
            <span key={`scan-${scanKey}`} className="frame__scan" data-run={scanKey > 0} aria-hidden="true" />
          </div>
        </div>
        <p className="browser__note" aria-live="polite">
          <b>{feature.label}.</b> {screen?.note ?? "Captured from the live site."}
        </p>
      </div>
    </article>
  );
}

export default function Showcase() {
  return (
    <section id="sites" className="section" aria-labelledby="sites-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="sites-title" className="t-h2">
            Open them. They all work.
          </h2>
          <p className="t-lead">
            Each one is a concept build for a fictional business, so the brands are made up. Everything else is real:
            the booking flows, the 3D scenes and the checkout run in your browser, and Gaming Fever comes with an AI
            concierge and an owner portal. Pick a feature to see where it lives.
          </p>
        </header>
        {studioSites.map((s, i) => (
          <Site key={s.id} site={s} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
