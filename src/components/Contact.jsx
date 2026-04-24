import React from 'react';
import { Mail, Link2, GitBranch, Phone, MessageSquare } from 'lucide-react';

const Contact = () => (
  <section id="contact" className="contact-section">
    <div className="container">
      <div className="contact-wrapper" data-scroll="fade-scale">
        <div className="contact-glow" />
        <span className="section-eyebrow" style={{ justifyContent: 'center' }}>
          <MessageSquare size={13} strokeWidth={2.5} />
          Hablemos
        </span>
        <h2 className="contact-title">¿Tienes un proyecto<br />en mente?</h2>
        <p className="contact-desc">
          Estoy abierto a oportunidades en desarrollo de software, automatización y soporte técnico.
          No dudes en escribirme — respondo rápido.
        </p>
        <div className="contact-links">
          <a href="mailto:javargas360@gmail.com" className="contact-link email">
            <Mail size={17} strokeWidth={2} />
            javargas360@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/jose-andres-vargas-araya-90736b255/"
            target="_blank"
            rel="noreferrer"
            className="contact-link linkedin"
          >
            <Link2 size={17} strokeWidth={2} />
            LinkedIn
          </a>
          <a
            href="https://github.com/Andrescr25"
            target="_blank"
            rel="noreferrer"
            className="contact-link github"
          >
            <GitBranch size={17} strokeWidth={2} />
            GitHub
          </a>
          <a href="tel:+50662984143" className="contact-link github">
            <Phone size={17} strokeWidth={2} />
            (506) 6298-4143
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
