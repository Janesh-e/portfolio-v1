import { ArrowDown, Mail } from "lucide-react";
import { person, studioSites } from "@/data/content";

export const projectMail = `mailto:${person.email}?subject=${encodeURIComponent("Website: ")}`;

export default function StudioHero() {
  return (
    <section id="top" className="s-hero" aria-labelledby="s-hero-title">
      <div className="wrap">
        <div className="s-hero__head">
          <h1 id="s-hero-title" className="s-hero__title">
            Websites that do something.
          </h1>
          <div className="s-hero__side">
            <p className="s-hero__role">
              Bookings, storefronts, 3D showrooms and the owner portals behind them.{" "}
              <span>Designed and built by an engineer who can also put AI in them.</span>
            </p>
            <div className="s-hero__actions">
              <a href="#sites" className="btn btn-primary">
                <ArrowDown aria-hidden="true" />
                See the sites
              </a>
              <a href={projectMail} className="btn">
                <Mail aria-hidden="true" />
                Start a project
              </a>
            </div>
          </div>
        </div>

        <ul className="trio" aria-label="Three live sites">
          {studioSites.map((s, i) => (
            <li key={s.id} className="mini" style={{ "--i": i } as React.CSSProperties}>
              <a href={`#${s.id}`} aria-label={`${s.name}, ${s.kind}. See what it does`}>
                <span className="mini__frame">
                  <span className="mini__bar" aria-hidden="true">
                    <span className="mini__dot" />
                    {s.urlLabel.replace("janesh-e.github.io/demo-websites/", "")}
                  </span>
                  <span className="mini__shot">
                    <img src={s.page} alt="" width={800} decoding="async" />
                  </span>
                </span>
                <span className="mini__meta">
                  <span className="mini__name">{s.name}</span>
                  <span className="mini__kind">{s.kind}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="trio__hint">
          Three concept sites for made-up businesses, all live. Hover one to scroll through it.
        </p>
      </div>
    </section>
  );
}
