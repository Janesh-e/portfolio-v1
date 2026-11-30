import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Copy, MapPin, Phone } from "lucide-react";
import { SiGithub, SiGmail, SiLinkedin } from "react-icons/si";
import { person, routes as homeRoutes } from "@/data/content";

type Route = { who: string; what: string; subject: string };

type Props = {
  title?: string;
  lead?: string;
  routes?: Route[];
  /** a line under the routes, pointing to the other page */
  aside?: ReactNode;
  footerNote?: ReactNode;
};

const homeAside = (
  <p className="routes__aside">
    Need a website for your business?
    <Link to="/studio" className="text-link">
      <span>See my web work</span>
      <ArrowRight aria-hidden="true" />
    </Link>
  </p>
);

const homeFooter = (
  <>
    <span>Designed and built with AI in the loop. The field above is a live canvas.</span>
    <Link to="/studio" className="link">
      Web work
    </Link>
  </>
);

export default function Contact({
  title = "Start a conversation",
  lead = "Pick the one that fits. Each opens an email to me with the subject filled in.",
  routes = homeRoutes,
  aside = homeAside,
  footerNote = homeFooter,
}: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap">
        <header className="section-head">
          <h2 id="contact-title" className="t-h2">
            {title}
          </h2>
          <p className="t-lead">{lead}</p>
        </header>

        <ul className="routes">
          {routes.map((r) => (
            <li key={r.who} className="route">
              <a href={`mailto:${person.email}?subject=${encodeURIComponent(r.subject)}`}>
                <span className="route__who">{r.who}</span>
                <span className="route__what">{r.what}</span>
                <span className="route__go" aria-hidden="true">
                  <ArrowRight />
                </span>
              </a>
            </li>
          ))}
        </ul>
        {aside}

        <dl className="direct">
          <div>
            <dt>Email</dt>
            <dd>
              <SiGmail aria-hidden="true" className="direct__icon" style={{ color: "#EA4335" }} />
              <a href={`mailto:${person.email}`} className="link">
                {person.email}
              </a>
              <button type="button" className="copy-btn" onClick={copy} data-done={copied}>
                {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                {copied ? "Copied" : "Copy"}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied" : ""}
              </span>
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <Phone aria-hidden="true" className="direct__icon" />
              <a href={person.phoneHref} className="link">
                {person.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt>Code and profile</dt>
            <dd>
              <a href={person.github} target="_blank" rel="noreferrer" className="text-link">
                <SiGithub aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a href={person.linkedin} target="_blank" rel="noreferrer" className="text-link">
                <SiLinkedin aria-hidden="true" style={{ color: "#0A66C2" }} />
                <span>LinkedIn</span>
              </a>
            </dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>
              <MapPin aria-hidden="true" className="direct__icon" />
              {person.location}
            </dd>
          </div>
        </dl>

        <footer className="footer">
          <span>© {new Date().getFullYear()} Janesh E</span>
          {footerNote}
        </footer>
      </div>
    </section>
  );
}
