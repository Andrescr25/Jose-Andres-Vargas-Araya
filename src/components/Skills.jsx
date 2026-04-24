import React from 'react';
import { Zap, Server, Database, Bot, Wrench, Globe, Code2 } from 'lucide-react';

const categories = [
  { Icon: Code2,   title: 'Frontend',              chips: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Vite'] },
  { Icon: Server,  title: 'Backend',               chips: ['Python', 'FastAPI', 'PHP', 'C#', '.NET', 'ASP.NET', 'Java'] },
  { Icon: Database,title: 'Bases de Datos',        chips: ['SQL', 'MySQL', 'PostgreSQL', 'ChromaDB', 'SQLite'] },
  { Icon: Bot,     title: 'IA & Automatización',   chips: ['LangChain', 'RAG', 'Sentence Transformers', 'Groq API', 'NLP'] },
  { Icon: Wrench,  title: 'Herramientas & DevOps', chips: ['Git', 'GitHub', 'Docker', 'Jira', 'VS Code', 'Excel'] },
  { Icon: Globe,   title: 'Web & Otros',           chips: ['WordPress', 'IMAP', 'APIs REST', 'WooCommerce', 'ChromaDB'] },
];

const SkillsSection = () => (
  <section id="skills" className="skills-section">
    <div className="container">
      <span className="section-eyebrow" data-scroll="fade-up">
        <Zap size={13} strokeWidth={2.5} />
        Tecnologías
      </span>
      <h2 className="section-title" data-scroll="clip-up">
        Mi <span className="highlight">Stack Técnico</span>
      </h2>
      <div className="skills-categories" data-stagger>
        {categories.map((cat, i) => {
          const { Icon } = cat;
          return (
            <div key={i} className="skill-category" data-stagger-child>
              <div className="skill-category-icon-wrap">
                <Icon size={20} strokeWidth={1.8} />
              </div>
              <h3 className="skill-category-title">{cat.title}</h3>
              <div className="skill-chips">
                {cat.chips.map(c => <span key={c} className="skill-chip">{c}</span>)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default SkillsSection;
