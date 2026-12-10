// Todo el contenido del sitio (textos, menú, imágenes, enlaces).
// Los textos marcados como PENDIENTE son de relleno hasta tener los reales.

const IMG = "/imagenes/figma";

export const LOREM_CORTO =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966.";
export const LOREM_LARGO =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets.";

export const empresa = {
  nombre: "Bennu Desarrollos",
  logo: { src: `${IMG}/logo.png`, ancho: 504, alto: 399 },
  logoBlanco: { src: `${IMG}/logo-blanco.png`, ancho: 542, alto: 428 },
};

export const sitio = {
  titulo: "Bennu Desarrollos | Energía solar",
  descripcion:
    "Desarrollo, construcción y operación de proyectos de energía solar en Colombia.",
};

export const menu = {
  enlaces: [
    { texto: "Servicios", href: "/#servicios" },
    { texto: "Nosotros", href: "/#nosotros" },
    { texto: "Proyectos", href: "/#proyectos" },
  ],
  boton: { texto: "Contactanos", href: "/contacto" },
};

export const banner = {
  imagen: `${IMG}/banner.jpg`,
  titulo: "Impulsando el Futuro con",
  destacado: "Energía Solar",
  subtitulo: "Where Tech Meets Sun",
  botones: [
    { texto: "Nuestros servicios", href: "/#servicios" },
    { texto: "Habla con un Experto", href: "/contacto" },
  ],
  flechaAbajo: { src: `${IMG}/flecha-abajo.svg`, href: "/#servicios" },
};

export const servicios = {
  titulo: "Nuestros",
  destacado: "Servicios",
  subtitulo: "Acompañamos cada fase del ciclo de vida de tu proyecto solar",
  ondas: { izquierda: `${IMG}/onda-izquierda.png`, derecha: `${IMG}/onda-derecha.png` },
  verMas: "Ver más",
  // PENDIENTE: textos reales y, si se quiere, una foto para la parte negra de cada tarjeta (campo "foto").
  tarjetas: [
    { titulo: "Desarrollo", icono: `${IMG}/icono-desarrollo.png`, texto: LOREM_LARGO, foto: null, href: "/contacto" },
    { titulo: "Construcción", icono: `${IMG}/icono-construccion.png`, texto: LOREM_LARGO, foto: null, href: "/contacto" },
    { titulo: "O&M", icono: `${IMG}/icono-om.png`, texto: LOREM_LARGO, foto: null, href: "/contacto" },
  ],
  boton: { texto: "Servicios Especializados", href: "/contacto" },
};

const mapsDe = (lugar) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lugar}, Colombia`)}`;

export const predios = {
  // PENDIENTE: número real de departamentos (en el Figma dice "X").
  titulo: "Buscamos predios en",
  destacado: "X",
  tituloFinal: " departamentos",
  ayuda: "Ver en Google maps",
  mapa: { src: `${IMG}/mapa-colombia.png`, ancho: 585, alto: 761 },
  logo: { src: `${IMG}/logo-mapa.png`, ancho: 227, alto: 180 },
  onda: `${IMG}/onda-mapa.png`,
  // Posición de cada departamento sobre el mapa, en px del Figma (mapa de 585 × 761).
  // "aparece": momento (0 a 1) del ciclo de 8 s en que empieza a encenderse, como en el Figma.
  duracionAnimacion: 8,
  departamentos: [
    { nombre: "Antioquia", aparece: 0.25, href: mapsDe("Antioquia"), img: `${IMG}/depto-antioquia.png`, x: 55, y: 187, ancho: 162, alto: 161 },
    { nombre: "Bolivar", aparece: 0.625, href: mapsDe("Bolívar"), img: `${IMG}/depto-bolivar.png`, x: 128, y: 95, ancho: 90, alto: 165 },
    { nombre: "Cordoba", aparece: 0.375, href: mapsDe("Córdoba"), img: `${IMG}/depto-cordoba.png`, x: 88, y: 158, ancho: 82, alto: 93 },
    { nombre: "Santander", aparece: 0.75, href: mapsDe("Santander"), img: `${IMG}/depto-santander.png`, x: 193, y: 211, ancho: 103, alto: 107 },
    { nombre: "Sucre", aparece: 0.5, href: mapsDe("Sucre"), img: `${IMG}/depto-sucre.png`, x: 123, y: 124, ancho: 59, alto: 79 },
  ],
};

export const porQue = {
  titulo: "Por Qué Elegir",
  destacado: "Bennu",
  subtitulo: "Experencia, compromiso y capacidad técnica.",
  marcaAgua: `${IMG}/marca-agua.png`,
  // PENDIENTE: textos reales.
  tarjetas: [
    { titulo: "Financiación y Ejecución Integradas", icono: `${IMG}/icono-financiacion.png`, texto: LOREM_CORTO },
    { titulo: "Estructuras Flexibles para Clientes", icono: `${IMG}/icono-estructuras.png`, texto: LOREM_CORTO },
    { titulo: "Comunidades Energéticas", icono: `${IMG}/icono-comunidades.png`, texto: LOREM_CORTO },
    { titulo: "Conocimiento Legal y Regulatorio", icono: `${IMG}/icono-legal.png`, texto: LOREM_CORTO },
    { titulo: "Alineación con ESG y Taxonomía", icono: `${IMG}/icono-esg.png`, texto: LOREM_CORTO },
    { titulo: "Alianzas Estratégicas", icono: `${IMG}/icono-alianzas.png`, texto: LOREM_CORTO },
  ],
};

export const clientes = {
  titulo: "Clientes que han",
  destacado: "confiado",
  tituloFinal: " en nosotros",
  segundosPorCliente: 2, // cada cliente queda quieto 1 s y se desliza 1 s, como en el Figma
  lista: [
    { nombre: "Acema Ingeniería", logo: `${IMG}/cliente-acema.png`, href: null },
  ],
};

export const llamado = {
  titulo: "¿Listo para Desarrollar tu",
  destacado: "Proyecto Solar",
  tituloFinal: "?",
  botones: [
    { texto: "Solicitar Cotización", href: "/contacto", icono: `${IMG}/icono-correo.png` },
    { texto: "Hablar con un experto", href: "/contacto", flecha: `${IMG}/flecha-blanca-larga.svg` },
  ],
};

export const piePagina = {
  // PENDIENTE: textos reales de cada columna.
  columnas: [
    { titulo: "Enlaces Rápidos", texto: LOREM_CORTO },
    { titulo: "Nuestros Servicios", texto: LOREM_CORTO },
    { titulo: "Contáctanos", texto: LOREM_CORTO },
  ],
  legales: [
    { texto: "Politica de privacidad", href: "#" },
    { texto: "Terminos y Condiciones", href: "#" },
  ],
};

export const contacto = {
  titulo: "Solicitar cotización / Contacto",
  campos: {
    nombre: { etiqueta: "Nombre o empresa", ayuda: "Tu nombre / Empresa" },
    correo: { etiqueta: "Correo electronico", ayuda: "correo@ejemplo.com" },
    telefono: { etiqueta: "Teléfono", ayuda: "Número de contacto" },
    mensaje: { etiqueta: "Requerimiento", ayuda: "Escribe el producto o requerimiento de tu interés..." },
  },
  boton: "ENVIAR MENSAJE",
  enviando: "ENVIANDO...",
  exito: "¡Gracias! Recibimos tu mensaje y te contactaremos pronto.",
  error: "No se pudo enviar el mensaje. Intenta de nuevo en unos minutos.",
  volver: "Volver al inicio",
};

// Interruptores de funciones.
export const funciones = {
  mostrarLogin: false,
};
