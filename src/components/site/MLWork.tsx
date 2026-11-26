import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { mlProjects } from "@/data/content";
import MLFigure from "./MLFigures";

export default function MLWork() {
  const [active, setActive] = useState(0);
  const current = mlProjects[active];

  return (
    <section id="ml" className="section" aria-labelledby="ml-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="ml-title" className="t-h2">
            Machine learning, from agents to rovers
          </h2>
          <p className="t-lead">
            Language models with memory and retrieval, vision on satellite imagery, classifiers, and the navigation code
            for a Mars rover. Choose a project to see what its model does.
          </p>
        </header>

        <div className="ml">
          <div className="ml__figure">
            <div className="figure">
              <MLFigure key={current.id} domain={current.domain} />
            </div>
            <p className="figure__caption" aria-live="polite">
              {current.figure}
            </p>
          </div>

          <ul className="ml__list">
            {mlProjects.map((p, i) => {
              const on = i === active;
              return (
                <li key={p.id} className="ml__row" data-active={on}>
                  <button
                    type="button"
                    className="ml__btn"
                    aria-expanded={on}
                    aria-controls={`ml-${p.id}`}
                    onClick={() => setActive(i)}
                  >
                    <span className="ml__name">{p.name}</span>
                    <span className="ml__domain">{p.domainLabel}</span>
                  </button>
                  <div className="ml__detail" id={`ml-${p.id}`}>
                    <div>
                      <div className="ml__detail-inner">
                        <p className="t-body">{p.summary}</p>
                        {p.result && (
                          <p className="ml__result">
                            <b>{p.result.value}</b> {p.result.label}
                          </p>
                        )}
                        <div className="chips" aria-label="Built with">
                          {p.stack.map((s) => (
                            <span key={s} className="chip">
                              {s}
                            </span>
                          ))}
                        </div>
                        {p.link && (
                          <a href={p.link.href} target="_blank" rel="noreferrer" className="text-link" tabIndex={on ? 0 : -1}>
                            <span>{p.link.label}</span>
                            <ArrowUpRight aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
