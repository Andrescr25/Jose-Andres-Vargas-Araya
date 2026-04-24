import { useState, useEffect, useRef } from 'react';
import './index.css';
import {
  MapPin,
  ChevronDown,
  ChevronRight as ArrowRight,
  Mail,
  Link2,
  GitBranch,
  Phone,
  User,
  GraduationCap,
  Award,
  Terminal,
} from 'lucide-react';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

/* ─────────────────────────────────────
   PARTICLES CANVAS
───────────────────────────────────── */
const ParticlesCanvas = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);
    const pts = Array.from({ length: 55 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      size: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      op: Math.random() * 0.45 + 0.08,
    }));
    let mouse = { x: -9999, y: -9999 };
    const onM = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onR = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    window.addEventListener('mousemove', onM);
    window.addEventListener('resize', onR);
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p, i) => {
        const dx = mouse.x - p.x, dy = mouse.y - p.y;
        if (Math.sqrt(dx*dx+dy*dy) < 130) { p.vx += dx*0.000022; p.vy += dy*0.000022; }
        p.x += p.vx; p.y += p.vy; p.vx *= 0.99; p.vy *= 0.99;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fillStyle = `rgba(249,115,22,${p.op})`; ctx.fill();
        for (let j = i+1; j < pts.length; j++) {
          const q = pts[j], d = Math.sqrt((p.x-q.x)**2+(p.y-q.y)**2);
          if (d < 95) {
            ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y);
            ctx.strokeStyle = `rgba(249,115,22,${0.055*(1-d/95)})`;
            ctx.lineWidth = 0.4; ctx.stroke();
          }
        }
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('mousemove', onM); window.removeEventListener('resize', onR); };
  }, []);
  return <canvas ref={canvasRef} id="bg-canvas" />;
};

/* ─────────────────────────────────────
   SCROLL ANIMATION ENGINE
   Apple-style: smooth, cinematic reveals
───────────────────────────────────── */
const useScrollAnimations = () => {
  useEffect(() => {
    // Observe all elements with data-scroll attribute
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            // Don't unobserve — let exit animations work on re-scroll
          } else {
            // Only re-animate if scrolling back up (element above viewport)
            const rect = entry.target.getBoundingClientRect();
            if (rect.top > window.innerHeight * 0.1) {
              entry.target.classList.remove('in-view');
            }
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    // Stagger children observer
    const staggerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll('[data-stagger-child]');
            children.forEach((child, i) => {
              setTimeout(() => child.classList.add('in-view'), i * 90);
            });
          } else {
            const rect = entry.target.getBoundingClientRect();
            if (rect.top > window.innerHeight * 0.1) {
              entry.target.querySelectorAll('[data-stagger-child]').forEach(c => c.classList.remove('in-view'));
            }
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('[data-scroll]').forEach(el => observer.observe(el));
    document.querySelectorAll('[data-stagger]').forEach(el => staggerObserver.observe(el));

    return () => { observer.disconnect(); staggerObserver.disconnect(); };
  }, []);
};

/* ─────────────────────────────────────
   HERO PARALLAX
───────────────────────────────────── */
const useHeroParallax = () => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const y = window.scrollY;
      el.style.transform = `translateY(${y * 0.18}px)`;
      const fadeStart = 600;
      const fadeEnd   = 1400;
      const opacity = y < fadeStart ? 1 : Math.max(0, 1 - (y - fadeStart) / (fadeEnd - fadeStart));
      el.style.opacity = opacity;

    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return ref;
};

/* ─────────────────────────────────────
   SKILL BARS
───────────────────────────────────── */
const skills = [
  { label: 'React / JS', pct: 0.88 },
  { label: 'Python',     pct: 0.85 },
  { label: 'SQL',        pct: 0.80 },
  { label: 'FastAPI',    pct: 0.75 },
  { label: 'TypeScript', pct: 0.72 },
  { label: 'PHP / C#',   pct: 0.65 },
];

const SkillBars = () => {
  const ref = useRef(null);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimate(true); }, { threshold: 0.2 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="skills-visual">
      {skills.map(({ label, pct }, i) => (
        <div key={label} className="skill-row" style={{ transitionDelay: `${i * 80}ms` }}>
          <span className="skill-label">{label}</span>
          <div className="skill-bar-track">
            <div className={`skill-bar-fill${animate ? ' animate' : ''}`} style={{ width: `${pct*100}%`, transform: animate ? 'scaleX(1)' : 'scaleX(0)', transitionDelay: `${i * 100}ms` }} />
          </div>
          <span className="skill-percent">{Math.round(pct*100)}%</span>
        </div>
      ))}
    </div>
  );
};

/* ─────────────────────────────────────
   APP
───────────────────────────────────── */
function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useHeroParallax();

  useScrollAnimations();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <ParticlesCanvas />
      <div className="ambient-bg">
        <div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-3" />
      </div>
      <div className="grid-overlay" />

      {/* ── Navbar ── */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <nav>
            <ul>
              <li><a href="#about">Sobre mí</a></li>
              <li><a href="#experience">Experiencia</a></li>
              <li><a href="#projects">Proyectos</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#contact" className="nav-cta">Contacto</a></li>
            </ul>
          </nav>
          <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(o => !o)} aria-label="Menú">
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* ── Mobile Nav ── */}
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        <a href="#about"      onClick={closeMenu}>Sobre mí</a>
        <a href="#experience" onClick={closeMenu}>Experiencia</a>
        <a href="#projects"   onClick={closeMenu}>Proyectos</a>
        <a href="#skills"     onClick={closeMenu}>Skills</a>
        <a href="#contact"    onClick={closeMenu}>Contacto</a>
      </div>

      <main>
        {/* ── HERO ── */}
        <section id="hero" className="hero">
          <div className="container hero-grid" ref={heroRef}>
            {/* Left */}
            <div className="hero-left">
              <div className="status-badge hero-anim" style={{ animationDelay: '0ms' }}>
                <span className="status-dot" />
                Disponible para oportunidades
              </div>
              <h1 className="hero-title">
                <span className="hero-anim line-soft" style={{ animationDelay: '80ms' }}>Hola, soy</span>
                <br />
                <span className="hero-anim line-accent" style={{ animationDelay: '160ms' }}>José Andrés</span>
                <br />
                <span className="hero-anim" style={{ animationDelay: '220ms' }}>Vargas Araya</span>
              </h1>
              <p className="hero-role hero-anim" style={{ animationDelay: '300ms' }}>
                <span className="prompt">$</span>&nbsp;Software Developer &amp; Process Automator
              </p>
              <p className="hero-desc hero-anim" style={{ animationDelay: '380ms' }}>
                Ingeniero en Computación por Universidad Fidélitas con experiencia real en
                automatización de procesos, IA aplicada y desarrollo web full-stack para PYMEs
                y organizaciones gubernamentales en Costa Rica.
              </p>
              <div className="hero-actions hero-anim" style={{ animationDelay: '460ms' }}>
                <a href="#projects" className="btn-primary">
                  <ArrowRight size={16} strokeWidth={2.5} />
                  Ver Proyectos
                </a>
                <a href="mailto:javargas360@gmail.com" className="btn-outline">
                  <Mail size={15} strokeWidth={2} />
                  Contactarme
                </a>
              </div>
            </div>

            {/* Right — Portrait Photo */}
            <div className="hero-visual hero-anim" style={{ animationDelay: '200ms' }}>
              <div className="hero-photo-wrap">
                {/* photo + deco in their own relative box */}
                <div className="hero-photo-container">
                  <div className="hero-photo-deco" />
                  <div className="hero-photo-frame">
                    <img src="/avatar.png" alt="José Andrés Vargas Araya" className="hero-photo-img" />
                    <div className="hero-photo-badge">
                      <Terminal size={12} strokeWidth={2.5} />
                      Computer Engineer
                    </div>
                  </div>
                </div>
                {/* chips sit below in normal flow, no conflicts */}
                <div className="hero-photo-chips">
                  <span className="tech-tag python">Python</span>
                  <span className="tech-tag react">React</span>
                  <span className="tech-tag sql">SQL</span>
                  <span className="tech-tag js">JavaScript</span>
                  <span className="tech-tag ts">TypeScript</span>
                  <span className="tech-tag devops">FastAPI</span>
                </div>
              </div>

            </div>

          </div>
          <div className="scroll-indicator">
            <ChevronDown size={20} strokeWidth={1.5} />
          </div>
        </section>

        <hr className="section-divider" />

        {/* ── ABOUT ── */}
        <section id="about" className="about-section">
          <div className="container">
            <div className="about-grid">
              {/* Left col */}
              <div>
                <span className="section-eyebrow" data-scroll="fade-up">
                  <User size={13} strokeWidth={2.5} />
                  Sobre mí
                </span>
                <h2 className="section-title" data-scroll="clip-up">
                  Construyo soluciones que<br />
                  <span className="highlight">realmente impactan</span>
                </h2>
                <p className="about-text" data-scroll="fade-up" style={{ '--sd': '.15s' }}>
                  Soy estudiante de último año de Ingeniería en Computación en Universidad Fidélitas
                  (graduación esperada: abril 2026), con experiencia práctica en desarrollo de software
                  para el sector privado y gubernamental.
                </p>
                <p className="about-text" data-scroll="fade-up" style={{ '--sd': '.25s' }}>
                  Me especializo en la automatización de procesos repetitivos, construcción de plataformas
                  web full-stack y aplicación de inteligencia artificial para resolver problemas reales.
                  He trabajado con PYMEs, distribuidoras y el Poder Judicial de Costa Rica.
                </p>
                <p className="about-text" data-scroll="fade-up" style={{ '--sd': '.35s' }}>
                  Hablo español nativo e inglés B2+. Certificado como
                  <strong style={{ color: '#fb923c' }}> Master Full Stack Front End Web Developer</strong>.
                </p>
                <div className="about-links" data-scroll="fade-up" style={{ '--sd': '.45s' }}>
                  <a href="mailto:javargas360@gmail.com" className="social-link">
                    <Mail size={14} strokeWidth={2} /> Email
                  </a>
                  <a href="https://www.linkedin.com/in/jose-andres-vargas-araya-90736b255/" target="_blank" rel="noreferrer" className="social-link">
                    <Link2 size={14} strokeWidth={2} /> LinkedIn
                  </a>
                  <a href="https://github.com/Andrescr25" target="_blank" rel="noreferrer" className="social-link">
                    <GitBranch size={14} strokeWidth={2} /> GitHub
                  </a>
                  <a href="tel:+50662984143" className="social-link">
                    <Phone size={14} strokeWidth={2} /> (506) 6298-4143
                  </a>
                </div>
              </div>
              {/* Right col */}
              <div data-scroll="fade-left" style={{ '--sd': '.1s' }}>
                <SkillBars />
              </div>
            </div>
          </div>
        </section>

        <hr className="section-divider" />
        <Experience />
        <hr className="section-divider" />
        <Projects />
        <hr className="section-divider" />
        <Skills />
        <hr className="section-divider" />

        {/* ── EDUCATION ── */}
        <section id="education" className="edu-section">
          <div className="container">
            <span className="section-eyebrow" data-scroll="fade-up">
              <GraduationCap size={13} strokeWidth={2.5} />
              Formación
            </span>
            <h2 className="section-title" data-scroll="clip-up">
              Educación &amp; <span className="highlight">Certificaciones</span>
            </h2>
            <div className="edu-grid" data-stagger>
              <div className="edu-card" data-stagger-child>
                <div className="edu-card-icon">
                  <GraduationCap size={22} strokeWidth={1.8} color="#0a0a0a" />
                </div>
                <h3 className="edu-degree">Ingeniería en Computación</h3>
                <p className="edu-school">Universidad Fidélitas</p>
                <p style={{ fontSize: '0.82rem', color: '#71717a', marginTop: '0.4rem' }}>
                  Bachillerato — en proceso
                </p>
                <span className="edu-status">
                  <span className="edu-status-dot" />
                  Graduación esperada: Abril 2026
                </span>
              </div>
              <div className="cert-card" data-stagger-child>
                <div className="cert-card-icon">
                  <Award size={22} strokeWidth={1.8} color="#0a0a0a" />
                </div>
                <h3 className="edu-degree">Master Full Stack Front End Web Developer</h3>
                <p className="edu-school">Certificación Profesional</p>
                <p style={{ fontSize: '0.82rem', color: '#71717a', marginTop: '0.4rem', lineHeight: 1.75 }}>
                  Desarrollo web completo incluyendo HTML5, CSS3, JavaScript, React,
                  Node.js y metodologías modernas de desarrollo frontend.
                </p>
              </div>
            </div>
          </div>
        </section>

        <hr className="section-divider" />
        <Contact />
      </main>

      <footer>
        <div className="container">
          <p>
            Diseñado &amp; desarrollado por <span>José Andrés Vargas Araya</span> · Costa Rica ·{' '}
            <span>{new Date().getFullYear()}</span>
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
