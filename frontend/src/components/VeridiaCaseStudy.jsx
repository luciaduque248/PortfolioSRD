import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Trophy, Users, Eye, Landmark, Server } from 'lucide-react';
import Navbar from './Navbar';
import SiteFooter from './SiteFooter';
import CustomCursor from './CustomCursor';
import cover from '../images/veridia-cover.png';
import './VeridiaCaseStudy.css';

const citizenUrl = 'https://govtech-frontend-users.i-montes.workers.dev/';
const operatorUrl = 'https://govtech-frontend-admin.i-montes.workers.dev/app';
const repos = [
  { label: 'Ciudadanía y transparencia', detail: 'Frontend público', href: 'https://github.com/i-montes/govtech-frontend-users' },
  { label: 'Sistema operativo', detail: 'Frontend de funcionarios', href: 'https://github.com/i-montes/govtech-frontend-admin' },
  { label: 'Servicios y datos', detail: 'Backend / API', href: 'https://github.com/i-montes/govtech-backend' },
];
const surfaces = [
  { icon: Users, name: 'Ciudadanía', title: 'Consultar. Confirmar. Reportar.', description: 'La consulta de ayudas se conecta con WhatsApp. Cada persona puede confirmar si recibió el apoyo o reportar una novedad; la respuesta se dirige al número inscrito.', href: citizenUrl, link: 'Explorar portal ciudadano' },
  { icon: Eye, name: 'Transparencia', title: 'Hacer visible el recorrido.', description: 'El portal público organiza programas, recursos, territorio, contratos y alertas. La información de ayudas se muestra agregada, sin publicar nombres ni documentos personales.', href: citizenUrl, link: 'Explorar portal público' },
  { icon: Landmark, name: 'Sistema operativo', title: 'Acompañar cada entrega.', description: 'La aplicación de funcionarios apoya el registro de beneficiarios y entregas, la consulta del semáforo de compatibilidad y la gestión de reportes. Su documentación contempla preparar la jornada sin conexión.', href: operatorUrl, link: 'Explorar aplicación' },
];

const ExternalLink = ({ href, children, className = 'case-link' }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}<ArrowUpRight size={17} aria-hidden="true" />
  </a>
);

function VeridiaCaseStudy() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'VERIDIA — Frontend & UI/UX | Sara Duque';
    window.scrollTo({ top: 0, behavior: 'instant' });
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <div className="portfolio-shell case-study">
      <a className="case-skip" href="#caso-veridia">Saltar al caso de estudio</a>
      <CustomCursor />
      <Navbar />
      <main id="caso-veridia" tabIndex={-1}>
        <header className="case-hero editorial-container">
          <div className="case-breadcrumb">
            <Link to="/#proyectos"><ArrowLeft size={16} aria-hidden="true" /> Selected work</Link>
            <span>Case study / 2026</span>
          </div>
          <div className="case-hero-heading">
            <div>
              <p className="eyebrow case-kicker">GovTech · Transparencia pública</p>
              <h1>VERIDIA<span aria-hidden="true">.</span></h1>
            </div>
            <p className="case-hero-intro">Diseño y tecnología para que las ayudas públicas <em>se puedan seguir.</em></p>
          </div>
          <dl className="case-meta">
            <div><dt>Mi participación</dt><dd>Frontend & UI/UX</dd></div>
            <div><dt>Contexto</dt><dd>GovTech Hackathon 2026</dd></div>
            <div><dt>Reconocimiento</dt><dd><Trophy size={15} aria-hidden="true" /> Ganador · Track de Transparencia</dd></div>
          </dl>
          <figure className="case-cover">
            <img src={cover} alt="Portada de VERIDIA, plataforma de seguimiento de ayudas públicas" width="1672" height="941" fetchPriority="high" />
            <figcaption><span>VERIDIA / GovTech Hackathon 2026</span><span>Frontend · UI/UX · Trabajo en equipo</span></figcaption>
          </figure>
          <div className="case-hero-bottom">
            <p>De la asignación a la entrega: conectar a la ciudadanía, las entidades y la información pública en un mismo recorrido.</p>
            <div className="case-actions">
              <ExternalLink href={citizenUrl} className="case-button case-button-primary">Explorar proyecto</ExternalLink>
              <a className="case-button" href="#repositorios-veridia"><Github size={17} aria-hidden="true" /> Código y equipo</a>
            </div>
          </div>
        </header>

        <section className="case-section editorial-container" aria-labelledby="case-challenge-title">
          <div className="section-index"><span>01 — El reto</span><span>Contexto / Problema</span></div>
          <div className="case-split">
            <h2 id="case-challenge-title">La ayuda llega.<br /><em>¿Cómo lo sabemos?</em></h2>
            <div className="case-copy">
              <p className="case-lead">En una emergencia, asignar un apoyo es solo una parte del recorrido. También hace falta saber si llegó a quien lo necesita.</p>
              <p>El reto “Apoyos que se pueden seguir” dio contexto al proyecto: las personas necesitan consultar sus ayudas y comunicar novedades; las entidades necesitan coordinar entregas y dar seguimiento.</p>
              <p>VERIDIA conecta estas necesidades con un flujo de consulta, confirmación y reporte, y una vista pública que protege los datos personales mediante información agregada.</p>
              <ExternalLink href="https://hack.usecroma.com/retos/apoyos-que-se-pueden-seguir">Conocer el reto</ExternalLink>
            </div>
          </div>
        </section>

        <section className="case-solution" aria-labelledby="case-solution-title">
          <div className="editorial-container">
            <div className="section-index section-index-dark"><span>02 — La solución</span><span>Un proyecto / Tres experiencias</span></div>
            <div className="case-split case-solution-heading">
              <h2 id="case-solution-title">Un recorrido.<br /><em>Tres perspectivas.</em></h2>
              <p>Una experiencia para quien recibe, otra para quien observa y otra para quien coordina. Cada superficie responde a una necesidad distinta del mismo proceso.</p>
            </div>
            <div className="case-surfaces">
              {surfaces.map(({ icon: Icon, name, title, description, href, link }, index) => (
                <article className="case-surface" key={name}>
                  <div className="case-surface-index"><span>0{index + 1}</span><Icon size={23} aria-hidden="true" /></div>
                  <p className="eyebrow">{name}</p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ExternalLink href={href}>{link}</ExternalLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="case-section editorial-container" aria-labelledby="case-role-title">
          <div className="section-index"><span>03 — Mi participación</span><span>Frontend / UI/UX</span></div>
          <div className="case-split">
            <h2 id="case-role-title">Entre la interfaz<br /><em>y la experiencia.</em></h2>
            <div className="case-copy">
              <p className="case-lead">Mi participación en VERIDIA se centró en frontend y UI/UX, dentro de un proyecto construido en equipo.</p>
              <p>Este caso presenta la solución completa para dar contexto a esa participación. La arquitectura, los servicios y la operación de la plataforma forman parte del trabajo colectivo.</p>
              <div className="case-role-tags"><span>Frontend development</span><span>UI/UX design</span></div>
            </div>
          </div>
        </section>

        <section className="case-section case-architecture editorial-container" aria-labelledby="case-architecture-title">
          <div className="section-index"><span>04 — Arquitectura</span><span>Interfaces / Servicios / Datos</span></div>
          <div className="case-split">
            <h2 id="case-architecture-title">Dos interfaces.<br /><em>Una API común.</em></h2>
            <p className="case-copy">Los tres repositorios documentan los frontends de ciudadanía y funcionarios, y un backend compartido. La plataforma utiliza Cloudflare Workers para su despliegue.</p>
          </div>
          <div className="case-system" role="group" aria-label="Ciudadanía y sistema operativo se conectan con la API compartida">
            <div className="case-system-clients">
              <div className="case-system-node"><Users size={20} aria-hidden="true" /><div><h3>Ciudadanía y transparencia</h3><p>Portal público · Astro</p></div></div>
              <div className="case-system-node"><Landmark size={20} aria-hidden="true" /><div><h3>Sistema operativo</h3><p>Astro · React · SWR · Zustand</p></div></div>
            </div>
            <div className="case-system-connector" aria-hidden="true"><span /><ArrowRight size={24} /></div>
            <div className="case-system-api"><Server size={24} aria-hidden="true" /><p className="eyebrow">Backend compartido</p><h3>Hono + Cloudflare Workers</h3><p>D1 / Drizzle · KV · R2</p></div>
          </div>
          <dl className="case-tech-details">
            <div><dt>Interfaz de funcionarios</dt><dd>Tailwind CSS y shadcn/ui para la interfaz. SWR y Zustand para el estado y Better Auth como cliente de autenticación.</dd></div>
            <div><dt>Servicios y almacenamiento</dt><dd>D1 y Drizzle para datos; KV para caché y deduplicación; R2 privado para archivos, según la documentación del backend.</dd></div>
          </dl>
          <ExternalLink href="https://govtech-backend.i-montes.workers.dev/docs">Explorar documentación de la API</ExternalLink>
        </section>

        <section className="case-result" aria-labelledby="case-result-title">
          <div className="editorial-container">
            <div className="section-index section-index-contact"><span>05 — El resultado</span><span>GovTech Hackathon 2026</span></div>
            <div className="case-result-heading"><Trophy size={30} aria-hidden="true" /><p className="eyebrow">Mi segunda hackathon</p><h2 id="case-result-title">Una experiencia<br /><em>para recordar.</em></h2><p>VERIDIA fue el proyecto ganador del Track de Transparencia de GovTech Hackathon 2026. Un reconocimiento al trabajo del equipo y a la propuesta presentada.</p></div>
            <ExternalLink href="https://hack.usecroma.com/" className="case-button case-button-on-color">Conocer la hackathon</ExternalLink>
          </div>
        </section>

        <section id="repositorios-veridia" className="case-section editorial-container" aria-labelledby="case-team-title">
          <div className="section-index"><span>06 — El equipo</span><span>Créditos / Repositorios</span></div>
          <div className="case-split">
            <div><h2 id="case-team-title">Construido<br /><em>en equipo.</em></h2><p className="case-team-note">Mi aporte: frontend y UI/UX. Los repositorios reúnen el trabajo colectivo de las distintas partes de VERIDIA.</p></div>
            <div className="case-repositories">{repos.map((repo, index) => <a key={repo.href} href={repo.href} target="_blank" rel="noopener noreferrer"><span className="case-repo-number">0{index + 1}</span><div><span>{repo.detail}</span><h3>{repo.label}</h3></div><ArrowUpRight size={22} aria-hidden="true" /></a>)}</div>
          </div>
        </section>

        <div className="case-closing">
          <div className="editorial-container">
            <Link className="case-back-to-work" to="/#proyectos"><span className="eyebrow">Seguir explorando</span><span>Más proyectos <ArrowUpRight aria-hidden="true" /></span></Link>
            <SiteFooter />
          </div>
        </div>
      </main>
    </div>
  );
}

export default VeridiaCaseStudy;
