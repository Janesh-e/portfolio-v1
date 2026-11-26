import { SiClaude, SiOpenai, SiGooglegemini, SiObsidian, SiGithub } from "react-icons/si";
import { loop } from "@/data/content";

const tools = [
  { name: "Claude Code", Icon: SiClaude, color: "#D97757" },
  { name: "Codex", Icon: SiOpenai, color: "#e8ecef" },
  { name: "Gemini", Icon: SiGooglegemini, color: "#8E75B2" },
  { name: "Obsidian", Icon: SiObsidian, color: "#7C3AED" },
  { name: "GitHub", Icon: SiGithub, color: "#e8ecef" },
];

export default function Process() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="process-title" className="t-h2">
            How I build with AI in the loop
          </h2>
          <p className="t-lead">
            I treat models and agents as part of the team. The same loop shipped a desktop app, a web platform, an
            Android app, a browser extension and their launch content.
          </p>
        </header>

        <ol className="loop" aria-label="The loop, from brief to ship">
          <li className="loop__rail" aria-hidden="true">
            <span className="loop__pulse" />
            <span className="loop__pulse" />
          </li>
          {loop.map((s) => (
            <li key={s.title} className="loop__step">
              <span className="loop__node" aria-hidden="true" />
              <h3 className="loop__title">{s.title}</h3>
              <p className="t-small">{s.text}</p>
              <p className="loop__where">{s.where}</p>
            </li>
          ))}
        </ol>

        <div className="tools" aria-label="Tools in the loop">
          <span className="t-small">In the loop daily</span>
          {tools.map(({ name, Icon, color }) => (
            <span key={name} className="tool">
              <Icon aria-hidden="true" style={{ color }} />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
