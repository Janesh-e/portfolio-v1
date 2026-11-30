import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  SiPython,
  SiPytorch,
  SiTensorflow,
  SiScikitlearn,
  SiHuggingface,
  SiOpencv,
  SiLangchain,
  SiClaude,
  SiReact,
  SiFastapi,
  SiFlask,
  SiTauri,
  SiExpo,
  SiPostgresql,
  SiSqlite,
  SiDocker,
  SiGooglechrome,
  SiElevenlabs,
  SiGooglegemini,
  SiNvidia,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { alsoUsed, graphProjects, privateProjects, skillGroups, type GraphProjectId } from "@/data/content";
import { heat } from "@/lib/heat";
import { useInView, usePrefersReducedMotion } from "@/hooks/use-motion";

const ICONS: Record<string, { Icon: IconType; color: string }> = {
  python: { Icon: SiPython, color: "#4B8BBE" },
  pytorch: { Icon: SiPytorch, color: "#EE4C2C" },
  tensorflow: { Icon: SiTensorflow, color: "#FF8F00" },
  sklearn: { Icon: SiScikitlearn, color: "#F7931E" },
  huggingface: { Icon: SiHuggingface, color: "#FFD21E" },
  opencv: { Icon: SiOpencv, color: "#5C3EE8" },
  langchain: { Icon: SiLangchain, color: "#e8ecef" },
  claude: { Icon: SiClaude, color: "#D97757" },
  react: { Icon: SiReact, color: "#61DAFB" },
  fastapi: { Icon: SiFastapi, color: "#009688" },
  flask: { Icon: SiFlask, color: "#e8ecef" },
  tauri: { Icon: SiTauri, color: "#FFC131" },
  expo: { Icon: SiExpo, color: "#e8ecef" },
  postgres: { Icon: SiPostgresql, color: "#699ECA" },
  sqlite: { Icon: SiSqlite, color: "#6FB6E3" },
  docker: { Icon: SiDocker, color: "#2496ED" },
  chrome: { Icon: SiGooglechrome, color: "#4285F4" },
  elevenlabs: { Icon: SiElevenlabs, color: "#e8ecef" },
  gemini: { Icon: SiGooglegemini, color: "#8E75F0" },
  nvidia: { Icon: SiNvidia, color: "#76B900" },
};

type Focus = { kind: "skill"; id: string } | { kind: "proj"; id: GraphProjectId } | null;
type Wire = { key: string; d: string; from: [number, number]; to: [number, number] };

const DEMO = ["python", "rag", "react", "fastapi", "opencv", "agents", "docker", "hf"];

export default function Stack() {
  const allSkills = useMemo(() => skillGroups.flatMap((g) => g.skills), []);
  const skillById = useMemo(() => Object.fromEntries(allSkills.map((s) => [s.id, s])), [allSkills]);
  const skillsByProject = useMemo(() => {
    const m: Record<string, string[]> = {};
    for (const s of allSkills) for (const p of s.used) (m[p] ||= []).push(s.id);
    return m;
  }, [allSkills]);

  const [focus, setFocus] = useState<Focus>(null);
  const [pinned, setPinned] = useState<Focus>(null);
  const [touched, setTouched] = useState(false);
  const [wires, setWires] = useState<Wire[]>([]);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const reduce = usePrefersReducedMotion();
  const [sectionRef, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });

  const skillEls = useRef<Record<string, HTMLButtonElement | null>>({});
  const projEls = useRef<Record<string, HTMLButtonElement | null>>({});

  const current = focus ?? pinned;

  // the idle demo: walk through a few tools until the visitor takes over
  const [demo, setDemo] = useState(0);
  useEffect(() => {
    if (touched || !inView || reduce) return;
    const t = setInterval(() => setDemo((i) => (i + 1) % DEMO.length), 2800);
    return () => clearInterval(t);
  }, [touched, inView, reduce]);
  const raw: Focus = current ?? (!touched && inView && !reduce ? { kind: "skill", id: DEMO[demo] } : null);
  const shownKey = raw ? `${raw.kind}:${raw.id}` : "";
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const shown = useMemo(() => raw, [shownKey]);

  const links = useMemo(() => {
    if (!shown) return { skills: new Set<string>(), projects: new Set<string>() };
    if (shown.kind === "skill") return { skills: new Set([shown.id]), projects: new Set<string>(skillById[shown.id]?.used ?? []) };
    return { skills: new Set(skillsByProject[shown.id] ?? []), projects: new Set<string>([shown.id]) };
  }, [shown, skillById, skillsByProject]);

  const measure = useCallback(() => {
    const root = sectionRef.current;
    if (!root) return;
    const R = root.getBoundingClientRect();
    setBox({ w: R.width, h: R.height });
    if (!shown) {
      setWires([]);
      return;
    }
    const pairs: [string, string][] =
      shown.kind === "skill"
        ? (skillById[shown.id]?.used ?? []).map((p) => [shown.id, p])
        : (skillsByProject[shown.id] ?? []).map((s) => [s, shown.id]);
    const next: Wire[] = [];
    for (const [sid, pid] of pairs) {
      const a = skillEls.current[sid]?.getBoundingClientRect();
      const b = projEls.current[pid]?.querySelector(".proj__dot")?.getBoundingClientRect();
      if (!a || !b) continue;
      const horizontal = b.left > a.right - 8;
      let from: [number, number];
      let to: [number, number];
      let d: string;
      if (horizontal) {
        from = [a.right - R.left, a.top + a.height / 2 - R.top];
        to = [b.left + b.width / 2 - R.left, b.top + b.height / 2 - R.top];
        const dx = Math.max(60, (to[0] - from[0]) * 0.5);
        d = `M${from[0]},${from[1]} C${from[0] + dx},${from[1]} ${to[0] - dx},${to[1]} ${to[0]},${to[1]}`;
      } else {
        from = [a.left + a.width / 2 - R.left, a.bottom - R.top];
        to = [b.left + b.width / 2 - R.left, b.top + b.height / 2 - R.top];
        const dy = Math.max(60, (to[1] - from[1]) * 0.5);
        d = `M${from[0]},${from[1]} C${from[0]},${from[1] + dy} ${to[0]},${to[1] - dy} ${to[0]},${to[1]}`;
      }
      next.push({ key: `${sid}>${pid}`, d, from, to });
    }
    setWires(next);
  }, [shown, skillById, skillsByProject, sectionRef]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    if (!shown) return;
    let raf = 0;
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          measure();
        });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [shown, measure]);

  const take = (f: Focus) => {
    setTouched(true);
    setFocus(f);
  };
  const pin = (f: Focus) => {
    setTouched(true);
    setPinned((p) => (p && f && p.kind === f.kind && p.id === f.id ? null : f));
  };

  const skillState = (id: string) => (!shown ? undefined : shown.kind === "skill" && shown.id === id ? "on" : links.skills.has(id) ? "linked" : "off");
  const projState = (id: string) => (!shown ? undefined : shown.kind === "proj" && shown.id === id ? "on" : links.projects.has(id) ? "linked" : "off");

  return (
    <section id="stack" className="section" aria-labelledby="stack-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="stack-title" className="t-h2">
            Tools, wired to where I used them
          </h2>
          <p className="t-lead">
            Point at a tool to see the projects it went into, or at a project to see what it was built with. Every line
            is a real dependency, not a self-rating.
          </p>
        </header>

        <div className="stack" ref={sectionRef} onMouseLeave={() => setFocus(null)}>
          <svg className="stack__wires" width={box.w} height={box.h} aria-hidden="true">
            <defs>
              {wires.map((w) => (
                <linearGradient key={w.key} id={`g-${w.key.replace(/[^a-z0-9]/gi, "")}`} gradientUnits="userSpaceOnUse" x1={w.from[0]} y1={w.from[1]} x2={w.to[0]} y2={w.to[1]}>
                  <stop offset="0" stopColor={heat(0.15)} />
                  <stop offset="0.6" stopColor={heat(0.6)} />
                  <stop offset="1" stopColor={heat(1)} />
                </linearGradient>
              ))}
            </defs>
            {wires.map((w, i) => (
              <path
                key={`${w.key}-${shown?.kind}-${shown?.id}`}
                d={w.d}
                pathLength={1}
                stroke={`url(#g-${w.key.replace(/[^a-z0-9]/gi, "")})`}
                style={{ ["--len" as string]: 1, ["--delay" as string]: `${i * 0.05}s` }}
              />
            ))}
          </svg>

          <div className="stack__groups">
            {skillGroups.map((g) => (
              <div key={g.title} className="stack__group">
                <h3>{g.title}</h3>
                <div className="chips">
                  {g.skills.map((s) => {
                    const icon = s.icon ? ICONS[s.icon] : undefined;
                    return (
                      <button
                        key={s.id}
                        ref={(el) => (skillEls.current[s.id] = el)}
                        type="button"
                        className="skill"
                        data-state={skillState(s.id)}
                        aria-pressed={pinned?.kind === "skill" && pinned.id === s.id}
                        aria-describedby="stack-hint"
                        onMouseEnter={() => take({ kind: "skill", id: s.id })}
                        onFocus={() => take({ kind: "skill", id: s.id })}
                        onBlur={() => setFocus(null)}
                        onClick={() => pin({ kind: "skill", id: s.id })}
                      >
                        {icon && <icon.Icon aria-hidden="true" style={{ color: icon.color }} />}
                        {s.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <p className="stack__also">
              <span className="ink">Also used:</span> {alsoUsed.join(", ")}.
            </p>
          </div>

          <div className="stack__side">
            <ul className="stack__projects" aria-label="Projects">
              {graphProjects.map((p, i) => (
                <li key={p.id}>
                  <button
                    ref={(el) => (projEls.current[p.id] = el)}
                    type="button"
                    className="proj"
                    data-state={projState(p.id)}
                    style={{ ["--w" as string]: heat(0.45 + (i / graphProjects.length) * 0.55) }}
                    aria-pressed={pinned?.kind === "proj" && pinned.id === p.id}
                    aria-describedby="stack-hint"
                    onMouseEnter={() => take({ kind: "proj", id: p.id })}
                    onFocus={() => take({ kind: "proj", id: p.id })}
                    onBlur={() => setFocus(null)}
                    onClick={() => pin({ kind: "proj", id: p.id })}
                  >
                    <span className="proj__dot" aria-hidden="true" />
                    {p.name}
                    {privateProjects[p.id] && <span className="proj__private">private</span>}
                  </button>
                </li>
              ))}
            </ul>
            <p id="stack-hint" className="stack__hint">
              {shown && shown.kind === "skill"
                ? `${skillById[shown.id]?.name}: used in ${links.projects.size} ${links.projects.size === 1 ? "project" : "projects"}.`
                : shown && shown.kind === "proj"
                  ? `${graphProjects.find((p) => p.id === shown.id)?.name}: built with ${links.skills.size} of these tools.${
                      privateProjects[shown.id as GraphProjectId] ? ` ${privateProjects[shown.id as GraphProjectId]}` : ""
                    }`
                  : "Tap a tool or a project to pin it."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
