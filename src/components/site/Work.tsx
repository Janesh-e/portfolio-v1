import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { products, type Product, type Screen } from "@/data/content";
import { useInView } from "@/hooks/use-motion";

function Pane({ screen, active, inView }: { screen: Screen; active: boolean; inView: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (active && inView) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [active, inView]);

  if (screen.kind === "widgets") {
    return (
      <div className="widgets">
        <img src="/work/hustlrmate/widget-today.webp" alt="HustlrMate Android widget: October streak calendar and today's tasks, 1 of 4 done" loading="lazy" width={720} height={344} />
        <img src="/work/hustlrmate/widget-focus.webp" alt="HustlrMate Android widget: a focus block with 16 minutes left, Pause and Finish" loading="lazy" width={720} height={344} />
      </div>
    );
  }

  if (screen.kind === "film") {
    return (
      <div className="film">
        <video
          ref={videoRef}
          src="/work/hustlrmate/film.mp4"
          poster="/work/hustlrmate/film-poster.webp"
          muted
          loop
          playsInline
          controls
          preload="none"
          aria-label="HustlrMate launch film"
        />
        <p className="t-body">
          You said you'd start on Monday. Three weeks later, it's Monday again. A split-flap clock, the product's own
          instrument, carries the story. Made in HTML and rendered to video.
        </p>
      </div>
    );
  }

  return <img src={screen.src} alt={screen.alt} loading="lazy" decoding="async" />;
}

function Viewer({ product }: { product: Product }) {
  const [current, setCurrent] = useState(0);
  const [scanKey, setScanKey] = useState(0);
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.25 });
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    if (i === current) return;
    setCurrent(i);
    setScanKey((k) => k + 1);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const n = product.screens.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (current + 1) % n;
    if (e.key === "ArrowLeft") next = (current - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      select(next);
      tabRefs.current[next]?.focus();
    }
  };

  const screen = product.screens[current];

  return (
    <div className="viewer" ref={ref}>
      <div className="tabs" role="tablist" aria-label={`${product.name} screens`} onKeyDown={onKey}>
        {product.screens.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => (tabRefs.current[i] = el)}
            role="tab"
            type="button"
            id={`${id}-tab-${s.id}`}
            aria-selected={i === current}
            aria-controls={`${id}-panel`}
            tabIndex={i === current ? 0 : -1}
            className="tab"
            onClick={() => select(i)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div
        className="frame"
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${screen.id}`}
      >
        {product.screens.map((s, i) => (
          <div
            key={s.id}
            className={`frame__pane${s.kind !== "image" ? " frame__pane--stage" : ""}`}
            data-active={i === current}
            aria-hidden={i !== current}
          >
            <Pane screen={s} active={i === current} inView={inView} />
          </div>
        ))}
        <span key={scanKey} className="frame__scan" data-run={scanKey > 0} aria-hidden="true" />
      </div>

      <p className="viewer__note" aria-live="polite">
        {screen.note}
      </p>
    </div>
  );
}

function Case({ product, flip }: { product: Product; flip?: boolean }) {
  return (
    <article className={`case${flip ? " case--flip" : ""}`} aria-labelledby={`${product.id}-name`}>
      <div className="case__copy">
        <div className="case__brand">
          <img className="case__icon" src={product.icon} alt="" width={48} height={48} />
          <div>
            <h3 id={`${product.id}-name`} className="t-h3">
              {product.name}
            </h3>
            <span className="case__live">
              <span className="pulse-dot" aria-hidden="true" />
              {product.status}
            </span>
          </div>
        </div>
        <p className="t-body ink">{product.line}</p>
        <dl className="facts">
          {product.facts.map((f) => (
            <div key={f.term}>
              <dt>{f.term}</dt>
              <dd>{f.detail}</dd>
            </div>
          ))}
        </dl>
        <div className="case__links">
          {product.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="text-link">
              <span>{l.label}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <Viewer product={product} />
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="work-title" className="t-h2">
            Two products, shipped end to end
          </h2>
          <p className="t-lead">
            Both are live. I did the product thinking, the AI systems, the engineering on every platform, the brand and
            the launch content.
          </p>
        </header>
        {products.map((p, i) => (
          <Case key={p.id} product={p} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
