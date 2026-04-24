import React, { useEffect, useRef } from 'react';
import {
  Calendar,
  Building2,
  ChevronRight,
  Briefcase,
} from 'lucide-react';

const experiences = [
  {
    role: 'Software Developer',
    company: 'Poder Judicial Costa Rica',
    period: 'Sep 2025 — Nov 2025',
    bullets: [
      'Diseñé e implementé la arquitectura completa usando React, FastAPI, LangChain y ChromaDB.',
      'Construí el pipeline de ingesta indexando más de 7,935 documentos legales.',
      'Integré Groq API, Sentence Transformers y DuckDuckGo API para mejorar precisión.',
      'Reduje barreras de acceso legal para usuarios de bajos recursos.',
    ],
    desc: 'Plataforma inteligente que mejora el acceso a información legal en Costa Rica mediante técnicas RAG, disponible 24/7.',
    skills: ['React 19', 'Python', 'FastAPI', 'LangChain', 'ChromaDB', 'Groq API'],
    accentColor: 'rgba(249,115,22,0.12)',
    borderColor: 'rgba(249,115,22,0.20)',
  },
  {
    role: 'Software Developer',
    company: 'Distribuidora Tachi',
    period: 'Ene 2025 — Ago 2025',
    bullets: [
      'Diseñé sistema de facturación y control de precios que automatizó procesos clave.',
      'Logré una reducción de hasta 4 horas diarias en tareas repetitivas.',
      'Ahorros equivalentes a dos salarios mensuales en el área administrativa.',
      'Desarrollé integraciones con Python, SQL, HTML y JavaScript.',
    ],
    desc: 'Solución digital interna para automatizar la gestión de precios y facturación dentro del sector distribución.',
    skills: ['Python', 'SQL', 'JavaScript', 'HTML', 'IMAP', 'APIs'],
    accentColor: 'rgba(120,113,108,0.10)',
    borderColor: 'rgba(120,113,108,0.18)',
  },
  {
    role: 'Administrative Assistant & Automation',
    company: 'EcoFarma',
    period: 'Ene 2024 — Dic 2024',
    bullets: [
      'Identifiqué cuellos de botella en gestión de registros sanitarios.',
      'Desarrollé solución digital para centralizar información de productos.',
      'Implementé base de datos que mejoró la trazabilidad y acceso a datos.',
    ],
    desc: 'Apoyo en gestión de registros sanitarios y administración de datos con soluciones tecnológicas a medida.',
    skills: ['Python', 'React', 'SQL', 'HTML'],
    accentColor: 'rgba(120,113,108,0.10)',
    borderColor: 'rgba(120,113,108,0.18)',
  },
  {
    role: 'Software Developer',
    company: 'Freelance',
    period: 'Ene 2023 — Dic 2023',
    bullets: [
      'Diseñé y lancé dos sitios web comerciales para negocios de servicios.',
      'Configuré pasarelas de pago, inventario y facturación automatizada.',
      'Aumenté la visibilidad digital y eficiencia operativa de los clientes.',
    ],
    desc: 'Desarrollo de sitios web personalizados para PYMEs con foco en automatización y comercio electrónico.',
    skills: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript'],
    accentColor: 'rgba(249,115,22,0.08)',
    borderColor: 'rgba(249,115,22,0.15)',
  },
];

const TimelineItem = ({ exp, index }) => {
  const ref = useRef(null);
  const isLeft = index % 2 === 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.classList.add('visible'); },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const card = (
    <div
      className="timeline-card"
      style={{
        background: `linear-gradient(145deg, ${exp.accentColor}, rgba(255,255,255,0.01))`,
        borderColor: exp.borderColor,
      }}
    >
      {/* Period */}
      <span className="exp-period">
        <Calendar size={11} strokeWidth={2.5} />
        {exp.period}
      </span>

      {/* Role & Company */}
      <h3 className="exp-role">{exp.role}</h3>
      <p className="exp-company">
        <Building2 size={13} strokeWidth={2} />
        {exp.company}
      </p>

      <p className="exp-desc">{exp.desc}</p>

      {/* Bullets */}
      <ul className="exp-bullets">
        {exp.bullets.map((b, i) => (
          <li key={i}>
            <ChevronRight size={12} strokeWidth={2.5} className="bullet-icon" />
            {b}
          </li>
        ))}
      </ul>

      {/* Tags */}
      <div className="exp-tags">
        {exp.skills.map(s => <span key={s} className="exp-tag">{s}</span>)}
      </div>
    </div>
  );

  return (
    <div className="timeline-item" ref={ref} style={{ transitionDelay: `${index * 0.08}s` }}>
      {isLeft ? (
        <>
          <div className="timeline-content">{card}</div>
          <div className="timeline-dot"><div className="timeline-dot-inner" /></div>
          <div className="timeline-empty" />
        </>
      ) : (
        <>
          <div className="timeline-empty" />
          <div className="timeline-dot"><div className="timeline-dot-inner" /></div>
          <div className="timeline-content">{card}</div>
        </>
      )}
    </div>
  );
};

const Experience = () => (
  <section id="experience" className="experience-section">
    <div className="container">
      <span className="section-eyebrow" data-scroll="fade-up">
        <Briefcase size={13} strokeWidth={2.5} />
        Trayectoria
      </span>
      <h2 className="section-title" data-scroll="clip-up">Mi <span className="highlight">Experiencia</span></h2>
      <div className="timeline">
        {experiences.map((exp, i) => (
          <TimelineItem key={i} exp={exp} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
