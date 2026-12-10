// Validación compartida por el formulario (cliente) y la API (servidor).
export const LIMITES = { nombre: 120, correo: 160, telefono: 40, mensaje: 3000 };

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TELEFONO = /^[+()\d\s.-]{7,}$/;

export function limpiar(datos = {}) {
  const texto = (v) => (typeof v === "string" ? v.trim() : "");
  return {
    nombre: texto(datos.nombre),
    correo: texto(datos.correo),
    telefono: texto(datos.telefono),
    mensaje: texto(datos.mensaje),
  };
}

// Devuelve un objeto { campo: "mensaje de error" }. Vacío si todo está bien.
export function validarContacto(datos) {
  const d = limpiar(datos);
  const errores = {};

  if (!d.nombre) errores.nombre = "Escribe tu nombre o el de tu empresa.";
  if (!d.correo) errores.correo = "Escribe tu correo electrónico.";
  else if (!CORREO.test(d.correo)) errores.correo = "Revisa el correo electrónico.";
  if (d.telefono && !TELEFONO.test(d.telefono)) errores.telefono = "Revisa el número de teléfono.";
  if (!d.mensaje) errores.mensaje = "Cuéntanos qué necesitas.";

  for (const [campo, max] of Object.entries(LIMITES)) {
    if (d[campo].length > max && !errores[campo]) errores[campo] = `Máximo ${max} caracteres.`;
  }

  return errores;
}
