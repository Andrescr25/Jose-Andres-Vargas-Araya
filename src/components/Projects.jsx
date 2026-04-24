import React, { useEffect, useRef } from 'react';
import {
  GitBranch,
  ExternalLink,
  Lock,
  Star,
  Scale,
  Package,
  Stethoscope,
  Globe,
  Leaf,
  FolderCode,
} from 'lucide-react';

const projects = [
  {
    title: 'Chat FJ — Asistente Legal IA',
    type: 'RAG · AI · Full Stack',
    desc: 'Plataforma inteligente con RAG que facilita el acceso a información legal en Costa Rica. Indexa 7,935+ documentos legales y ofrece respuestas claras y confiables las 24/7 para personas de bajos recursos.',
    tech: ['React 19', 'Python', 'FastAPI', 'LangChain', 'ChromaDB', 'Groq API'],
    Icon: Scale,
    iconBg: 'rgba(249,115,22,0.15)',
    iconColor: '#fb923c',
    githubUrl: 'https://github.com/Andrescr25/Chatfj',
    liveUrl: null,
    featured: true,
  },
  {
    title: 'Sistema Tachi — ERP Distribución',
    type: 'Automatización · Backend · SQL',
    desc: 'Sistema integrado para automatizar inventarios, revisión de precios y facturación. Incluye lectura de correos via IMAP y APIs REST. Redujo 4 h/día de trabajo manual.',
    tech: ['Python', 'JavaScript', 'SQL', 'IMAP', 'APIs REST'],
    Icon: Package,
    iconBg: 'rgba(120,113,108,0.18)',
    iconColor: '#a8a29e',
    githubUrl: 'https://github.com/Andrescr25/sistema-facturas-cr',
    liveUrl: null,
    featured: false,
  },
  {
    title: 'Dr. Luis Picado — Clínica Médica',
    type: 'WordPress · PHP · SEO',
    desc: 'Sitio web profesional para clínica médica con gestión de citas, presentación de servicios y optimización SEO. Aumentó la captación digital de pacientes.',
    tech: ['WordPress', 'PHP', 'HTML5', 'CSS3'],
    Icon: Stethoscope,
    iconBg: 'rgba(120,113,108,0.15)',
    iconColor: '#a8a29e',
    githubUrl: null,
    liveUrl: 'https://drluispicado.com/',
    featured: false,
  },
  {
    title: 'DS Virtual — Plataforma Servicios',
    type: 'WordPress · E-commerce · PHP',
    desc: 'Plataforma de servicios digitales con e-commerce, pasarelas de pago, inventario y facturación automatizada para PYME de servicios.',
    tech: ['WordPress', 'PHP', 'WooCommerce', 'CSS3'],
    Icon: Globe,
    iconBg: 'rgba(120,113,108,0.15)',
    iconColor: '#a8a29e',
    githubUrl: null,
    liveUrl: 'https://ds-virtual.com/',
    featured: false,
  },
  {
    title: 'EcoFarma — Gestión Sanitaria',
    type: 'Python · React · SQL · Interno',
    desc: 'Solución interna para centralizar registros sanitarios farmacéuticos. Mejoró trazabilidad, acceso a datos y redujo cuellos de botella operativos.',
    tech: ['Python', 'React', 'SQL', 'HTML'],
    Icon: Leaf,
    iconBg: 'rgba(120,113,108,0.12)',
    iconColor: '#78716c',
    githubUrl: null,
    liveUrl: null,
    isPrivate: true,
    featured: false,
  },
];

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const { Icon } = project;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.classList.add('visible'); },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (project.featured) {
    return (
      <div
        ref={ref}
        className="project-card featured"
        style={{ transitionDelay: `${index * 0.1}s` }}
      >
        <span className="featured-badge">
          <Star size={11} strokeWidth={2.5} fill="currentColor" />
          Proyecto Destacado
        </span>
        <div className="featured-content">
          <div className="project-header">
            <div className="project-icon-wrap" style={{ background: project.iconBg }}>
              <Icon size={22} strokeWidth={1.8} color={project.iconColor} />
            </div>
            <div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-type">{project.type}</p>
            </div>
          </div>
          <p className="project-desc">{project.desc}</p>
          <div className="project-tech">
            {project.tech.map(t => <span key={t} className="exp-tag">{t}</span>)}
          </div>
          <div className="project-links">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="project-link primary">
                <GitBranch size={14} strokeWidth={2} />
                Ver Repositorio
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-link ghost">
                <ExternalLink size={14} strokeWidth={2} />
                Ver Sitio
              </a>
            )}
          </div>
        </div>
        <div className="featured-visual">
          <Icon size={72} strokeWidth={1} color={project.iconColor} opacity={0.4} />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="project-card"
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="project-header">
        <div className="project-icon-wrap" style={{ background: project.iconBg }}>
          <Icon size={20} strokeWidth={1.8} color={project.iconColor} />
        </div>
        <div style={{ flex: 1 }}>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-type">{project.type}</p>
        </div>
        {project.isPrivate && (
          <span className="private-badge">
            <Lock size={10} strokeWidth={2.5} />
            Interno
          </span>
        )}
      </div>
      <p className="project-desc">{project.desc}</p>
      <div className="project-tech">
        {project.tech.map(t => <span key={t} className="exp-tag">{t}</span>)}
      </div>
      {(project.githubUrl || project.liveUrl) && (
        <div className="project-links">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="project-link ghost">
              <GitBranch size={13} strokeWidth={2} />
              GitHub
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-link primary">
              <ExternalLink size={13} strokeWidth={2} />
              Ver Sitio
            </a>
          )}
        </div>
      )}
    </div>
  );
};

const Projects = () => (
  <section id="projects" className="projects-section">
    <div className="container">
      <div className="projects-header">
        <div>
          <span className="section-eyebrow">
            <FolderCode size={13} strokeWidth={2.5} />
            Portafolio
          </span>
          <h2 className="section-title">Mis <span className="highlight">Proyectos</span></h2>
        </div>
        <p className="section-subtitle">Soluciones de software reales con impacto medible</p>
      </div>
      <div className="projects-grid">
        {projects.map((p, i) => <ProjectCard key={i} project={p} index={i} />)}
      </div>
    </div>
  </section>
);

export default Projects;
