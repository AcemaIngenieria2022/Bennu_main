# Bennu Desarrollos · Sitio web

Sitio web de **Bennu Desarrollos**, empresa de proyectos de energía solar en Colombia.
Está hecho con **Next.js** a partir del diseño en Figma.

> **Estado actual (diciembre 2026)**
> - `main`: página "en construcción". Es la que está publicada.
> - `desarrollo`: el sitio completo, en revisión. Se pasa a `main` cuando se apruebe.

---

## Plan de trabajo

| Paso | Qué es | Estado |
|------|--------|--------|
| 1 | Construir las páginas desde el Figma | ✅ Hecho, en revisión |
| 2 | Formulario de contacto que envía correo | ✅ Hecho, falta configurar el correo de Hostinger |
| 3 | Cambiar los textos de relleno por el contenido real | ⏳ Pendiente |
| 4 | Publicar en Hostinger (plan con Node.js) | ⏳ Pendiente |

---

## Qué tiene el sitio

**Página de inicio (`/`)**, en este orden:

1. **Barra de menú** con Servicios, Nosotros, Proyectos y Contáctanos. En el celular se abre con el botón ☰.
2. **Banner**: "Impulsando el Futuro con Energía Solar".
3. **Nuestros Servicios**: tarjetas de Desarrollo, Construcción y O&M.
4. **Predios**: mapa de Colombia con los departamentos donde se buscan predios. Cada botón abre Google Maps.
5. **Por Qué Elegir Bennu**: seis tarjetas con las ventajas.
6. **Clientes**: carrusel con los logos de los clientes.
7. **Llamado a la acción**: botones para pedir cotización o hablar con un experto.
8. **Pie de página**.

**Página de contacto (`/contacto`)**: formulario "Solicitar cotización / Contacto". Envía un correo a la empresa.

---

## Cómo verlo en tu computador

Se necesita [Node.js](https://nodejs.org) (versión 20 o más nueva) y [Git](https://git-scm.com).

La primera vez (en `cmd`):

```
cd C:\Users\User\Documents
git clone https://github.com/AcemaIngenieria2022/Bennu_main.git
cd Bennu_main
git checkout desarrollo
npm install
npm run dev
```

Después abre **http://localhost:3000** en el navegador.

Las veces siguientes, para traer los últimos cambios:

```
cd C:\Users\User\Documents\Bennu_main
git pull
npm install
npm run dev
```

**Para verlo en el celular:** conecta el celular al mismo wifi y abre la dirección *Network* que aparece al correr `npm run dev`. Por ejemplo, `http://192.168.1.20:3000`.

---

## Cómo cambiar textos, imágenes o enlaces

**Todo el contenido está en un solo archivo:** [`src/data/contenido.js`](src/data/contenido.js).
No hace falta tocar los componentes para cambiar un texto.

- Los textos marcados con `PENDIENTE` son de relleno ("Lorem ipsum") y hay que reemplazarlos.
- Las imágenes van en `public/imagenes/figma/`. En `contenido.js` se escriben como `/imagenes/figma/nombre.png`.
- Para agregar un cliente, se agrega una línea en `clientes.lista` con su nombre y su logo.

---

## Configurar el correo del formulario

1. Copia el archivo `.env.example` y llámalo `.env.local`.
2. Llena los datos del correo de Hostinger:

   | Variable | Qué va |
   |----------|--------|
   | `EMAIL_HOST` | Servidor de correo (`smtp.hostinger.com`) |
   | `EMAIL_PORT` | Puerto (`465`) |
   | `EMAIL_USER` | Correo que envía, por ejemplo `contacto@...` |
   | `EMAIL_PASS` | Contraseña de ese correo |
   | `EMAIL_FROM` | Remitente que se muestra (puede ser el mismo correo) |
   | `EMAIL_TO` | Correo donde deben llegar los mensajes |

3. Reinicia `npm run dev` y envía un mensaje de prueba desde `/contacto`.

> ⚠️ `.env.local` **nunca** se sube a GitHub, porque tiene contraseñas. Ya está excluido en `.gitignore`.
> Si los datos están vacíos, el formulario funciona en **modo de prueba**: no envía nada y muestra el correo en la consola.

---

## Cómo está organizado el código

```
src/
  app/
    page.js              → página de inicio (une todas las secciones)
    contacto/page.js     → página del formulario
    api/contact/route.js → recibe el formulario y envía el correo
    layout.js            → fuente, idioma y título del sitio
    globals.css          → colores y escala general
  components/
    layout/              → Navbar (menú) y Footer (pie de página)
    sections/            → una sección por cada bloque del Figma
    shared/              → piezas reutilizables (botones, títulos)
  data/
    contenido.js         → TODO el contenido del sitio
  lib/
    mailer.js            → configuración del envío de correo
    validarContacto.js   → revisa que el formulario esté bien llenado
public/
  imagenes/figma/        → imágenes exportadas del Figma
```

Más detalles técnicos (medidas, escala, reglas de trabajo) en [`ARQUITECTURA.md`](ARQUITECTURA.md).

---

## Tecnología

- [Next.js 16](https://nextjs.org) y React 19, en JavaScript
- CSS Modules, un archivo `.module.css` junto a cada componente
- Fuente Google Sans Flex y Raleway en el formulario
- [Nodemailer](https://nodemailer.com) para el envío de correos

## Comandos

| Comando | Para qué sirve |
|---------|----------------|
| `npm run dev` | Ver el sitio en modo de prueba (http://localhost:3000) |
| `npm run build` | Preparar la versión final para publicar |
| `npm start` | Correr la versión final ya preparada |
| `npm run lint` | Revisar errores en el código |
