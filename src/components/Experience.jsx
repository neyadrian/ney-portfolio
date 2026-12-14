import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Briefcase, ChevronDown, GraduationCap } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const LINKEDIN_URL = "https://www.linkedin.com/in/ney-adrian-casimiro-oliveira-567b902bb/";

// Public credential pages; certificates without one render as plain cards
const CREDENTIALS = {
  java: "https://www.udemy.com/certificate/UC-84cb587a-64c3-44ae-8712-e0df8125a400/",
};

const CERTS_PREVIEW = 6;

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

function Certificate({ cert }) {
  const href = CREDENTIALS[cert.key];
  const Tag = href ? "a" : "div";
  const linkProps = href ? { href, target: "_blank", rel: "noreferrer" } : {};

  return (
    <Tag className="cert-card" {...linkProps}>
      <span className="cert-icon" aria-hidden="true">
        <Award size={18} strokeWidth={1.8} />
      </span>
      <span className="cert-text">
        <span className="cert-title">{cert.title}</span>
        <span className="cert-meta">
          {cert.issuer} · {cert.date}
        </span>
      </span>
      {href && <ArrowUpRight className="cert-arrow" size={16} aria-hidden="true" />}
    </Tag>
  );
}

function TimelineItem({ item, currentLabel }) {
  const Icon = item.type === "work" ? Briefcase : GraduationCap;

  return (
    <motion.li className="timeline-item" {...reveal}>
      <span className={`timeline-node ${item.current ? "current" : ""}`} aria-hidden="true">
        <Icon size={16} strokeWidth={2} />
      </span>
      <div className="timeline-card">
        <div className="timeline-top">
          <h4>{item.role}</h4>
          <span className="timeline-date">{item.date}</span>
        </div>
        <p className="timeline-org">
          {item.org}
          {item.current && <span className="timeline-now">{currentLabel}</span>}
        </p>
        {item.desc && <p className="timeline-desc">{item.desc}</p>}
        {item.tags && (
          <div className="timeline-tags">
            {item.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </motion.li>
  );
}

export default function Experience() {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const e = t.experience;
  const certs = showAll ? e.certs : e.certs.slice(0, CERTS_PREVIEW);

  return (
    <section className="experience-section" id="experience">
      <p className="section-label">{e.label}</p>
      <h2 className="section-title">
        {e.title} <span className="dim">{e.titleDim}</span>
      </h2>

      {["work", "study"].map((type) => (
        <div key={type} className="timeline-group">
          <h3>{e[type]}</h3>
          <ol className="timeline">
            {e.items
              .filter((item) => item.type === type)
              .map((item) => (
                <TimelineItem key={item.key} item={item} currentLabel={e.current} />
              ))}
          </ol>
        </div>
      ))}

      <div className="certs">
        <div className="certs-head">
          <h3>{e.certsTitle}</h3>
          <a href={`${LINKEDIN_URL}details/certifications/`} target="_blank" rel="noreferrer">
            {e.certsLinkedin} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
        <motion.div className="certs-grid" id="certs-grid" {...reveal}>
          {certs.map((cert) => (
            <Certificate key={cert.key} cert={cert} />
          ))}
        </motion.div>
        <button
          type="button"
          className="certs-toggle"
          aria-expanded={showAll}
          aria-controls="certs-grid"
          onClick={() => setShowAll((v) => !v)}
        >
          {showAll ? e.certsLess : `${e.certsMore} (${e.certs.length})`}
          <ChevronDown size={16} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
