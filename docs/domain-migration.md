# Migración del dominio profesional

Estado del 14 de diciembre de 2026. Cambios de código locales, sin commit, push ni despliegue.

## Implementación

Repositorio: `luciaduque248/PortfolioSRD`, base `1cd8b32`. React 19, React Router 7, CRA 5 / CRACO 7, Tailwind y CSS; Vercel `portfolio-srd`. Comprobado en el panel de Vercel: Root Directory `frontend`, Build Command `yarn build`, Output Directory `build`, Install Command `yarn install`. `yarn build` ejecutará el script actualizado y la generación SEO; no se cambió la configuración remota.

`frontend/src/data/site-seo.json` define dominio, perfiles verificables y las dos rutas públicas: `/` y `/proyectos/veridia`. El build genera metadatos en HTML inicial, sitemap XML e imágenes sociales copiadas sin alterar los originales. `RouteSeo` sincroniza la navegación del cliente. No se migró el framework ni se cambiaron estilos, animaciones, proyectos, formulario o integraciones.

`frontend/vercel.json` prepara un 308 limitado al host anterior, normalización de aliases del HTML, entrega del caso y fallback 404 con noindex. Su comportamiento en la plataforma requiere validación después del despliegue; el servidor local de revisión no es Vercel. El contenido principal continúa renderizándose con JavaScript; los metadatos y sitemap sí se entregan sin JavaScript.

## Auditoría de producción

- Dominio raíz y www verificados por Vercel. www configura 308 a la raíz; navegación del caso termina correctamente en la raíz.
- Antes de publicar faltan canonical, descripción, Open Graph, Twitter Cards y JSON-LD. `/sitemap.xml` devuelve 200 con HTML, no XML. Las rutas inexistentes devuelven 200.
- Cloudflare: ambos CNAME apuntan a Vercel y están en DNS only. Nameservers públicos: `cosmin.ns.cloudflare.com`, `gail.ns.cloudflare.com`.
- DNSSEC deshabilitado en Cloudflare; Google Public DNS responde NOERROR sin DS en .dev ni DNSKEY en la zona. No se observa SERVFAIL; no hay cadena DNSSEC activa.
- HTTPS confiable en Chrome para saraduque.dev; certificado Let's Encrypt, emitido 14/12/2026, vence 14/03/2027.
- Registros heredados conservados: FTP, IMAP, mail, POP/POP3, SMTP, webmail, wildcard hacia parking y SPF de DonDominio. No hay MX público. Revisar dependencias de correo y parking con la propietaria antes de modificar o eliminar registros.

## Search Console

COMPLETADA: propiedad Dominio `saraduque.dev` registrada y verificada en la sesión de la propietaria. Se añadió exclusivamente el TXT real generado por Google en Cloudflare, nombre `@`, TTL Auto. El valor no se almacena aquí. Conservarlo para mantener la verificación.

Google muestra datos en procesamiento; no se ha demostrado indexación. PENDIENTE: enviar `https://saraduque.dev/sitemap.xml` después de publicar y comprobar que responde 200 como XML con exactamente las dos rutas indexables.

Ruta manual: Search Console → selector de propiedad → Añadir propiedad → Dominio → `saraduque.dev` (sin https) → Cualquier proveedor de DNS → TXT. Copiar el valor real; Cloudflare → dominio → DNS → Records → Add record → TXT, Name `@`, Content el valor de Google, TTL Auto → Save; volver a Google → Verificar. No usar la autorización automática de Cloudflare si no se quiere conceder acceso adicional.

Para enviar: propiedad verificada → Indexación → Sitemaps → Añadir sitemap → URL completa anterior → Enviar. Después, Inspección de URLs para inicio y caso; distinguir solicitud de indexación de indexación confirmada.

## DNSSEC — REQUIERE AUTORIZACIÓN independiente

1. Cloudflare → saraduque.dev → DNS → Settings → DNSSEC → Enable DNSSEC.
2. Abrir DS record y copiar exactamente Key Tag, Algorithm, Digest Type y Digest generados; no usar valores de ejemplo.
3. DonDominio → gestión del dominio → DNS → menú de tres puntos → Crear entrada DNSSEC. Introducir los parámetros DS de Cloudflare y guardar. No cambiar nameservers ni CNAME.
4. Tras propagación, confirmar DS público en .dev, DNSKEY de Cloudflare y respuestas validadas AD=true para A/AAAA; comprobar DNSViz y ambos hosts sin SERVFAIL. Si falla, investigar antes de tocar firmas o DS.
5. Para revertir, retirar primero el DS en el registrador y esperar que expire su TTL antes de desactivar la firma de la zona.

Fuentes: [Cloudflare DNSSEC](https://developers.cloudflare.com/dns/dnssec/), [DonDominio DNSSEC](https://www.dondominio.com/es/help/266/dnssec-que-es-y-como-funciona/), [verificación de Google](https://support.google.com/webmasters/answer/9008080).

## GitHub y LinkedIn — REQUIERE AUTORIZACIÓN

GitHub CLI instalado pero autenticación inválida. Conector GitHub con lectura del toolkit privado comprobada. Website del perfil vacío; homepage de PortfolioSRD aún apunta al dominio anterior. README del perfil preparado fuera de este repo en `C:/Users/ASUS/Documents/saraduque-domain-review/github-profile/README.md`: exactamente tres sustituciones de URL, sin cambios visuales ni de contenido profesional.

LinkedIn tiene sesión disponible. Se identificó el dominio antiguo en Acerca de y en Destacado; no se guardó ningún cambio público. Tras autorización:
- Perfil → lápiz de Acerca de → sustituir únicamente la URL del portafolio → Guardar.
- Destacado → lápiz / gestionar → editar el enlace del portafolio → cambiar su URL a `https://saraduque.dev`, conservando título, descripción e imagen → Guardar.
- Información de contacto → lápiz → añadir o actualizar Sitio web al dominio oficial sin borrar otros campos.
- Revisar presentación y otros enlaces del perfil; no modificar publicaciones o documentos antiguos.

## Publicación después de aprobación

Revisar los diffs de ambos repositorios y el README de perfil antes de ejecutar. Si origin/main avanzó, integrar preservando cambios antes de publicar; no usar force push.

```powershell
Set-Location C:\Users\ASUS\Documents\PortfolioSRD
git diff --check
git diff
git add -- README.md TASK_PROGRESS.md docs/domain-migration.md frontend/README.md frontend/package.json frontend/public/index.html frontend/public/manifest.json frontend/public/robots.txt frontend/src/App.js frontend/src/components/VeridiaCaseStudy.jsx frontend/src/components/RouteSeo.jsx frontend/src/data/site-seo.json frontend/src/lib/seo.js frontend/scripts/generate-seo.cjs frontend/vercel.json
git commit -m "Configure saraduque.dev metadata and canonical routes"
git push origin main
```

El push a main puede disparar el despliegue automático de Vercel; aprobar push implica aprobar esa publicación. No es necesario lanzar un segundo despliegue.

```powershell
Set-Location C:\Users\ASUS\personal-ai-toolkit
git diff --check
git add -- profiles/general.md profiles/desarrollo.md TASK_PROGRESS.md
git commit -m "Persist official professional portfolio domain"
git push origin main
```

La autenticación se hace personalmente, sin compartir credenciales:

```powershell
gh auth login --hostname github.com --web
gh api --method PATCH user -f blog=https://saraduque.dev
gh repo edit luciaduque248/PortfolioSRD --homepage https://saraduque.dev
```

Para el README de perfil, volver a leer el SHA remoto y comparar con SOURCE.json. Si cambió, actualizar el borrador antes de publicar. `update-readme.json` contiene el README modificado y el SHA observado, sin credenciales. Su PUT crea un commit público:

```powershell
gh api repos/luciaduque248/luciaduque248/contents/README.md --jq .sha
# Solo si el SHA coincide con SOURCE.json y se aprobó el cambio:
gh api --method PUT repos/luciaduque248/luciaduque248/contents/README.md --input C:\Users\ASUS\Documents\saraduque-domain-review\github-profile\update-readme.json
```

## Verificación después de publicar

```powershell
curl.exe -I https://saraduque.dev/
curl.exe -I https://www.saraduque.dev/proyectos/veridia
curl.exe -I https://portfolio-srd.vercel.app/proyectos/veridia
curl.exe -I http://saraduque.dev/
curl.exe -I https://saraduque.dev/ruta-inexistente-auditoria
curl.exe -I https://saraduque.dev/proyectos/veridia/
curl.exe -I https://saraduque.dev/proyectos/veridia.html
curl.exe https://saraduque.dev/sitemap.xml
curl.exe https://saraduque.dev/robots.txt
Resolve-DnsName saraduque.dev -Type NS
Resolve-DnsName saraduque.dev -Type DS -Server 1.1.1.1
```

Comprobar 200 en las dos rutas reales y recursos, 404 en una inexistente, 308 sin bucles en aliases, y canonical absoluto correcto en el HTML inicial y al navegar. Confirmar que las redirecciones conservan rutas y parámetros que sean necesarios.

## Validación local ejecutada

- Build de producción correcto con diagnósticos ESLint; sin script de lint independiente.
- Test runner con CI y --watchAll=false: código 0; no hay tests existentes.
- Validador independiente de HTML/XML: canonical único, descripción, OG, Twitter, Person/WebSite, recursos locales, imágenes idénticas al original, robots, manifest e icono correctos.
- Chromium: inicio ↔ VERIDIA actualiza metadatos sin duplicarlos; queries/hash canonizan a la ruta limpia; fallback 404 y noindex.
- Inicio y caso en temas claro/oscuro a 320, 390, 768, 1024 y 1440 px: sin desbordamiento horizontal.
- Sin imágenes cargadas rotas ni campos sin etiqueta en inicio; sin anclas locales rotas ni enlaces externos target=_blank inseguros en el caso. Enlaces externos no auditados exhaustivamente.
- CSS compilado con los mismos hashes de producción; sin cambios en CSS, datos de proyectos, lockfiles ni dependencias.
- Avisos: caniuse-lite antiguo y deprecación fs.F_OK. Lighthouse CLI no disponible; no instalado ni puntuación inventada. Sin pruebas en dispositivos físicos, Safari o Firefox.

## Archivos de esta entrega

PortfolioSRD (versionables):
- `README.md`, `TASK_PROGRESS.md`, `docs/domain-migration.md`.
- `frontend/README.md`, `frontend/package.json`, `frontend/vercel.json`.
- `frontend/public/index.html`, `frontend/public/manifest.json`, `frontend/public/robots.txt`.
- `frontend/src/App.js`, `frontend/src/components/VeridiaCaseStudy.jsx`.
- `frontend/src/components/RouteSeo.jsx`, `frontend/src/data/site-seo.json`, `frontend/src/lib/seo.js`, `frontend/scripts/generate-seo.cjs`.

Toolkit (versionables): `profiles/general.md`, `profiles/desarrollo.md`, `TASK_PROGRESS.md`. No fue necesario duplicar la preferencia en AGENTS.md, la configuración global ni las skills: la cadena global Codex → toolkit/AGENTS.md → profiles/general.md ya existe y se comprobó, también contra AGENTS.md remoto.

Fuera de los repositorios: `C:/Users/ASUS/Documents/saraduque-domain-review/` contiene el README de perfil, procedencia/SHA y cuerpo de actualización sin ejecutar, además de `validate.py` y el servidor temporal de revisión. Los archivos `build/index.html`, `build/proyectos/veridia.html`, `build/404.html`, `build/sitemap.xml` y `build/social/*` son salidas generadas e ignoradas por Git.

Skills aplicadas: automatic-skill-router (canónico), seo-technical, cv-latex (solo reglas para futuros documentos), computer-use. Herramientas directas: Git, GitHub/Vercel conectados, Chromium/Playwright y Python existente. Sin agentes adicionales ni instalaciones.

Comprobaciones adicionales de producción: www respondió 308 y conservó ruta y query; el destino respondió 200. El dominio antiguo sigue respondiendo 200, confirmado antes de publicar. Navegación HTTP → HTTPS mediante HSTS de Chromium: 307 interno, no una comprobación del código HTTP del servidor. SHA remoto del portafolio igual al local y al desplegado: `1cd8b325737231be36ff82b260b3298385152dce`.

Cabeceras observadas: no había CSP, X-Frame-Options, X-Content-Type-Options ni Referrer-Policy explícitas en la respuesta del caso. Mejora pendiente fuera de este cambio: definir y probar una política compatible con analítica, EmailJS y recursos existentes, sin romper integraciones. El 308 de www sí incluye HSTS; no se infiere una auditoría completa de cabeceras de todos los recursos.
