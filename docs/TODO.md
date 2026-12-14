# TODO — syntropylog-site

Fuente de verdad del estado del sitio. Lo que no está acá, no está pendiente.

> Antes de esto el estado no vivía en ningún lado: `plan-mejora-sitio.txt` era el plan original y
> quedó desactualizado (marcaba "FASE 3 ✅ EN PROGRESO" con todas las casillas vacías). Se archivó
> en `docs/historico/`.
>
> Los hechos verificados del repo —gate, invariantes, trampas— están en
> `.claude/rules/00-sf-gate.md`. Acá va **solo lo accionable**.

---

## Bugs abiertos

### [ ] El 404 sale sin `lang` y en inglés
Desde que `[locale]` es dueño del `<html>` (rama `feat/vitrina`), no hay layout raíz común y Next
usa su 404 por defecto: `<html>` sin `lang` y «This page could not be found». Status correcto (404).
*Camino posible (sin verificar):* un `not-found` propio por idioma o el 404 global de Next.

### [ ] A 768 px el logo se encima con el primer link del menú
Visto a mano el 2026-12-11 en el navegador, a 768 × 1024 en `/es`: «SyntropySoft» tapa a «Webs».
El header no cambió en la rama de la vitrina nueva, así que viene de antes. Sin repro automatizado.

---

## Gaps

### SEO / indexabilidad
- [ ] **Twitter card.** Falta; Open Graph ya está.

### Calidad
- [ ] **No hay tests.** Ni runner ni un solo archivo. El gate es `pnpm lint` + `pnpm build`.
      Decidir el runner (Vitest + Testing Library es lo natural acá) y arrancar por lo que más
      duele: paridad de claves `en`/`es`, y `negotiateLocale` que ya es una función pura y se testea
      sola.
- [ ] **`/syntropylog` sin rediseñar** (paso 6 del plan de la vitrina): su botón principal es blanco
      sobre `sky-500` (2,71:1, pide 4,5:1), vosea («Empezá») y conserva tarjetas iguales.

### Infraestructura
- [ ] **Vulnerabilidades del toolchain de build.** `pnpm audit` reporta 23 (8 moderate, 15 high) al
      2026-08-23 — **todas de build**: `pnpm audit --prod` da limpio, nada llega al visitante.
      No es urgente; sí conviene no dejarlo crecer.
- [ ] **Rama `vercel/react-server-components-cve-vu-149ycb`.** Tiene 1 commit que `main` no tiene
      ("Fix React Server Components CVE vulnerabilities"). Verificar si el fix ya llegó por la subida
      a Next 16 y, si sí, borrarla.
- [ ] **`.nvmrc` dice `20` pero el build corre con 22.** `engines` pide `>=20.9.0`, así que las dos
      cumplen. Decidir una y que digan lo mismo.
- [ ] **Confirmar en el log de build de Vercel que usa pnpm.** Con `packageManager` pinneado debería,
      pero conviene verlo una vez.

### Documentación
- [ ] **`syntropysoft.github.io/syntropylog-doc` sigue publicada y no se va a mantener.** Se le quitó
      el link del sitio (nav y footer), pero **eso no la despublica**: el repo `syntropylog-doc` es
      público, GitHub Pages la sirve, y el buscador la tiene indexada. Último push 2026-03-15; no
      menciona Python, .NET, slpy ni sl4n — documenta la etapa Node-only contra un paquete que hoy va
      por 2.1.0. Una doc huérfana y equivocada hace más daño que una linkeada: alguien la encuentra
      buscando, sigue instrucciones viejas y concluye que el producto está roto.
      Opciones: apagar GitHub Pages (404 limpio) · reemplazarla por una sola página que diga que está
      obsoleta y apunte a los README y a `llms.txt` (captura el tráfico de búsqueda y lo redirige) ·
      archivar el repo. La segunda es la mejor para reputación.
- [x] **Dónde vive la documentación: en los README** — 2026-08-23. Verificado que los tres registries
      los publican enteros: PyPI 37.201 caracteres, NuGet 31.216, npm 18.744. La matriz de lenguajes
      ya linkea a esas páginas, así que **es** el índice de documentación; se agregó una línea bajo la
      tabla diciéndolo. Si algún día vuelve un sitio de docs propio, esa línea es lo que se
      reemplaza.

### Contenido nuevo (Partes 2 y 3)
- [ ] **Maquetas conceptuales** de login/dashboard (syntroAuth) y del depósito de logs + libro de
      actas. No funcionales, y **rotuladas como maquetas de forma visible**: un senior que clickea un
      login y descubre que es un dibujo sin aviso concluye que vendemos humo.
- [ ] **Demo hosteada del ejemplo 22.** 9 servicios + Kafka + Redis + collector .NET AOT. No va en
      Vercel; Railway es el camino probado. Riesgos sin resolver: costo con Kafka permanente, reset
      de estado entre visitantes, y abuso del botón "Place order".

### Estudio (home de webs para comercios)
- [ ] **El precio**: la idea es «sale menos que una cena para cuatro en un restaurante de tu zona». Se
      charla antes: tiene que ser cierta en el país más barato al que se le habla.
- [ ] **El faro chico**: una versión simplificada (torre y haz, sin las líneas de log) que se lea a
      16–32 px. Hoy el header y el favicon usan el faro completo achicado.
- [ ] **«De tu Instagram a esto»**: el antes (un perfil ficticio) y el después, lado a lado. Falta la
      captura de un Instagram de ejemplo ficticio.
- [ ] **La demo vosea y el sitio tutea.** Aceptado hasta que el kit tenga plantilla neutra (ficha 075
      del repo `integral-kit-negocio`).

### Contenido
- [ ] **El sitio no tiene ningún canal de contacto.** El footer mostraba el mail personal del
      maintainer como literal en el JSX; se quitó al pasar el footer a servidor, y quedó solo
      LinkedIn. Decidir con qué se reemplaza — es la única forma que tenía un visitante de escribir.
- [ ] **El formulario de contacto se borró** (estaba en dos implementaciones, ninguna funcional).
      Si se quiere contacto, se hace de cero: un endpoint real, sin credenciales en el cliente y sin
      el mail personal en la UI. Las claves `contact.*` de los locales se conservaron — el copy está
      escrito.
- [ ] **`src/app/[locale]/page.tsx` no monta ninguna sección de contacto.** Decidir si va.

---

## Hecho

- [x] **`/ml/callback`, el callback OAuth de la app de Mercado Libre de stockflow** — 2026-12-14, rama
      `feat/ml-callback`. Mercado Libre pide un `redirect_uri` https y stockflow no tiene dominio
      público: la ruta contesta un 302 a `STOCKFLOW_ML_CALLBACK_URL` (por defecto
      `http://localhost:5243/ml/callback`, que el navegador sigue sin túnel) con solo `code`, `state` y
      `error`. El destino nunca sale de un parámetro; `Cache-Control: no-store` y
      `Referrer-Policy: no-referrer`; no loguea. Un destino que no es http(s) da 500. Verificado a mano,
      sin test, contra `pnpm build && pnpm start`: los 302, que `redirect_uri`/`next` en el query se
      descartan, POST 405 y `/ml` 404. La Redirect URI registrada en el DevCenter tiene que ser
      `https://syntropysoft.com/ml/callback` (ficha 125 de `integral-kit-negocio`).

- [x] **La vitrina muestra la demo con el diseño nuevo** — 2026-12-11, rama `feat/vitrina-demo-al-dia`.
      Dos capturas en lugar de una, cada una con su texto (aprobados por Gabriel): los productos
      (categorías como historias, grilla en dos columnas, «Agregado» y la barra de Carrito y Chat) y
      el chat abierto con las preguntas sugeridas. La captura entra entera (375 × 812 a 2x): la barra
      de abajo es parte de lo que se muestra. Sale `hero.demo_alt` y la `description` de la demo: el
      `alt` y el texto son de cada captura, y el listado de demos usa el de la primera. El hero pasa
      a dos columnas recién en `lg`; antes, los dos celulares van debajo del texto (lado a lado desde
      `sm`, uno debajo del otro en el celular). Las capturas son de `demo.syntropysoft.com` después
      del deploy del 2026-12-11 a las 07:07 UTC (el servicio del kit en Railway no tiene repo
      conectado: un push a `main` del kit no publica la demo, la despliega Gabriel a mano), y
      coinciden con las de un build local del kit en `main` (51d23c8). Verificado sobre `pnpm build && pnpm start`: en `/es` y
      `/en`, las dos imágenes con su `alt` y su epígrafe en el HTML, la primera con prioridad y la
      segunda diferida, cero claves crudas, `/demos/estetica.jpg` en 404; paridad en/es por script
      (rutas de claves en `common`, `estudio` y `syntropylog`); a 375, 768 y 1280 px mirado en el
      navegador, a 375 sin scroll horizontal.
- [x] **«Quién está detrás»** — 2026-12-10. Nombre, cargo, experiencia en entornos bancarios
      (genérica: sin empleadores ni clientes por nombre, decisión de Gabriel), enlace al perfil
      laboral y tres beneficios para el comercio que sólo dicen lo que ya incluye el servicio. Sin foto.
- [x] **La home es la vitrina** — 2026-12-10, rama `feat/vitrina`, sin mergear. Sale el spinner de
      2,5 s (el contenido salía en `opacity: 0` en el HTML servido); `<html lang>` dice el idioma del
      documento; `<nav>` con nombre, «Saltar al contenido», menú del celular opaco que cierra con
      Escape y devuelve el foco, nombres accesibles traducidos y `prefers-reduced-motion`. La paleta y
      las fuentes salen del faro (Newsreader para títulos, Schibsted Grotesk para el cuerpo; salen
      Inter, Geist y Geist Mono). La demo del kit (`demo.syntropysoft.com`) va en el hero como
      captura. Tuteo neutro. Favicon de 3,5 KB en lugar del PNG de 691 KB.
      Verificado sobre `pnpm build && pnpm start`: status de `/` (307), `/es`, `/en`,
      `/es/syntropylog`, `/en/syntropylog`, `robots.txt`, `sitemap.xml` (200) y `/es/no-existe`,
      `/fr`, `/xx/yy`, `/es/syntropylog/x` (404); `lang` por idioma en el HTML; copy en el HTML sin
      JS; paridad en/es por script (rutas y cardinalidades) en `common`, `estudio` y `syntropylog`;
      a 375 px sin scroll horizontal, contraste sin fallas (el detector da rojo con una prueba
      plantada), todos los toques ≥ 44 px, un `h1` y títulos en orden; menú recorrido con teclado;
      LCP 288 ms sobre la captura de la demo (local, una corrida) y CLS 0; fuentes 96 KB.
- [x] **La home pasa a ser el estudio** — 2026-12-08. `/[locale]` vende webs para comercios armadas
      desde su Instagram (cómo funciona, qué incluye, demos, preguntas, contacto por WhatsApp) y
      presenta la línea de librerías. Sin precio público: se pasa por mensaje. La landing de
      SyntropyLog se mudó intacta a `/[locale]/syntropylog`, con su metadata y canonical propios.
      Contacto y demos salen de `src/config/`, no del JSX. Entran `sitemap.xml` y `robots.txt`.
      Verificado contra `pnpm build && pnpm start`: status de `/`, `/es`, `/en`, `/es/syntropylog`,
      `/en/syntropylog` (200), `/es/no-existe` y `/es/syntropylog/x` (404); copy presente en el HTML
      servido; paridad de claves en/es comparada por script en `common`, `estudio` y `syntropylog`;
      variante con WhatsApp y demos cargados (con valores de prueba, sin commitear) que muestra los
      botones y oculta las demos sin texto; 375 px sin scroll horizontal.
- [x] **El estudio le habla a Latinoamérica y España** — 2026-12-08. Textos del estudio en tuteo
      neutro (sin voseo ni referencias a Argentina; "citas", "enlace", dominio "de tu país o .com") y
      una pregunta nueva "¿Sirve para mi país?", con su gemela en inglés. La landing de SyntropyLog
      no se tocó. Verificado: paridad en/es por script y HTML servido de `/es` sin voseo.
- [x] **Número de WhatsApp cargado** — 2026-12-08. Celular argentino, con el 9 que exige wa.me.
      Verificado en el HTML servido de `/es` y `/en`.

- [x] **Parte 1: el sitio dice una sola cosa** — 2026-08-23. Posicionamiento de observabilidad
      multi-lenguaje con lo único publicado y verificable. Salen el ecosistema de cuatro productos,
      los deep dives de SyntroJS y la sección de patrocinadores (que renderizaba un estado vacío
      anunciando que no había ninguno). Entran hero, problema, matriz de lenguajes, las cuatro
      decisiones de diseño y "empezá en tu lenguaje".
- [x] **El copy llega al HTML servido** — 2026-08-23. Cerraba el bug más caro del sitio. Las
      secciones son Server Components y reciben el texto resuelto por props; se eliminó el i18n de
      cliente (`useTranslations` + `translationService`). Verificado con `curl` sin ejecutar JS, en
      los dos idiomas.
- [x] **La navegación dejaba las claves crudas en el HTML** — 2026-08-23. Header y Footer eran
      cliente, así que un crawler leía `navigation.github` en vez de "GitHub". Diez claves crudas,
      ahora cero.
- [x] **El menú móvil no existía** — 2026-08-23. `Navigation` solo renderizaba el botón si le
      pasaban `onMobileMenuToggle`, y nadie se lo pasaba: en un teléfono no había navegación.
- [x] **Metadata por idioma** — 2026-08-23. `title`, `description`, `canonical`, `hreflang` y Open
      Graph por locale. Antes había una sola, fija y en español.
- [x] **Chasis `/sf-*` y ficha del repo** — 2026-08-23.
- [x] **Un solo gestor de paquetes (pnpm), con `packageManager` pinneado** — 2026-08-23. Había dos
      lockfiles que no empataban y `pnpm install --frozen-lockfile` fallaba.
- [x] **Lint que corre de verdad** — 2026-08-23. Estaba roto por partida doble (`next lint` no existe
      en Next 16; el `FlatCompat` reventaba con eslint-config-next 16). Un solo error real en todo el
      repo: `Date.now()` en render.
- [x] **Una sola fuente de cada config** — 2026-08-23. `next.config.ts` (el `.js` ganaba y el `.ts`
      era decorativo), headers en un solo lugar, `vercel.json` borrado entero: sus headers estaban
      duplicados y su rewrite del favicon nunca se aplicaba.
- [x] **Código muerto borrado** — 2026-08-23. Contacto por duplicado, `ui/Card`, `ui/Tooltip`,
      dependencia `emailjs-com`.
- [x] **`/[locale]` dejó de tragarse todas las rutas** — 2026-08-23. Antes `/admin`, `/fr` y
      `/robots.txt` devolvían 200 con la home. Se borró también `/test`, que estaba publicada.
