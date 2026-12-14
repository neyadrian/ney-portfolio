import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { RESUMES } from "../lib/resumes";

const PHONE = "+55 88 99331-8560";
const WHATSAPP_URL = "https://wa.me/5588993318560";

const contacts = [
  {
    label: "LinkedIn",
    handle: "Ney Adrian Casimiro",
    href: "https://www.linkedin.com/in/ney-adrian-casimiro-oliveira-567b902bb/",
  },
  { label: "GitHub", handle: "@neyadrian", href: "https://github.com/neyadrian" },
  { label: "Commit Card", handle: "commitcard.com.br", href: "https://commitcard.com.br" },
];

export default function Footer() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  const f = t.footer;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PHONE);
    } catch {
      return; // the number stays visible and selectable
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const navLinks = ["home", "about", "skills", "projects"];

  return (
    <footer id="contact" className="site-footer">
      <div className="footer-aurora" aria-hidden="true" />

      <div className="footer-main">
        <h2 className="footer-heading">{f.ready}</h2>
        <p className="footer-sub">{f.sub}</p>

        <div className="footer-phone">
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${PHONE}`}>
            <i className="ri-whatsapp-line" aria-hidden="true" />
            {PHONE}
          </a>
          <button type="button" onClick={copyPhone} aria-live="polite">
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copied ? f.copied : f.copy}
          </button>
        </div>
      </div>

      <div className="footer-columns">
        <ul className="footer-contacts">
          {contacts.map((c) => (
            <li key={c.label}>
              <a href={c.href} target="_blank" rel="noreferrer">
                <span>{c.label}</span>
                <span className="footer-handle">{c.handle}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <div className="footer-aside">
          <div className="footer-links">
            <p>{f.resume}</p>
            <div>
              <a href={RESUMES.pt} target="_blank" rel="noreferrer">
                <FileText size={14} aria-hidden="true" /> {f.resumePt}
              </a>
              <a href={RESUMES.en} target="_blank" rel="noreferrer">
                <FileText size={14} aria-hidden="true" /> {f.resumeEn}
              </a>
            </div>
          </div>
          <nav className="footer-links" aria-label={f.navigate}>
            <p>{f.navigate}</p>
            <div>
              {navLinks.map((id) => (
                <a key={id} href={`#${id}`}>{t.nav[id]}</a>
              ))}
            </div>
          </nav>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Ney Adrian · Acopiara, Ceará</span>
        <a href="#home">
          {f.top} <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
