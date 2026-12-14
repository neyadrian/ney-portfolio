import { useEffect, useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import FlowButton from "./FlowButton";
import HalftoneFlowHero from "./HalftoneFlowHero";
import RotatingWord from "./RotatingWord";
import { RESUMES } from "../lib/resumes";

export default function Hero() {
  const textRef = useRef(null);
  const { t, lang } = useLanguage();

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    const id = setTimeout(() => {
      el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 100);
    return () => clearTimeout(id);
  }, []);

  return (
    <section className="hero" id="home">
      <HalftoneFlowHero />

      <div className="hero-inner">
        <div className="hero-text" ref={textRef}>
          <h1 aria-label={`${t.hero.greeting} ${t.hero.build} ${t.hero.words.join(" ")}`}>
            <span className="hero-line" aria-hidden="true">{t.hero.greeting}</span>
            <span className="hero-line dim" aria-hidden="true">{t.hero.build}</span>
            <span className="hero-line" aria-hidden="true">
              <RotatingWord words={t.hero.words} />
            </span>
          </h1>

          <p className="hero-desc">{t.hero.desc}</p>

          <div className="btn-group">
            <FlowButton
              text={t.hero.ctaLinkedin}
              href="https://www.linkedin.com/in/ney-adrian-casimiro-oliveira-567b902bb/"
              target="_blank"
              rel="noreferrer"
            />
            <FlowButton
              text={t.hero.ctaWhatsapp}
              href="https://wa.me/5588993318560"
              target="_blank"
              rel="noreferrer"
            />
            <FlowButton
              text={t.hero.ctaResume}
              href={RESUMES[lang]}
              target="_blank"
              rel="noreferrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
