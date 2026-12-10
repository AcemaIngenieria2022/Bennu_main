import { NextResponse } from "next/server";
import { crearTransporte } from "@/lib/mailer";
import { limpiar, validarContacto } from "@/lib/validarContacto";

const escapar = (t) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export async function POST(request) {
  let cuerpo;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Solicitud inválida." }, { status: 400 });
  }

  // Campo trampa: si un robot lo llena, se responde ok sin enviar.
  if (cuerpo?.sitio) return NextResponse.json({ ok: true });

  const errores = validarContacto(cuerpo);
  if (Object.keys(errores).length > 0) {
    return NextResponse.json({ ok: false, errores }, { status: 400 });
  }

  const d = limpiar(cuerpo);
  const filas = [
    ["Nombre o empresa", d.nombre],
    ["Correo", d.correo],
    ["Teléfono", d.telefono || "—"],
    ["Requerimiento", d.mensaje],
  ];

  const html = `<h2>Nuevo mensaje desde el sitio web</h2><table cellpadding="6">${filas
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapar(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;
  const texto = filas.map(([k, v]) => `${k}: ${v}`).join("\n");

  try {
    const { transporte, prueba } = crearTransporte();
    const info = await transporte.sendMail({
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER || "sitio@bennu.local",
      to: process.env.EMAIL_TO || process.env.EMAIL_USER || "sitio@bennu.local",
      replyTo: d.correo,
      subject: `Cotización / contacto: ${d.nombre}`,
      text: texto,
      html,
    });
    if (prueba) console.log("[contacto] Modo de prueba, correo no enviado:\n", info.message.toString());
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contacto] Error al enviar:", error);
    return NextResponse.json({ ok: false, error: "No se pudo enviar." }, { status: 500 });
  }
}
