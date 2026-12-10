import nodemailer from "nodemailer";

// Transporte de correo. Sin EMAIL_HOST/USER/PASS entra en modo de prueba:
// no envía nada e imprime el correo en la consola.
export function crearTransporte() {
  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS } = process.env;

  if (!EMAIL_HOST || !EMAIL_USER || !EMAIL_PASS) {
    return { transporte: nodemailer.createTransport({ jsonTransport: true }), prueba: true };
  }

  const puerto = Number(EMAIL_PORT) || 465;
  return {
    transporte: nodemailer.createTransport({
      host: EMAIL_HOST,
      port: puerto,
      secure: puerto === 465,
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    }),
    prueba: false,
  };
}
