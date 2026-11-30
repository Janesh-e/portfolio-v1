import { studioOffers, studioSites } from "@/data/content";

const nameOf = Object.fromEntries(studioSites.map((s) => [s.id, s.name]));

export default function Offers() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="services-title" className="t-h2">
            What I can build for you
          </h2>
          <p className="t-lead">
            There are no fixed packages. Every project is quoted after a short conversation about what you need. These
            are the kinds of work I take on.
          </p>
        </header>

        <ul className="offers">
          {studioOffers.map((o) => (
            <li key={o.title} className="offer">
              <h3 className="offer__title">{o.title}</h3>
              <p className="offer__text">{o.text}</p>
              {o.seen.length > 0 && (
                <p className="offer__seen">
                  <span>Seen in</span>
                  {o.seen.map((id) => (
                    <a key={id} href={`#${id}`} className="chip chip--link">
                      {nameOf[id]}
                    </a>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
