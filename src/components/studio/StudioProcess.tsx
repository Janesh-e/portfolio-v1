import { studioLoop } from "@/data/content";

export default function StudioProcess() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="process-title" className="t-h2">
            How a project runs
          </h2>
          <p className="t-lead">You see real screens early and try the site on your own phone long before launch.</p>
        </header>

        <ol className="loop" aria-label="From the first talk to launch">
          <li className="loop__rail" aria-hidden="true">
            <span className="loop__pulse" />
            <span className="loop__pulse" />
          </li>
          {studioLoop.map((s) => (
            <li key={s.title} className="loop__step">
              <span className="loop__node" aria-hidden="true" />
              <h3 className="loop__title">{s.title}</h3>
              <p className="t-small">{s.text}</p>
              <p className="loop__where">{s.where}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
