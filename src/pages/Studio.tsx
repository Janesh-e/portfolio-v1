import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Mail } from "lucide-react";
import Nav from "@/components/site/Nav";
import PageField from "@/components/site/PageField";
import Contact from "@/components/site/Contact";
import StudioHero, { projectMail } from "@/components/studio/StudioHero";
import Showcase from "@/components/studio/Showcase";
import ClientMap from "@/components/studio/ClientMap";
import Offers from "@/components/studio/Offers";
import StudioAI from "@/components/studio/StudioAI";
import StudioProcess from "@/components/studio/StudioProcess";
import { studioRoutes } from "@/data/content";

const links = [
  { id: "sites", label: "Sites" },
  { id: "clients", label: "Clients" },
  { id: "services", label: "Services" },
  { id: "ai", label: "AI" },
  { id: "process", label: "How it works" },
  { id: "contact", label: "Contact" },
];

const TITLE = "Websites by Janesh E";
const DESCRIPTION =
  "Booking sites, storefronts, interactive 3D, AI concierges and owner portals for small businesses, designed and built by Janesh E. Three live concept sites to try.";

export default function Studio() {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const prev = { title: document.title, description: meta?.content };
    document.title = TITLE;
    if (meta) meta.content = DESCRIPTION;
    return () => {
      document.title = prev.title;
      if (meta && prev.description) meta.content = prev.description;
    };
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <PageField />
      <Nav
        links={links}
        home={{ to: "/", label: "Janesh E, main portfolio" }}
        action={
          <a href={projectMail} className="btn nav__cta">
            <Mail aria-hidden="true" />
            Start a project
          </a>
        }
        sheetAction={
          <a href={projectMail} className="btn btn-primary">
            <Mail aria-hidden="true" />
            Start a project
          </a>
        }
        sheetExtra={[{ to: "/", label: "AI and ML work" }]}
      />
      <main id="main" className="page-content">
        <StudioHero />
        <Showcase />
        <ClientMap />
        <Offers />
        <StudioAI />
        <StudioProcess />
        <Contact
          title="Tell me about your business"
          lead="Pick the closest fit. Each one opens an email to me with the subject filled in. A rough idea is enough to start."
          routes={studioRoutes}
          aside={null}
          footerNote={
            <Link to="/" className="text-link footer__back">
              <span>Looking for my AI and ML work? Main portfolio</span>
              <ArrowRight aria-hidden="true" />
            </Link>
          }
        />
      </main>
    </>
  );
}
