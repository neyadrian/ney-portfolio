import { useEffect, useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import FlowButton from "./FlowButton";
import GlassFold from "./GlassFold";

const projectMeta = [
  {
    key: "commitcard",
    tags: ["Java", "Spring Boot", "GitHub OAuth"],
    link: "https://commitcard.com.br",
    featured: true,
  },
  {
    key: "sigape",
    tags: ["React", "Node.js", "Express", "MySQL", "Docker"],
    link: "https://github.com/1tal0/sigape",
    featured: true,
  },
  {
    key: "consolen2",
    tags: ["Java", "Spring Boot", "Linux", "DNS/DHCP", "OpenSSL"],
    link: "https://github.com/neyadrian/console-n2",
    featured: true,
  },
  {
    key: "banco",
    tags: ["Java", "Swing", "MySQL", "MVC"],
    link: "https://github.com/neyadrian/projeto-banc-rio",
  },
  {
    key: "gps",
    tags: ["C", "Graphs", "Dijkstra"],
    link: "https://github.com/neyadrian/sistema-gps",
  },
  {
    key: "cinema",
    tags: ["Java", "OOP", "Arrays"],
    link: "https://github.com/neyadrian/sistema-cinema",
  },
  {
    key: "rh",
    tags: ["Java", "OOP", "Collections"],
    link: "https://github.com/neyadrian/gestao-rh",
  },
  {
    key: "logitrack",
    tags: ["Java", "Design Patterns", "SOLID"],
    link: "https://github.com/neyadrian/Logi-Track",
  },
  {
    key: "supermercado",
    tags: ["Java", "Sockets", "TCP/UDP"],
    link: "https://github.com/neyadrian/sistema-supermercado",
  },
  {
    key: "geladao",
    tags: ["Java", "Spring Boot", "Estoque"],
    link: "https://github.com/neyadrian/geladao-bebidas",
    featured: true,
  },
];

export default function Projects() {
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".fade-up").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
            });
          }
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const featuredProjects = projectMeta.filter((p) => p.featured);
  const rest = projectMeta.filter((p) => !p.featured);

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <div className="projects-fold" aria-hidden="true">
        <GlassFold
          color1="#8b919c"
          color2="#08090c"
          color3="#e8e9ef"
          speed={0.45}
          scale={1}
          noise={0.1}
        />
      </div>
      <p className="section-label fade-up">{t.projects.label}</p>
      <h2 className="section-title fade-up stagger-1">
        {t.projects.title} <span className="dim">{t.projects.titleDim}</span>
      </h2>

      {featuredProjects.map((featured, i) => (
        <div
          key={featured.key}
          className={`project-card project-card-featured fade-up stagger-${Math.min(i + 2, 5)}`}
        >
          <div className="project-header">
            <span className="featured-badge">{t.projects.featured}</span>
          </div>
          <h3 className="project-title">{t.projects.items[featured.key].title}</h3>
          <p className="project-desc">{t.projects.items[featured.key].desc}</p>
          
          {/* Tags movidas para cá */}
          <div className="project-tags">
            {featured.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
          
          <FlowButton
            text={featured.link.includes("github.com") ? t.projects.viewGithub : t.projects.visitSite}
            href={featured.link}
            target="_blank"
            rel="noreferrer"
          />
        </div>
      ))}

      <div className="projects-grid">
        {rest.map((p, i) => (
          <div
            key={p.key}
            className={`project-card fade-up stagger-${Math.min(i + 3, 5)}`}
          >
            <h3 className="project-title">{t.projects.items[p.key].title}</h3>
            <p className="project-desc">{t.projects.items[p.key].desc}</p>
            
            {/* Tags movidas para cá */}
            <div className="project-tags">
              {p.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            
            <FlowButton
              text={t.projects.viewGithub}
              href={p.link}
              target="_blank"
              rel="noreferrer"
            />
          </div>
        ))}
      </div>
    </section>
  );
}