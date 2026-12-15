# Instrucciones para trabajar en PortfolioSRD

<!-- personal-ai-toolkit -->
Lee explícitamente `C:/Users/ASUS/personal-ai-toolkit/AGENTS.md` como fuente canónica de preferencias personales. Consulta solo los perfiles pertinentes. Las instrucciones de este proyecto prevalecen.
<!-- /personal-ai-toolkit -->

## Regla de continuidad visual

Toda página adicional, caso de estudio, proyecto, sección o componente debe parecer parte del portafolio actual de Sara Duque. Antes de implementar, inspecciona la versión vigente del sitio y sus componentes. No diseñes una identidad visual independiente a partir de la temática del proyecto presentado. La identidad de cada proyecto se conserva en su portada y capturas; el marco de presentación pertenece al portafolio.

## Fuentes de diseño

- `frontend/src/styles/tokens.css`: colores semánticos, temas claro/oscuro, espaciado, ancho y easing. Utiliza `var(--bg)`, `var(--text)`, `var(--line)`, `var(--violet)` y las demás variables existentes.
- `frontend/src/index.css`: tipografía, `portfolio-shell`, `editorial-container`, `section-index`, cabecera, contacto y pie.
- `frontend/src/styles/editorial-refinements.css`: títulos editoriales, énfasis serif, jerarquía y presentación de proyectos.
- `frontend/src/styles/desktop-navbar.css` y `frontend/src/styles/project-cover-frame.css`: navegación y tratamiento vigente de portadas. Respeta las capas importadas en `frontend/src/index.js`.
- `frontend/src/components/Portfolio.jsx`, `Navbar.jsx`, `SiteFooter.jsx` y `VeridiaCaseStudy.jsx`: referencias de composición y componentes reutilizables.

## Criterios obligatorios

1. Mantén la familia tipográfica heredada, los titulares de alto contraste con espaciado ajustado y los énfasis en Georgia/serif cursiva ya presentes. Utiliza la paleta azul/violeta del sitio y su alternancia editorial de superficies; no introduzcas colores, fuentes, tarjetas, gradientes o efectos ajenos sin solicitud explícita.
2. Reutiliza `Navbar` y `SiteFooter` en páginas adicionales. Conserva el selector de tema y la preferencia `portfolio-theme`. Verifica que la navegación desde rutas internas vuelva a las secciones de inicio.
3. Usa `editorial-container`, los tokens de espaciado y los índices de sección. Añade solo estilos específicos con alcance limitado a la nueva página; evita reglas globales que alteren otros proyectos.
4. Respeta los temas claro y oscuro. No fijes un tema distinto para una página adicional ni repitas una paleta desconectada de los tokens. Verifica contraste de texto, controles y foco en ambos temas.
5. Conserva las portadas aprobadas sin recolorear, deformar ni recortar información relevante. No presentes material gráfico conceptual como captura real del producto.
6. Diseña la reorganización móvil, no una reducción del escritorio. Revisa 320, 390, 768 y 1440 px y al menos un tamaño intermedio; comprueba que no haya desbordamientos, navegación inaccesible ni títulos superpuestos. Conserva áreas táctiles de al menos 44 px, semántica, teclado, foco visible y movimiento reducido.
7. Usa los iconos de `lucide-react` existentes. La animación es opcional; solo incorpórala si tiene propósito y respeta `prefers-reduced-motion` y punteros táctiles.
8. Conserva el orden relativo, datos, identificadores, enlaces y comportamiento de los proyectos existentes. Un proyecto nuevo debe tener un identificador único y encajar en los filtros y el orden editorial actuales.
9. No inventes funcionalidades, resultados, métricas, experiencias, integrantes ni atribuciones. Limita la participación personal a lo confirmado y acredita el trabajo colectivo.

## Flujo de trabajo

- Lee `TASK_PROGRESS.md` si existe, revisa `git status` y las instrucciones aplicables antes de editar. Conserva cambios locales ajenos.
- Antes de commit/push, consulta las referencias remotas cuando esté autorizado. Si el sitio remoto avanzó, conserva su diseño vigente al integrar los cambios.
- Para diseño e interacciones, utiliza la skill local pertinente de `.agents/skills/`, sin imponer una metodología extensa a un ajuste simple ni delegar sin autorización.
- Ejecuta el build de producción con `npm.cmd run build` en `frontend` cuando cambies implementación. Comprueba los scripts reales de `package.json`: no declares lint o tipos independientes si no existen. El build de CRA incluye sus diagnósticos de ESLint.
- Verifica visualmente la nueva página junto al portafolio, los dos temas, tamaños responsive y navegación. Documenta lo que comprobaste y cualquier limitación; no declares validaciones que no ejecutaste.
- Guarda un resumen breve en `TASK_PROGRESS.md` para tareas importantes. No guardes secretos ni conversaciones.
- Commit, push y despliegue necesitan autorización explícita del usuario para la entrega correspondiente. Una autorización anterior no habilita publicar todos los cambios futuros.
