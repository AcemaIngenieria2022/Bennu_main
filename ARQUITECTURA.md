# Arquitectura de sitios web (basada en Ray Volt / Acema)

Guía para construir un sitio web nuevo con la misma estructura del sitio Ray Volt
(repositorio `AcemaIngenieria2022/rayvolt_main`, rama `claude/project-thread-vx03tz`).
Súbela al proyecto nuevo o ponla en la raíz del repositorio nuevo y enlázala desde `CLAUDE.md`.

## 1. Forma de trabajo (acordada con Esteban)

- Responder siempre en español. Esteban usa Windows (cmd): dar comandos para cmd.
- Plan por pasos: 1) frontend completo desde el Figma, 2) backend del formulario de contacto,
  3) contenido real y aprobación, 4) despliegue en Hostinger.
- Todo se valida primero en localhost (`npm run dev` → http://localhost:3000).
- `main` conserva la página "en construcción" hasta que todo esté aprobado. El trabajo va en una rama aparte.
  No se hace merge a `main` ni se despliega sin aprobación explícita.
- Los cambios de código se hacen y se suben desde un solo lugar (la sesión en la nube). En el PC se sincroniza con
  `git checkout -- .` y `git pull` (y `npm install` si cambiaron dependencias).
- Credenciales (SMTP, etc.) solo en `.env.local` en el PC o en el panel de Hostinger. Nunca en el chat ni en git.
- No ejecutar `npm audit fix --force`.
- Un sitio de referencia (por ejemplo Acema) se consulta en modo solo lectura y no se modifica. No reutilizar recursos de producción de otro sitio.

## 2. Tecnología

- Next.js 16 (App Router, carpeta `src/app`), React 19, JavaScript (sin TypeScript).
- CSS Modules (`Componente.module.css` junto a cada componente) y `globals.css` para variables.
- Fuente con `next/font/google` (en Ray Volt: Poppins 200–800), expuesta como `--font-poppins`.
- `nodemailer` para el formulario de contacto.
- Alias `@/*` → `src/*` (jsconfig.json).
- `next.config.mjs`: `images: { unoptimized: true }`. **Sin** `output: 'export'`, porque la ruta `/api/contact`
  necesita un servidor Node.js (en Hostinger: plan con Node.js). Si el hosting es solo estático, el formulario
  necesita otra vía (por ejemplo PHP).

## 3. Estructura de carpetas

```
src/
  app/
    layout.js            ← fuente, idioma "es", metadata (título y descripción)
    page.js              ← Navbar + <main> con las secciones en orden + Footer
    globals.css          ← colores del Figma, escala --e, utilidades (.contenedor, .sr-only)
    api/contact/route.js ← POST del formulario: valida, campo trampa, envía correo
    login/page.js        ← página opcional, protegida por un interruptor
  components/
    layout/              ← Navbar, Footer (presentes en todas las páginas)
    sections/            ← una sección por cada bloque del Figma (Banner, Servicios, Contacto…)
    shared/              ← piezas reutilizables (botones, títulos con estilo)
  data/
    contenido.js         ← TODO el contenido: textos, menú, imágenes, datos de la empresa, interruptores
  lib/
    mailer.js            ← transporte de nodemailer con variables EMAIL_*
    validarContacto.js   ← validación compartida por el formulario (cliente) y la API (servidor)
public/
  imagenes/figma/        ← imágenes exportadas del Figma
.env.example             ← variables necesarias, sin valores secretos
```

## 4. Reglas de código

### Contenido
- Ningún texto, enlace o imagen va escrito dentro de los componentes: todo sale de `src/data/contenido.js`.
- Mientras no haya textos reales se usa "Lorem ipsum" (constantes `LOREM_CORTO/MEDIO/LARGO`) y se marca como pendiente.
- Interruptores de funciones al final de `contenido.js`:
  ```js
  export const funciones = {
    mostrarLogin: false,
  };
  ```
  El botón del menú se muestra solo si está en `true`, y la página llama a `notFound()` si está en `false`.

### Colores
- Variables en `:root` de `globals.css` con prefijo del proyecto (en Ray Volt `--rv-…`), tomadas del Figma.

### Medidas y escala (para que no se vea "con zoom")
- El Figma se dibuja a 1728 px de ancho. Cada medida de escritorio se escribe como `calc(Npx * var(--e))`,
  donde N es la medida en el Figma.
- `--e`: 0.62 por defecto, 0.7 desde 1440 px, 0.8 desde 1800 px y 1 en celular (≤ 900 px).
- Contenedores: `max-width: min(Npx, calc(N / 1728 * var(--ancho-ref)))`, con `--ancho-ref: 100vw`
  (1728px en celular).
- `main { container-type: inline-size }` para que el banner pueda usar `cqi`:
  `height: max(calc(520px * var(--e)), calc(100cqi * 716 / 1728))`.
- En celular, los títulos grandes llevan `clamp()` propio y el menú pasa a hamburguesa (≤ 900 px).
- Probar siempre a 1536 px (portátil), a 1920 px (monitor) y en celular.

### Navegación
- Usar `next/link` (ESLint marca `<a>` a páginas internas). Las anclas del menú van como `/#seccion`,
  para que funcionen también desde otras páginas.
- `scroll-padding-top` igual a la altura de la barra fija.

### Animaciones
- Copiar el movimiento del Figma (`get_motion_context`): duración, curva y distancia.
- Respetar "reducir movimiento" (`prefers-reduced-motion`): `animation-iteration-count: 1 !important`, y dejar quietos
  los elementos que se mueven en bucle. Una duración de 0.01ms en bucle infinito se ve como temblor.

### Imágenes del Figma
- Si las URLs de assets de Figma dan 403, exportar con `get_screenshot` (base64).
- Revisar los bordes: filas transparentes o claras generan una "línea" sobre o bajo el banner.
  Recortar la imagen, dejarla sin transparencia y sobredibujar 1 px (`top: -1px; height: calc(100% + 2px)`).
- `object-fit: cover` y elegir `object-position` para no cortar lo importante (logos, textos).

## 5. Formulario de contacto

- Componente cliente → `fetch('/api/contact')` con estados enviando / éxito / error.
- Campo trampa oculto (`sitio`): si viene lleno, se responde ok sin enviar.
- `validarContacto` se usa igual en cliente y servidor. Escapar el HTML antes de armar el correo.
- Variables (`.env.example`):
  ```
  EMAIL_HOST=smtp.hostinger.com
  EMAIL_PORT=465
  EMAIL_USER=
  EMAIL_PASS=
  EMAIL_FROM=
  EMAIL_TO=
  ```
- Sin `EMAIL_HOST/USER/PASS`, el mailer entra en modo de prueba (`jsonTransport`) e imprime el correo en la consola.
- `.gitignore` incluye `.env`, `.env*.local`, `.next/` y `out/` (en Ray Volt `out/` quedó versionada por error).

## 6. Arranque de un proyecto nuevo

1. Crear el repositorio en GitHub y conectarlo al proyecto de Claude (y el de referencia, solo lectura).
2. `npx create-next-app@latest` con App Router, `src/`, JavaScript y ESLint, sin Tailwind.
3. Crear la estructura de la sección 3, `globals.css` con los colores del Figma y la escala `--e`.
4. Construir sección por sección desde el Figma y mostrar cada avance en localhost.
5. Agregar el formulario (sección 5), luego el contenido real y, con aprobación, el merge a `main` y el despliegue.

## 7. Lecciones del sitio SIWA (dic-2026)

- **Rama de trabajo con nombre claro**: crear `desarrollo` desde el inicio y abrir el PR de `desarrollo` a `main`. No dejar ramas tipo `claude/project-thread-xxx`.
- **Repositorio en el PC**: clonarlo en `C:\Users\User\Documents\<repo>` (junto a los demás) con `git clone`, luego `git checkout desarrollo`, `npm install`, `npm run dev`.
- **Límite de Figma**: con plan Starter (asiento View) el conector de Figma solo da 20 llamadas al mes. Si se agota:
  1. Exportar desde Figma cada frame como PNG a 2x y subirlo al hilo (sirve para medidas, colores y textos).
  2. Exportar aparte, también a 2x, las imágenes sueltas (fotos, productos, degradados, logos).
  El navegador integrado no sirve si Figma pide iniciar sesión.
- **Menú fijo en celular**: en `globals.css` usar `overflow-x: clip` (no `hidden`) en `html, body`; con `hidden` el menú `sticky` deja de pegarse.
- **Imágenes visibles al cargar** (banner, primer carrusel): `loading="eager"` en `next/image` para evitar el aviso de LCP.
- **Carruseles**: posición cíclica de cada elemento respecto al activo y sin transición para el que da la vuelta; con pocas fotos, repetir la lista.
- **Diseño solo de escritorio**: si el Figma no trae versión de celular, armarla con los mismos componentes (columnas apiladas, `clamp()` en títulos, hamburguesa ≤ 900 px) y avisar que es propuesta.

## 8. Lecciones del sitio ARTIO (dic-2026)

- **Sin formulario, sitio estático**: si el Figma solo trae botones de WhatsApp, correo y llamada (enlaces `wa.me`, `mailto:`, `tel:`), se deja `output: 'export'` en `next.config.mjs` y sirve cualquier plan de Hostinger, sin Node.js.
- **Pedir el PNG del frame completo desde el inicio**, aunque el conector de Figma funcione: con un PNG a 2x se sacan colores, medidas e imágenes recortando, y no se gastan llamadas.
- **Capas con opacidad**: al exportar una capa decorativa (por ejemplo el tronco), Figma la exporta con su transparencia real; se usa tal cual sobre el fondo y se ve igual que en el diseño.
- **Imágenes recortadas del PNG** traen encima lo que esté superpuesto (flechas, textos). Para fondos o decoraciones con texto encima, pedir la capa exportada sola.
- **Carpeta `out/` versionada en `main`**: no subir cambios de `out/` desde la rama de trabajo hasta el despliegue.

## 9. Lecciones del sitio BENNU (dic-2026)

- **Repositorio claro en GitHub**: desde el inicio, un `README.md` en español con: estado de cada rama, tabla del plan de 4 pasos (✅/⏳), qué tiene el sitio sección por sección, cómo verlo en el PC (comandos de cmd) y en el celular, cómo editar `contenido.js`, cómo llenar `.env.local` y tabla de comandos. Se sube a `main` con un PR aparte (`docs/readme`) que solo agrega ese archivo, así la portada lo muestra sin publicar el sitio. Luego borrar esa rama.
- **Descripción y topics del repositorio**: Claude no puede cambiarlos (la configuración del repositorio está bloqueada para él). Se ponen a mano en el engranaje ⚙ de "About".
- **No mandar el proyecto en zip**: un zip no trae git y `git pull` falla. Siempre `git clone` + `git checkout desarrollo`.
- **Ver en el celular con `npm run dev`**: Next.js 16 bloquea los scripts cuando se abre por la IP del PC y el menú hamburguesa no abre. En `next.config.mjs`: `allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"]`.
- **Assets del Figma**: si `curl` a `www.figma.com` da 403 en la nube, permitir ese dominio en la red del entorno (Claude lo pide con una tarjeta de aprobación). Las URLs de `get_design_context` sirven 7 días.
- **Revisar el prototipo**: `get_interaction_context` muestra los estados hover/clic (variantes "Boton 2", "Antioquia 2") y los enlaces. Una variante oculta se lee con `get_design_context` sobre su nodo (la captura sale de 1 × 1).
- **Animaciones del Figma en CSS**: para varias capas con el mismo ciclo (8 s, ida y vuelta), generar un `@keyframes` por capa desde los datos de `contenido.js`. Carrusel: posición cíclica con JS, 1 s quieto y 1 s deslizando, sin transición para la tarjeta que da la vuelta.
- **Comparar con el Figma**: captura a 1728 px forzando `--e: 1` y ponerla al lado del PNG del frame; la altura total debe coincidir.
