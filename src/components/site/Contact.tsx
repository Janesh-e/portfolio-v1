import { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { person, routes } from "@/data/content";

export default function Contact() {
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
            Start a conversation
          </h2>
          <p className="t-lead">Pick the one that fits. Each opens an email to me with the subject filled in.</p>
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

        <dl className="direct">
          <div>
            <dt>Email</dt>
            <dd>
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
            <dd>{person.location}</dd>
          </div>
        </dl>

        <footer className="footer">
          <span>© {new Date().getFullYear()} Janesh E</span>
          <span>Designed and built with AI in the loop. The field above is a live canvas.</span>
        </footer>
      </div>
    </section>
  );
}
