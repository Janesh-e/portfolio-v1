import { useState } from "react";
import { ArrowDown, Download } from "lucide-react";
import AttentionField from "./AttentionField";
import { person } from "@/data/content";

export default function Hero() {
  const [step, setStep] = useState(1000);
  const [query, setQuery] = useState<{ x: number; y: number; k: number; live: boolean } | null>(null);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <AttentionField className="hero__canvas" onStep={setStep} onQuery={setQuery} />
      <div className="hero__scrim" />

      <div className="wrap hero__inner">
        <h1 id="hero-title" className="t-display">
          <span className="hero__name">Janesh E</span>
        </h1>

        <p className="hero__role">
          AI/ML engineer. <span>I build models, and the products that put them to work.</span>
        </p>

        <p className="t-lead hero__sub">
          I work across the whole life of an AI product, from LLM and voice agents to computer vision: the model, the
          system around it, and the interface people use. I learn by building, and I treat AI as a collaborator at every step, from the first idea to the
          release.
        </p>

        <div className="hero__actions">
          <a href="#work" className="btn btn-primary">
            <ArrowDown aria-hidden="true" />
            See the work
          </a>
          <a href={person.cv} download="Janesh_E_CV.pdf" className="btn">
            <Download aria-hidden="true" />
            Download CV
          </a>
        </div>
      </div>

      <div className="hero__meter t-mono" aria-hidden="true">
        {step >= 0 ? (
          <span>
            denoising <b>t = {String(step).padStart(4, " ")}</b>
          </span>
        ) : (
          <>
            <span>
              query <b>({query?.x ?? 0}, {query?.y ?? 0})</b>
            </span>
            <span>
              top-k <b>{query?.k ?? 0}</b> · {query?.live ? "following your pointer" : "move your pointer here"}
            </span>
          </>
        )}
      </div>
    </section>
  );
}
