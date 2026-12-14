import { motion } from "framer-motion";
import {
  Boxes,
  ClipboardList,
  Database,
  KeyRound,
  Layers,
  LayoutTemplate,
  ListOrdered,
  LogIn,
  Network,
  RefreshCw,
  ShieldCheck,
  Webhook,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

// icon: a devicon class name or a lucide component.
// Names that change with the language come from translations (skills.names).
const GROUPS = [
  {
    key: "languages",
    skills: [
      { name: "Java", icon: "devicon-java-plain", main: true },
      { name: "SQL", icon: Database },
      { name: "JavaScript", icon: "devicon-javascript-plain" },
      { name: "C", icon: "devicon-c-plain" },
      { name: "Python", icon: "devicon-python-plain" },
    ],
  },
  {
    key: "backend",
    skills: [
      { name: "Spring Boot", icon: "devicon-spring-original", main: true },
      { name: "Spring Security", icon: ShieldCheck },
      { name: "JPA / Hibernate", icon: "devicon-hibernate-plain" },
      { id: "rest", icon: Webhook },
      { name: "OAuth2", icon: LogIn },
      { name: "JWT", icon: KeyRound },
      { name: "Node.js", icon: "devicon-nodejs-plain" },
    ],
  },
  {
    key: "databases",
    skills: [
      { name: "MySQL", icon: "devicon-mysql-original" },
      { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
      { name: "SQLite", icon: "devicon-sqlite-plain" },
      { name: "Flyway", icon: ListOrdered },
    ],
  },
  {
    key: "infra",
    skills: [
      { name: "Docker", icon: "devicon-docker-plain" },
      { name: "Linux", icon: "devicon-linux-plain" },
      { name: "Git / GitHub", icon: "devicon-git-plain" },
      { id: "network", icon: Network },
      { id: "aws", icon: "devicon-amazonwebservices-plain-wordmark" },
    ],
  },
  {
    key: "frontend",
    skills: [
      { name: "React", icon: "devicon-react-original" },
      { name: "HTML", icon: "devicon-html5-plain" },
      { name: "CSS", icon: "devicon-css3-plain" },
    ],
  },
  {
    key: "practices",
    skills: [
      { id: "oop", icon: Boxes },
      { name: "SOLID", icon: Layers },
      { name: "MVC", icon: LayoutTemplate },
      { id: "requirements", icon: ClipboardList },
      { id: "agile", icon: RefreshCw },
    ],
  },
];

const row = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.04 },
  },
};

const chip = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function Skills() {
  const { t } = useLanguage();
  const s = t.skills;

  return (
    <section className="skills-section" id="skills">
      <p className="section-label">{s.label}</p>
      <h2 className="section-title">
        {s.title} <span className="dim">{s.titleDim}</span>
      </h2>

      <div className="skills-rows">
        {GROUPS.map((group) => (
          <motion.div
            key={group.key}
            className="skills-row"
            variants={row}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h3>{s.groups[group.key]}</h3>
            <ul>
              {group.skills.map(({ id, name, icon: Icon, main }) => (
                <motion.li
                  key={id || name}
                  className={`skill-chip ${main ? "main" : ""}`}
                  variants={chip}
                >
                  {typeof Icon === "string" ? (
                    <i className={Icon} aria-hidden="true" />
                  ) : (
                    <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                  )}
                  {name || s.names[id]}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
