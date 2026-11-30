import { useEffect, useRef, useState } from "react";
import { certificates, education, experience, wins, type Certificate } from "@/data/content";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const providers = ["All", "NPTEL", "Udemy", "IIT Bombay"] as const;
const providerName: Record<Certificate["provider"], string> = {
  NPTEL: "NPTEL",
  Udemy: "Udemy",
  "IIT Bombay": "IIT Bombay Spoken Tutorial",
};

function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);
  const [lit, setLit] = useState<boolean[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const anchor = window.innerHeight * 0.62;
      const p = Math.min(1, Math.max(0, (anchor - r.top) / r.height));
      setProgress(p);
      const items = Array.from(el.querySelectorAll<HTMLElement>(".timeline__item"));
      setLit(items.map((it) => it.getBoundingClientRect().top + 14 < anchor));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  return (
    <ol className="timeline" ref={ref}>
      <li className="timeline__rail" aria-hidden="true">
        <span className="timeline__fill" style={{ ["--p" as string]: progress }} />
      </li>
      {experience.map((e, i) => (
        <li key={e.role} className="timeline__item" data-lit={lit[i] ?? false}>
          <p className="timeline__when">{e.when}</p>
          <h4 className="timeline__role">{e.role}</h4>
          <p className="timeline__org">{e.org}</p>
          <ul className="timeline__points">
            {e.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function Certificates() {
  const [filter, setFilter] = useState<(typeof providers)[number]>("All");
  const [open, setOpen] = useState<Certificate | null>(null);
  const shown = filter === "All" ? certificates : certificates.filter((c) => c.provider === filter);

  return (
    <div className="certs">
      <div className="certs__head">
        <h3 className="t-h3">Certificates</h3>
        <div className="filter" role="group" aria-label="Filter certificates by provider">
          {providers.map((p) => (
            <button key={p} type="button" aria-pressed={filter === p} onClick={() => setFilter(p)}>
              {p === "All" ? `All ${certificates.length}` : p}
            </button>
          ))}
        </div>
      </div>
      <div className="cert-grid">
        {shown.map((c) => (
          <button key={c.image} type="button" className="cert" onClick={() => setOpen(c)} aria-label={`View certificate: ${c.title}`}>
            <span className="cert__img">
              <img src={c.image} alt="" loading="lazy" decoding="async" />
            </span>
            <span className="cert__title">{c.title}</span>
            <span className="cert__meta">
              {providerName[c.provider]}, {c.date}
            </span>
          </button>
        ))}
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-4xl border-[var(--line-strong)] bg-[var(--surface)] p-4 sm:p-6">
          {open && (
            <>
              <DialogTitle className="pr-8 text-xl font-semibold">{open.title}</DialogTitle>
              <DialogDescription className="text-[var(--dim)]">
                {providerName[open.provider]}, {open.date}
              </DialogDescription>
              <img src={open.image} alt={`Certificate: ${open.title}, ${providerName[open.provider]}`} className="mt-2 max-h-[70vh] w-full rounded-lg object-contain" />
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function Record() {
  return (
    <section id="record" className="section" aria-labelledby="record-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="record-title" className="t-h2">
            The record
          </h2>
          <p className="t-lead">
            Voice AI at NetoAI, internships before it, a rover team, two degrees at once, and the competitions along the
            way.
          </p>
        </header>

        <div className="record">
          <div>
            <h3 className="label">Experience</h3>
            <Timeline />
          </div>
          <div>
            <h3 className="label">Education</h3>
            <div className="edu">
              {education.map((e) => (
                <div key={e.degree}>
                  <p className="edu__degree">{e.degree}</p>
                  <p className="t-small">{e.school}</p>
                  <p className="edu__meta">
                    <span>{e.when}</span>
                    <b>{e.score}</b>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="wins">
          {wins.map((w) => (
            <div key={w.what} className="win">
              <p className="win__when">{w.when}</p>
              <h3 className="win__what">{w.what}</h3>
              <p className="t-small">{w.detail}</p>
            </div>
          ))}
        </div>

        <Certificates />
      </div>
    </section>
  );
}
