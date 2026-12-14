import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, ArrowUpRight, Github, Trophy, Users, Eye,
  Landmark, PanelsTopLeft, Server, Workflow,
} from "lucide-react";
import cover from "../images/veridia-cover.png";
import "./VeridiaCaseStudy.css";

const repos = [
  { label: "Ciudadanía · frontend", href: "https://github.com/i-montes/govtech-frontend-users" },
  { label: "Sistema operativo · frontend", href: "https://github.com/i-montes/govtech-frontend-admin" },
  { label: "API · backend", href: "https://github.com/i-montes/govtech-backend" },
];

function VeridiaCaseStudy() {
  return (
    <main className="veridia-page">
      <div className="veridia-shell">
        <Link className="veridia-back" to="/#proyectos"><ArrowLeft size={16} /> Volver a proyectos</Link>

        <header className="veridia-hero">
          <div className="veridia-hero-copy">
            <p className="veridia-eyebrow">GovTech · Transparencia pública · 2026</p>
            <h1>VERIDIA<span>.</span></h1>
            <p className="veridia-lede">Una ayuda pública debe poder seguirse desde que se asigna hasta que llega a quien la necesita.</p>
            <div className="veridia-award"><Trophy size={18} aria-hidden="true" /><span>Proyecto ganador del Track de Transparencia<br /><strong>GovTech Hackathon 2026</strong></span></div>
            <div className="veridia-actions">
              <a className="veridia-button veridia-button-primary" href="https://govtech-frontend-users.i-montes.workers.dev/" target="_blank" rel="noreferrer">Explorar portal ciudadano <ArrowUpRight size={16} /></a>
              <a className="veridia-button" href="https://github.com/i-montes/govtech-frontend-users" target="_blank" rel="noreferrer"><Github size={16} /> Ver repositorio</a>
            </div>
          </div>
          <img className="veridia-cover" src={cover} alt="Portada gráfica aprobada para VERIDIA" fetchPriority="high" />
        </header>

        <section className="veridia-section veridia-intro" aria-labelledby="veridia-problema">
          <div>
            <p className="veridia-eyebrow">01 / El reto</p>
            <h2 id="veridia-problema">Que la ayuda llegue también se debe poder comprobar.</h2>
          </div>
          <div className="veridia-copy">
            <p>El reto “Apoyos que se pueden seguir” plantea cómo dar seguimiento transparente a las ayudas públicas. En una emergencia, las personas necesitan saber qué apoyo se asignó y si fue recibido; las entidades necesitan coordinar entregas y atender novedades.</p>
            <p>VERIDIA conecta esos dos lados con un flujo de seguimiento. La información pública de ayudas se presenta agregada para proteger los datos personales.</p>
            <a className="veridia-inline-link" href="https://hack.usecroma.com/retos/apoyos-que-se-pueden-seguir" target="_blank" rel="noreferrer">Ver el reto de la hackathon <ArrowUpRight size={15} /></a>
          </div>
        </section>

        <section className="veridia-section" aria-labelledby="veridia-componentes">
          <div className="veridia-section-heading"><p className="veridia-eyebrow">02 / Tres superficies, un recorrido</p><h2 id="veridia-componentes">De la ciudadanía a la operación pública</h2></div>
          <div className="veridia-pillars">
            <article className="veridia-pillar"><Users size={22} /><p className="veridia-eyebrow">01 · Ciudadanía</p><h3>Consultar y reportar</h3><p>El portal conecta la consulta de ayudas con WhatsApp. La persona puede confirmar la recepción o reportar una novedad; las alertas públicas muestran información agregada.</p><a href="https://govtech-frontend-users.i-montes.workers.dev/" target="_blank" rel="noreferrer">Abrir portal <ArrowUpRight size={14} /></a></article>
            <article className="veridia-pillar"><Eye size={22} /><p className="veridia-eyebrow">02 · Transparencia</p><h3>Seguir el recorrido del recurso</h3><p>El portal público reúne vistas de programas, recursos, territorio, beneficiarios, contratos y alertas. Las cifras de ayudas se exponen agregadas, sin nombres ni documentos.</p><a href="https://hack.usecroma.com/retos/apoyos-que-se-pueden-seguir" target="_blank" rel="noreferrer">Contexto del reto <ArrowUpRight size={14} /></a></article>
            <article className="veridia-pillar"><Landmark size={22} /><p className="veridia-eyebrow">03 · Sistema operativo</p><h3>Coordinar entregas</h3><p>La aplicación de funcionarios apoya el registro de beneficiarios y entregas, consulta un semáforo de compatibilidad y permite gestionar reportes. El README indica que puede preparar la jornada sin conexión.</p><a href="https://govtech-frontend-admin.i-montes.workers.dev/app" target="_blank" rel="noreferrer">Abrir aplicación <ArrowUpRight size={14} /></a></article>
          </div>
        </section>

        <section className="veridia-section veridia-contribution" aria-labelledby="veridia-aporte">
          <div className="veridia-contribution-mark"><PanelsTopLeft size={28} /><span>Mi participación</span></div>
          <div><p className="veridia-eyebrow">03 / Diseño y desarrollo</p><h2 id="veridia-aporte">Frontend y UI/UX</h2><p>Participé en el trabajo de frontend y UI/UX: estructurar la experiencia, traducir flujos cívicos y operativos en interfaces y cuidar que la información fuera fácil de recorrer. La construcción del backend y las demás áreas corresponden al equipo y sus repositorios.</p></div>
        </section>

        <section className="veridia-section" aria-labelledby="veridia-arquitectura">
          <div className="veridia-section-heading"><p className="veridia-eyebrow">04 / Implementación</p><h2 id="veridia-arquitectura">Una plataforma en tres repositorios</h2><p>La documentación pública describe dos frontends y un servicio API desplegados sobre Cloudflare.</p></div>
          <div className="veridia-flow" aria-label="Arquitectura de VERIDIA: ciudadanía y sistema operativo se conectan con la API, que usa D1, KV y R2">
            <div className="veridia-flow-node"><Users size={19} /><strong>Ciudadanía</strong><span>Astro</span></div><Workflow className="veridia-flow-arrow" aria-hidden="true" />
            <div className="veridia-flow-node"><Landmark size={19} /><strong>Sistema operativo</strong><span>Astro · React · SWR</span></div><Workflow className="veridia-flow-arrow" aria-hidden="true" />
            <div className="veridia-flow-node veridia-flow-api"><Server size={19} /><strong>API</strong><span>Hono · Cloudflare Workers</span><small>D1 + Drizzle · KV · R2</small></div>
          </div>
          <p className="veridia-tech-note">La app de funcionarios también documenta Tailwind CSS, shadcn/ui, Zustand y Better Auth (cliente). El backend usa D1/Drizzle para datos, KV para caché y deduplicación, y R2 privado para archivos. Las interfaces se publican como Cloudflare Workers.</p>
        </section>

        <section className="veridia-section veridia-credits" aria-labelledby="veridia-creditos">
          <div><p className="veridia-eyebrow">05 / Reconocimientos</p><h2 id="veridia-creditos">Créditos del equipo</h2><p>VERIDIA fue un trabajo colaborativo. Mi aporte fue frontend y UI/UX; los repositorios enlazados acreditan las distintas partes de la plataforma. La información pública consultada no incluye una nómina completa del equipo, así que no atribuyo funciones individuales adicionales.</p></div>
          <div className="veridia-repo-list">{repos.map((repo) => <a key={repo.label} href={repo.href} target="_blank" rel="noreferrer"><span>{repo.label}</span><ArrowUpRight size={16} /></a>)}</div>
        </section>

        <footer className="veridia-footer"><span>VERIDIA · GovTech Hackathon 2026</span><div><a href="https://govtech-frontend-users.i-montes.workers.dev/" target="_blank" rel="noreferrer">Portal ciudadano <ArrowUpRight size={14} /></a><a href="https://govtech-frontend-admin.i-montes.workers.dev/app" target="_blank" rel="noreferrer">Sistema operativo <ArrowUpRight size={14} /></a><a href="https://govtech-backend.i-montes.workers.dev/docs" target="_blank" rel="noreferrer">API docs <ArrowUpRight size={14} /></a><a href="https://github.com/i-montes/govtech-backend" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a></div></footer>
      </div>
    </main>
  );
}

export default VeridiaCaseStudy;
