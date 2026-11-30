import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { products, studioAiIdeas } from "@/data/content";

const proof: Record<string, string> = {
  rheticus: "A learning app with nine AI agents working over one shared loop. Live on the Microsoft Store.",
  hustlrmate: "An accountability platform on web, Android and Chrome, with live chat and Razorpay payments.",
};

export default function StudioAI() {
  return (
    <section id="ai" className="section" aria-labelledby="ai-title">
      <div className="wrap ai">
        <div className="ai__copy">
          <header className="section-head ai__head">
            <h2 id="ai-title" className="t-h2">
              Need AI in it too?
            </h2>
            <p className="t-lead">
              AI is my main work. I build AI products from the model to the app people use, so adding it to your site is
              the same job, not a plugin bolted on.
            </p>
          </header>
          <ul className="ai__ideas" aria-label="Things AI could do on your site">
            {studioAiIdeas.map((idea) => (
              <li key={idea}>{idea}</li>
            ))}
          </ul>
          <p className="ai__try">
            All three are working in Gaming Fever: Fever Desk answers and books from the lounge’s own data, and the owner
            portal drafts replies to enquiries.{" "}
            <a href="#gaming-fever" className="text-link">
              <span>See them in action</span>
              <ArrowRight aria-hidden="true" />
            </a>
          </p>
        </div>

        <div className="ai__proof">
          <p className="ai__proof-label">Two AI products I built and shipped myself</p>
          <ul>
            {products.map((p) => (
              <li key={p.id} className="proof">
                <img className="case__icon" src={p.icon} alt="" width={48} height={48} />
                <div className="proof__body">
                  <h3 className="proof__name">{p.name}</h3>
                  <p className="t-small">{proof[p.id]}</p>
                  <a href={p.links[0].href} target="_blank" rel="noreferrer" className="text-link">
                    <span>{p.links[0].label}</span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/" className="text-link ai__more">
            <span>See my AI and ML work</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
