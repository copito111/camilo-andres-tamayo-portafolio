"use client";

import React, { useState, useRef } from "react";

const Arrow = () => <span aria-hidden="true">↗</span>;

function TiltCard({
  children,
  className = "",
  maxTilt = 12,
  scale = 1.02,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState("");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -((y - centerY) / centerY) * maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setTransformStyle(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`
    );
  };

  const handleMouseLeave = () => {
    setTransformStyle("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      style={{ transform: transformStyle }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText("ctamayo959@gmail.com").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <main>
      <nav className="site-nav" aria-label="Navegación principal">
        <a className="brand" href="#inicio" aria-label="Camilo Andrés Tamayo Durán, inicio">
          <span className="brand-mark">CAT</span>
          <span className="brand-copy">Camilo<br />Tamayo</span>
        </a>
        <div className="nav-links">
          <a href="#perfil">Perfil</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#habilidades">Stack</a>
          <a href="#recorrido">Formación</a>
        </div>
        <a className="nav-cta" href="#contacto">Hablemos <Arrow /></a>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="inicio">
        <div className="hero-grid" aria-hidden="true" />

        {/* 3D PORTRAIT WITH CONCENTRIC ORBIT */}
        <div className="hero-portrait-stage">
          <div className="hero-orbit" aria-hidden="true">
            <span className="orbit-dot" />
          </div>

          <TiltCard className="hero-portrait-card" maxTilt={15} scale={1.03}>
            <div className="hero-img-wrap">
              <img
                src="/camilo-tamayo.jpg"
                alt="Camilo Andrés Tamayo Durán - Desarrollador Full-Stack"
                className="hero-img"
              />
            </div>
            <div className="hero-card-meta">
              <div className="hero-card-name">
                <span>Camilo A. Tamayo</span>
                <span className="status-dot" title="Disponible para proyectos y prácticas" />
              </div>
              <span className="hero-card-tag">Full-Stack · ADSO SENA</span>
              <span className="hero-card-sub">Neiva, Huila · Colombia</span>
            </div>
          </TiltCard>
        </div>

        <div className="hero-kicker">
          <span className="status-dot" />
          Desarrollador Full-Stack · Backend, Bases de Datos &amp; Contenedores
        </div>

        <h1>
          Construyo software.<br />
          <span>Aprendo ejecutando.</span><br />
          Soluciones reales.
        </h1>

        <div className="hero-bottom">
          <p>
            Soy <strong>Camilo Andrés Tamayo Durán</strong>, en formación activa como{" "}
            <strong>Tecnólogo en Análisis y Desarrollo de Software (ADSO · SENA)</strong>.
            Diseño y desarrollo aplicaciones web full-stack con{" "}
            <strong>Java (Spring Boot), Node.js, Python (Django), PHP (Laravel) y React</strong>,
            respaldadas por <strong>PostgreSQL, MySQL, Docker Compose</strong> y flujos con IA.
          </p>
          <a className="round-link" href="#proyectos" aria-label="Ver proyectos de Camilo">
            <span>Ver trabajo</span>
            <Arrow />
          </a>
        </div>
        <div className="hero-index" aria-hidden="true">01 / 05</div>
      </section>

      {/* PERFIL & ESTUDIOS SECTION */}
      <section className="profile-section" id="perfil">
        <div className="section-label"><span>01</span> Perfil &amp; Estudios</div>
        <div className="profile-copy">
          <p className="eyebrow">Desarrollador de Software · SENA ADSO</p>
          <h2 id="estudios">Ingeniería previa con ejecución práctica.</h2>
          <p className="lead">
            Adelanto el programa{" "}
            <strong>Tecnólogo en Análisis y Desarrollo de Software (ADSO)</strong> en el{" "}
            <strong>SENA Regional Huila — CIES</strong> (Ficha 3407799), complementado con
            formación en <strong>Docker, GitHub (Microsoft Learn), PostgreSQL, Java y Python</strong>.
            Uno el rigor del análisis técnico —SRS, UML, modelado MER y pruebas automatizadas—
            con software desplegable y mantenible en producción.
          </p>

          <TiltCard className="profile-credentials-card" maxTilt={6} scale={1.01}>
            <div className="credentials-avatar">
              <img src="/camilo-tamayo.jpg" alt="Camilo Andrés Tamayo Durán" />
            </div>
            <div className="credentials-body">
              <div className="credentials-header">
                <div>
                  <h3>Camilo Andrés Tamayo Durán</h3>
                  <p className="cred-sub">Desarrollador Full-Stack · Tecnólogo ADSO (SENA)</p>
                </div>
                <span className="cred-badge">Ficha 3407799 · Activo</span>
              </div>
              <div className="credentials-grid">
                <div>
                  <span className="cred-label">Ubicación</span>
                  <span className="cred-value">Neiva, Huila · Colombia</span>
                </div>
                <div>
                  <span className="cred-label">Teléfono</span>
                  <a href="tel:+573123270042" className="cred-value link">+57 312 327 0042</a>
                </div>
                <div>
                  <span className="cred-label">Correo Oficial</span>
                  <button
                    onClick={handleCopyEmail}
                    className="cred-value link text-left bg-transparent border-none p-0 cursor-pointer"
                    title="Click para copiar correo"
                  >
                    {copied ? "¡Copiado con éxito! ✓" : "ctamayo959@gmail.com"}
                  </button>
                </div>
                <div>
                  <span className="cred-label">GitHub</span>
                  <a
                    href="https://github.com/copito111"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cred-value link"
                  >
                    github.com/copito111
                  </a>
                </div>
              </div>
            </div>
          </TiltCard>

          <div className="principles">
            <div>
              <span>01</span>
              <p>
                <strong>Arquitectura en Capas &amp; SRS:</strong> Especificación de requerimientos,
                historias de usuario, diagramas UML y separación limpia (<code>model / repository / service / controller</code>) antes de pasar a producción.
              </p>
            </div>
            <div>
              <span>02</span>
              <p>
                <strong>Bases de Datos &amp; Calidad Verificable:</strong> Modelado MER normalizado en
                PostgreSQL y MySQL, índices, triggers, vistas y baterías de pruebas automatizadas (integración, API con Postman y SQL).
              </p>
            </div>
            <div>
              <span>03</span>
              <p>
                <strong>Contenedores, Git Flow &amp; IA Aplicada:</strong> Despliegues reproducibles con
                Docker Compose, flujo de ramas <code>develop → qa → main</code>, Conventional Commits y automatización con n8n y LLMs locales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROYECTOS SECTION WITH 3D TILT */}
      <section className="projects-section" id="proyectos">
        <div className="section-intro">
          <div className="section-label light"><span>02</span> Proyectos</div>
          <div>
            <p className="eyebrow">Trabajo destacado 2026</p>
            <h2>Soluciones con<br />propósito real.</h2>
          </div>
        </div>

        <div className="projects-grid">
          {/* 01 - Featured: Help Desk con IA */}
          <TiltCard className="project-card project-featured" maxTilt={8} scale={1.01}>
            <div className="project-topline">
              <span>01 / Full-Stack &amp; IA · Equipo 5 · 4 Sprints</span>
              <span className="project-status"><i /> 62 pruebas automatizadas</span>
            </div>

            <div className="mercanex-visual" aria-hidden="true">
              <div className="mercanex-hud">
                <div className="mercanex-scanline" />
                <div className="mercanex-hud-header">
                  <span>HELPDESK_AI // MESA DE AYUDA FULL-STACK</span>
                  <span>62 TESTS PASS</span>
                </div>
                <div className="mercanex-hud-modules">
                  <div className="mercanex-chip">
                    <span>Backend</span>
                    <strong>Express 5</strong>
                  </div>
                  <div className="mercanex-chip">
                    <span>Frontend</span>
                    <strong>React 19</strong>
                  </div>
                  <div className="mercanex-chip">
                    <span>Base de Datos</span>
                    <strong>PostgreSQL</strong>
                  </div>
                </div>
                <div className="mercanex-hud-footer">
                  <span>AUTH HTTPONLY · 5 TABLAS · 12 ÍNDICES · 3 VISTAS</span>
                  <span>POSTMAN + VERCEL</span>
                </div>
              </div>
            </div>

            <div className="project-body">
              <h3>Help Desk con IA</h3>
              <p>
                Sistema integral de mesa de ayuda con inteligencia artificial planificado y ejecutado
                en 4 sprints semanales: SRS completo (48 RF, 42 historias de usuario y diagramas UML),
                autenticación segura con cookies <code>httpOnly</code>, tema claro/oscuro, 62 pruebas
                automatizadas y colección Postman lista para CI.
              </p>
            </div>

            <div className="project-footer-bar">
              <div className="tags">
                <span>Node.js</span>
                <span>Express 5</span>
                <span>React 19</span>
                <span>PostgreSQL</span>
                <span>Postman</span>
                <span>Vercel</span>
              </div>
              <div className="project-links">
                <a
                  className="project-repo-link"
                  href="https://github.com/copito111/help-desk-equipo-5"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver repositorio <Arrow />
                </a>
              </div>
            </div>
          </TiltCard>

          {/* 02 - Cafe Web SaaS */}
          <TiltCard className="project-card cafe-card" maxTilt={10} scale={1.02}>
            <div className="project-topline">
              <span>02 / Plataforma SaaS Open Source</span>
              <span>Full Stack</span>
            </div>
            <div className="cafe-visual" aria-hidden="true">
              <span className="cup">Café<br />Web</span>
              <span className="steam steam-a" />
              <span className="steam steam-b" />
            </div>
            <div className="project-body">
              <h3>Café Web SaaS</h3>
              <p>
                Plataforma open source para la operación diaria de cafeterías con catálogo digital,
                carrito, checkout, seguimiento de pedidos por código y teléfono, panel administrativo
                y asistente de recomendaciones lista para Docker Compose.
              </p>
            </div>
            <div className="project-footer-bar">
              <div className="tags">
                <span>React + Vite</span>
                <span>Laravel 12</span>
                <span>PHP 8.2</span>
                <span>MySQL 8.4</span>
                <span>Docker</span>
              </div>
              <div className="project-links">
                <a
                  className="project-repo-link"
                  href="https://github.com/copito111/Cafe-Web"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver repositorio <Arrow />
                </a>
              </div>
            </div>
          </TiltCard>

          {/* 03 - Gestión Académica Multi-Stack */}
          <TiltCard className="project-card sql-card" maxTilt={10} scale={1.02}>
            <div className="project-topline">
              <span>03 / Arquitectura en Capas</span>
              <span>Multi-Stack Backend</span>
            </div>
            <div className="sql-visual" aria-hidden="true">
              <div><b>@RestController</b> /api/aprendices</div>
              <div><b>STACK_A</b> Spring Boot 4 + JPA + PostgreSQL</div>
              <div><b>STACK_B</b> Python + Django DRF + MySQL (35 SQL tests)<span className="sql-cursor" /></div>
            </div>
            <div className="project-body">
              <h3>Gestión Académica Multi-Stack</h3>
              <p>
                Sistemas académicos SENA con arquitectura por capas (<code>model</code>,{" "}
                <code>repository</code>, <code>service</code>, <code>controller</code>): migración a
                Spring Boot + PostgreSQL en Docker Compose y versión en Python + Django REST Framework
                sobre MySQL/MariaDB con triggers, integridad referencial y Git Flow (<code>dev → qa → main</code>).
              </p>
            </div>
            <div className="project-footer-bar">
              <div className="tags">
                <span>Spring Boot</span>
                <span>Spring Data JPA</span>
                <span>Python / Django DRF</span>
                <span>PostgreSQL</span>
                <span>MySQL</span>
                <span>Git Flow</span>
              </div>
              <div className="project-links">
                <a
                  className="project-repo-link"
                  href="https://github.com/copito111/servidor-web-json"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Spring Boot <Arrow />
                </a>
                <a
                  className="project-repo-link"
                  href="https://github.com/copito111/sistema-gestion-academica"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Python / Django <Arrow />
                </a>
                <a
                  className="project-repo-link"
                  href="https://github.com/copito111/gestion-academico-sena"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Web JSON <Arrow />
                </a>
              </div>
            </div>
          </TiltCard>

          {/* 04 - Tienda SENA Docker Compose */}
          <TiltCard className="project-card linux-card" maxTilt={10} scale={1.02}>
            <div className="project-topline">
              <span>04 / Contenedores &amp; DevOps</span>
              <span>Ficha 3663942</span>
            </div>
            <div className="terminal-visual" aria-hidden="true">
              <div className="terminal-bar"><i /><i /><i /></div>
              <code>
                <span>$</span> docker compose up -d --build<br />
                <em>frontend (nginx :8080) · api (node20 :3000)</em><br />
                <em>mysql:8.4 (healthy · private net) · adminer :8081</em><br />
                <span>✓</span> Docker Hub: copito111/web-tienda:3.0
              </code>
            </div>
            <div className="project-body">
              <h3>Tienda SENA Multicontenedor</h3>
              <p>
                Despliegue multicontenedor completo con Docker Compose: frontend React/Vite servido con
                Nginx, API REST Node.js/Express, MySQL 8.4 aislado en red privada con healthcheck y
                volumen persistente, Adminer e imágenes publicadas en Docker Hub bajo flujo{" "}
                <code>dev → qa → main</code>.
              </p>
            </div>
            <div className="project-footer-bar">
              <div className="tags">
                <span>Docker Compose</span>
                <span>Nginx</span>
                <span>Node.js</span>
                <span>MySQL 8.4</span>
                <span>Docker Hub</span>
                <span>Linux</span>
              </div>
              <div className="project-links">
                <a
                  className="project-repo-link"
                  href="https://github.com/copito111/tienda-sena-docker-compose"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver repositorio <Arrow />
                </a>
              </div>
            </div>
          </TiltCard>

          {/* 05 - IA Aplicada, n8n & Java 21 Lab */}
          <TiltCard className="project-card ai-card" maxTilt={10} scale={1.02}>
            <div className="project-topline">
              <span>05 / IA Aplicada &amp; Java 21</span>
              <span>Automatización</span>
            </div>
            <div className="pipeline-visual" aria-hidden="true">
              <div className="pipeline-row">
                <span className="pipeline-node">Webhook</span>
                <span className="pipeline-arrow">→</span>
                <span className="pipeline-node accent">n8n + Ollama</span>
                <span className="pipeline-arrow">→</span>
                <span className="pipeline-node">Telegram</span>
              </div>
              <div className="pipeline-row">
                <span className="pipeline-node">DAG Engine</span>
                <span className="pipeline-arrow">→</span>
                <span className="pipeline-node accent">Self-Healing</span>
                <span className="pipeline-arrow">→</span>
                <span className="pipeline-node">Java 21 LTS</span>
              </div>
              <div className="pipeline-meta">
                <span>LOCAL LLMS · STREAMS · RECORDS</span>
                <strong>AUTOMATED</strong>
              </div>
            </div>
            <div className="project-body">
              <h3>Automatización IA &amp; Java 21 Lab</h3>
              <p>
                Flujos automatizados en <strong>n8n</strong> con webhooks, calificación de leads con
                LLMs locales (<strong>Ollama</strong>) y notificaciones en Telegram, junto a un
                orquestador multi-agente por grafos DAG en Python y módulo de referencia en{" "}
                <strong>Java SE 21 LTS</strong> (Streams, Records, Optional y Pattern Matching).
              </p>
            </div>
            <div className="project-footer-bar">
              <div className="tags">
                <span>n8n</span>
                <span>Ollama (LLMs)</span>
                <span>Python DAG</span>
                <span>Java 21 LTS</span>
                <span>Webhooks</span>
              </div>
              <div className="project-links">
                <a
                  className="project-repo-link"
                  href="https://github.com/copito111/Investigacion"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Java 21 Lab <Arrow />
                </a>
              </div>
            </div>
          </TiltCard>

          {/* 06 - MERCANEX Marketplace Digital */}
          <TiltCard className="project-card mercanex-card" maxTilt={8} scale={1.01}>
            <div className="project-topline">
              <span>06 / Proyecto Formativo SENA ADSO</span>
              <span className="project-status"><i /> Ficha 3407799 · Scrum Master</span>
            </div>

            <div className="mercanex-visual" aria-hidden="true">
              <div className="mercanex-hud">
                <div className="mercanex-scanline" />
                <div className="mercanex-hud-header">
                  <span>MERCANEX // MARKETPLACE DE LICENCIAS DIGITALES</span>
                  <span>SRS v3.0</span>
                </div>
                <div className="mercanex-hud-modules">
                  <div className="mercanex-chip">
                    <span>Pagos</span>
                    <strong>ePayco 1:N</strong>
                  </div>
                  <div className="mercanex-chip">
                    <span>Auditoría BD</span>
                    <strong>+100 Hallazgos</strong>
                  </div>
                  <div className="mercanex-chip">
                    <span>Coordinación</span>
                    <strong>Scrum Master</strong>
                  </div>
                </div>
                <div className="mercanex-hud-footer">
                  <span>PHP 8.2 / LARAVEL 11 · POSTGRESQL 16</span>
                  <span>CHECKOUT MULTI-VENDEDOR</span>
                </div>
              </div>
            </div>

            <div className="project-body">
              <h3>MERCANEX — Marketplace Digital</h3>
              <p>
                Marketplace SaaS multi-vendedor para bienes y licencias digitales con checkout unificado,
                pagos divididos mediante <strong>ePayco Split 1:N</strong> y entrega automática de
                inventario. Liderazgo Scrum, especificación SRS v3.0, auditoría técnica de más de 70
                páginas (&gt;100 inconsistencias documentadas con plan de remediación) y presentación
                ejecutiva web interactiva.
              </p>
            </div>
            <div className="project-footer-bar">
              <div className="tags">
                <span>PHP 8.2 / Laravel</span>
                <span>PostgreSQL 16</span>
                <span>Tailwind CSS</span>
                <span>ePayco Split</span>
                <span>SRS &amp; Auditoría</span>
                <span>Scrum</span>
              </div>
            </div>
          </TiltCard>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills-section" id="habilidades">
        <div className="section-label"><span>03</span> Stack</div>
        <div className="skills-content">
          <p className="eyebrow">Competencias verificables en código</p>
          <h2>Del requerimiento<br />al despliegue.</h2>
          <div className="skill-columns">
            <div>
              <span className="skill-number">01</span>
              <h3>Frontend</h3>
              <p>
                React 19 · Next.js · TypeScript<br />
                JavaScript (ES6+) · Tailwind CSS · Vite<br />
                HTML5 · CSS3 · Canvas API · GSAP
              </p>
            </div>
            <div>
              <span className="skill-number">02</span>
              <h3>Backend &amp; APIs</h3>
              <p>
                Java (JDK 21+, Spring Boot, Spring Data JPA)<br />
                Python (Django, DRF) · Node.js (Express 5)<br />
                PHP 8.2+ (Laravel) · Arquitectura en capas &amp; REST
              </p>
            </div>
            <div>
              <span className="skill-number">03</span>
              <h3>Bases de Datos</h3>
              <p>
                PostgreSQL · MySQL / MariaDB<br />
                Modelado MER · Normalización · Índices<br />
                Triggers, Vistas · DBeaver · Fundamentos NoSQL
              </p>
            </div>
            <div>
              <span className="skill-number">04</span>
              <h3>DevOps, IA &amp; QA</h3>
              <p>
                Docker · Docker Compose · Nginx · Docker Hub<br />
                Git Flow (dev/qa/main) · Postman · Pruebas automatizadas<br />
                n8n · Ollama (LLMs) · Linux · Vercel · SRS / UML
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RECORRIDO / FORMACIÓN SECTION */}
      <section className="journey-section" id="recorrido">
        <div className="section-label"><span>04</span> Recorrido</div>
        <div className="journey-content">
          <p className="eyebrow">Formación y Certificaciones</p>
          <h2>Disciplina con<br />dirección.</h2>
          <div className="journey-list">
            <div className="journey-item">
              <span>2026 – 2028</span>
              <h3>Tecnólogo ADSO · SENA</h3>
              <p>
                Tecnología en Análisis y Desarrollo de Software en el Centro de la Industria, la
                Empresa y los Servicios (CIES · Regional Huila · Ficha 3407799). Ciclo de vida completo:
                SRS, UML, arquitectura de software, bases de datos, desarrollo full-stack y pruebas.
              </p>
            </div>
            <div className="journey-item">
              <span>Dic 2026</span>
              <h3>Contenedores Docker · SENA</h3>
              <p>
                Formación complementaria en Despliegue de Aplicaciones y Servicios en Contenedores
                Docker (Ficha 3663942): Docker Compose multicontenedor, Nginx, redes privadas,
                volúmenes persistentes, healthchecks y publicación en Docker Hub.
              </p>
            </div>
            <div className="journey-item">
              <span>Oct 2026</span>
              <h3>Fundamentos de GitHub · Microsoft Learn</h3>
              <p>
                Certificación oficial de Microsoft Learn en flujos de trabajo con Git y GitHub:
                ramas protegidas, Pull Requests, Issues, Milestones, Conventional Commits y
                trazabilidad de releases.
              </p>
            </div>
            <div className="journey-item">
              <span>2026</span>
              <h3>Capacitaciones SENA &amp; BIG school</h3>
              <p>
                Formación complementaria SENA en Bases de Datos Avanzadas (PostgreSQL/SQL), NoSQL,
                Java (Spring Boot) y Python (Django), además de certificados de BIG school / BIGSEO en
                Ciberseguridad y Hacking Ético (6 h) y SEO para IA y Google (6 h).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contacto">
        <div className="contact-meta">
          <span className="status-dot dark" />
          Disponible para proyectos, prácticas y colaboraciones
        </div>
        <h2>¿Construimos<br />algo real?</h2>
        <p>
          Desarrollador Full-Stack en formación tecnológica (ADSO · SENA). Abierto a oportunidades
          laborales, prácticas, desarrollo de APIs y aplicaciones web, arquitectura de bases de datos
          y proyectos de automatización con Docker e IA.
        </p>

        <div className="contact-info-strip">
          <div className="contact-item">
            <span className="contact-label">Teléfono / WhatsApp</span>
            <a href="tel:+573123270042" className="contact-val">+57 312 327 0042</a>
          </div>
          <div className="contact-item">
            <span className="contact-label">Correo Oficial</span>
            <a href="mailto:ctamayo959@gmail.com" className="contact-val">ctamayo959@gmail.com</a>
          </div>
          <div className="contact-item">
            <span className="contact-label">GitHub Oficial</span>
            <a
              href="https://github.com/copito111"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-val"
            >
              github.com/copito111
            </a>
          </div>
          <div className="contact-item">
            <span className="contact-label">Ubicación</span>
            <span className="contact-val">Neiva, Huila · Colombia</span>
          </div>
        </div>

        <div className="contact-actions">
          <a href="mailto:ctamayo959@gmail.com">Escribir al Correo <Arrow /></a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copiar correo electrónico al portapapeles"
          >
            {copied ? "¡Copiado con éxito! ✓" : "Copiar Correo"} <span>📋</span>
          </button>
          <a href="https://github.com/copito111" target="_blank" rel="noopener noreferrer">
            Visitar GitHub @copito111 <Arrow />
          </a>
          <a href="#proyectos">Ver Proyectos <Arrow /></a>
        </div>
      </section>

      {/* INFINITE MARQUEE TICKER */}
      <section className="preview-strip" aria-label="Áreas de enfoque">
        <div className="marquee-track">
          <span>
            TECNÓLOGO ADSO <i>✦</i> SPRING BOOT &amp; DJANGO <i>✦</i> NODE.JS &amp; REACT 19 <i>✦</i> POSTGRESQL &amp; MYSQL <i>✦</i> DOCKER COMPOSE <i>✦</i> IA &amp; N8N
          </span>
          <span>
            TECNÓLOGO ADSO <i>✦</i> SPRING BOOT &amp; DJANGO <i>✦</i> NODE.JS &amp; REACT 19 <i>✦</i> POSTGRESQL &amp; MYSQL <i>✦</i> DOCKER COMPOSE <i>✦</i> IA &amp; N8N
          </span>
        </div>
      </section>

      <footer className="first-footer">
        <span>© 2026 Camilo Andrés Tamayo Durán · Desarrollador Full-Stack · ADSO SENA</span>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </main>
  );
}
