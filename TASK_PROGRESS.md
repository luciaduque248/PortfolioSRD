# Progreso del proyecto

## 2026-12-14 — Continuidad visual del caso VERIDIA

Base: commit `9001ac2` en `main`. Entrega validada y publicación en `main` autorizada por la propietaria. Consultar el historial Git para identificar el commit de esta entrega.

- Recompuesto `/proyectos/veridia` con tokens y temas existentes, contenedor editorial, titulares sans con énfasis serif, índices de sección y acentos violeta.
- La portada aprobada se mantiene íntegra y con dimensiones explícitas. La sección de resultado recoge que fue la segunda hackathon y el premio indicado por la propietaria.
- Cabecera `Navbar` reutilizada; navegación desde páginas internas hacia secciones de inicio. Descripción accesible para el menú móvil.
- Extraído `SiteFooter` desde Contact para reutilizar el mismo pie en inicio y el caso, sin cambiar el formulario ni sus servicios.
- Scroll al cambiar de ruta, enlaces de vuelta a proyectos, salto al contenido y título de documento. La página sigue cargándose de forma diferida.
- Añadido `AGENTS.md` como guía canónica del proyecto y `AGENT.md` como referencia al archivo reconocido por agentes.

### Validación

- `npm.cmd run build`: compilación final correcta, sin errores de ESLint. Advertencias del entorno: Browserslist antiguo y deprecación `fs.F_OK` de las herramientas. No hay scripts independientes de lint/tipos en package.json.
- Chromium local: ambos temas a 320, 390, 768, 1024 y 1440 px; sin desbordamientos de elementos del caso. Inspección visual de escritorio y móvil, comparada con la portada del portafolio.
- Revisión de contraste calculado de 91 elementos de texto del caso en cada tema: sin resultados por debajo de 4.5:1 para texto normal / 3:1 para texto grande. No equivale a una auditoría completa de accesibilidad.
- Navegación inicio → caso → proyectos, menú móvil Work, persistencia de tema y scroll al inicio del caso: correctos. Se conservan los 16 proyectos.
- Teclado: Tab muestra el salto al contenido con foco visible; Enter enfoca el main. Escape cierra el menú y devuelve el foco a su botón. Consola del caso recargado sin errores ni aviso de descripción de Radix.
- `git diff --check`: correcto. No probado en dispositivos físicos, Safari o Firefox.

### Preferencia confirmada

Toda ampliación futura debe conservar el sistema visual del portafolio vigente. La identidad de cada proyecto se presenta en su portada/capturas, dentro de la composición, temas y navegación del portafolio. Aplicar `AGENTS.md` antes de cambios adicionales.

## 2026-12-14 — Dominio profesional y SEO (pendiente de publicación)

Base 1cd8b32; cambios locales sin commit, push ni despliegue. Metadatos por ruta en HTML inicial y navegación, sitemap generado, robots y manifest, imágenes sociales existentes, redirección limitada al host anterior y fallback 404/noindex preparados. Se preservaron estilos, animaciones, proyectos e integraciones.

Search Console: propiedad Dominio verificada mediante el TXT real añadido en Cloudflare. Datos en procesamiento; sitemap pendiente hasta desplegar XML válido. Cloudflare DNSSEC deshabilitado, sin DS/DNSKEY públicos ni SERVFAIL observado. No se cambiaron CNAME, DNS only, nameservers ni registros heredados.

Build y diagnósticos ESLint correctos; test runner CI sin tests existentes, código 0. HTML/XML y recursos validados; navegación, canonicals y temas a 320/390/768/1024/1440 sin desbordamientos. CSS compilado conserva hashes; Lighthouse no disponible. Advertencias preexistentes de Browserslist y fs.F_OK. Detalle, limitaciones y comandos: docs/domain-migration.md.

GitHub y LinkedIn auditados, sin cambios públicos; README de perfil preparado fuera del repo. Identidad para documentos futuros centralizada en el toolkit local; no se buscaron ni modificaron documentos profesionales antiguos en el alcance actualizado. La publicación de ambos repositorios y perfiles requiere aprobación nueva; DNSSEC requiere autorización independiente.

Publicacion de esta entrega autorizada por la propietaria; DNSSEC sigue excluido. Se usara el conector GitHub porque la terminal no tiene red y gh no tiene autenticacion valida. Estado final por verificar.
