import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Download, Menu, X } from "lucide-react";
import Mark from "./Mark";
import { person } from "@/data/content";

type NavLink = { id: string; label: string };

const homeLinks: NavLink[] = [
  { id: "work", label: "Work" },
  { id: "ml", label: "ML projects" },
  { id: "process", label: "How I work" },
  { id: "stack", label: "Stack" },
  { id: "record", label: "Record" },
  { id: "contact", label: "Contact" },
];

const cvAction = (
  <a href={person.cv} download="Janesh_E_CV.pdf" className="btn nav__cta">
    <Download aria-hidden="true" />
    CV
  </a>
);

const cvSheetAction = (
  <a href={person.cv} download="Janesh_E_CV.pdf" className="btn btn-primary">
    <Download aria-hidden="true" />
    Download CV
  </a>
);

type Props = {
  links?: NavLink[];
  /** where the mark goes: the top of this page, or back to the main portfolio */
  home?: { to: string; label: string };
  action?: ReactNode;
  sheetAction?: ReactNode;
  /** extra links at the end of the phone sheet, such as a way back to the portfolio */
  sheetExtra?: { to: string; label: string }[];
};

export default function Nav({
  links = homeLinks,
  home,
  action = cvAction,
  sheetAction = cvSheetAction,
  sheetExtra = [],
}: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const top = () => {
      if (window.scrollY < window.innerHeight * 0.5) setActive(null);
    };
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, [links]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const tab = open ? 0 : -1;

  return (
    <>
      <header className="nav" data-scrolled={scrolled || open}>
        <div className="wrap nav__inner">
          {home ? (
            <Link to={home.to} className="nav__mark" aria-label={home.label}>
              <Mark className="nav__mark-glyph" />
              Janesh E
            </Link>
          ) : (
            <a href="#top" className="nav__mark" aria-label="Janesh E, back to top">
              <Mark className="nav__mark-glyph" />
              Janesh E
            </a>
          )}
          <nav aria-label="Sections" className="nav__links">
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} className="nav__link" aria-current={active === l.id ? "true" : undefined}>
                {l.label}
              </a>
            ))}
          </nav>
          {action}
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="nav-sheet"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
      <div id="nav-sheet" className="nav-sheet" data-open={open} aria-hidden={!open} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} tabIndex={tab}>
            {l.label}
          </a>
        ))}
        {sheetExtra.map((l) => (
          <Link key={l.to} to={l.to} tabIndex={tab} className="nav-sheet__extra">
            {l.label}
          </Link>
        ))}
        {/* the closed sheet is visibility: hidden, so nothing in it takes focus */}
        {sheetAction}
      </div>
    </>
  );
}
