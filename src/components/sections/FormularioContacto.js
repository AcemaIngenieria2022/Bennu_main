"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { contacto, empresa } from "@/data/contenido";
import { LIMITES, validarContacto } from "@/lib/validarContacto";
import styles from "./FormularioContacto.module.css";

const VACIO = { nombre: "", correo: "", telefono: "", mensaje: "", sitio: "" };
const CAMPOS = [
  { id: "nombre", tipo: "text", autocompletar: "organization" },
  { id: "correo", tipo: "email", autocompletar: "email" },
  { id: "telefono", tipo: "tel", autocompletar: "tel" },
  { id: "mensaje", tipo: "textarea" },
];

export default function FormularioContacto() {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState("listo"); // listo | enviando | exito | error

  const cambiar = (e) => {
    const { name, value } = e.target;
    setDatos((d) => ({ ...d, [name]: value }));
    if (errores[name]) setErrores((er) => ({ ...er, [name]: undefined }));
  };

  const enviar = async (e) => {
    e.preventDefault();
    const encontrados = validarContacto(datos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    setEstado("enviando");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setEstado("exito");
        setDatos(VACIO);
      } else {
        if (json.errores) setErrores(json.errores);
        setEstado("error");
      }
    } catch {
      setEstado("error");
    }
  };

  return (
    <section className={styles.seccion}>
      <div className={styles.tarjeta}>
        <Image
          src={empresa.logo.src}
          alt={empresa.nombre}
          width={empresa.logo.ancho}
          height={empresa.logo.alto}
          className={styles.logo}
          loading="eager"
        />

        <div className={styles.panel}>
          <h1 className={styles.titulo}>{contacto.titulo}</h1>

          {estado === "exito" ? (
            <div className={styles.aviso} role="status">
              <p>{contacto.exito}</p>
              <Link href="/" className={styles.boton}>
                {contacto.volver}
              </Link>
            </div>
          ) : (
            <form className={styles.formulario} onSubmit={enviar} noValidate>
              {CAMPOS.map((c) => {
                const campo = contacto.campos[c.id];
                const comunes = {
                  id: c.id,
                  name: c.id,
                  value: datos[c.id],
                  onChange: cambiar,
                  placeholder: campo.ayuda,
                  maxLength: LIMITES[c.id],
                  className: `${styles.campo} ${errores[c.id] ? styles.conError : ""}`,
                  "aria-invalid": Boolean(errores[c.id]),
                  "aria-describedby": errores[c.id] ? `${c.id}-error` : undefined,
                };
                return (
                  <div key={c.id} className={styles.grupo}>
                    <label htmlFor={c.id} className={styles.etiqueta}>
                      {campo.etiqueta}
                    </label>
                    {c.tipo === "textarea" ? (
                      <textarea {...comunes} rows={4} />
                    ) : (
                      <input {...comunes} type={c.tipo} autoComplete={c.autocompletar} />
                    )}
                    {errores[c.id] && (
                      <p id={`${c.id}-error`} className={styles.error}>
                        {errores[c.id]}
                      </p>
                    )}
                  </div>
                );
              })}

              {/* Campo trampa para robots: oculto para las personas */}
              <div className={styles.trampa} aria-hidden="true">
                <label htmlFor="sitio">No llenar</label>
                <input id="sitio" name="sitio" type="text" tabIndex={-1} autoComplete="off" value={datos.sitio} onChange={cambiar} />
              </div>

              {estado === "error" && (
                <p className={styles.errorGeneral} role="alert">
                  {contacto.error}
                </p>
              )}

              <button type="submit" className={styles.boton} disabled={estado === "enviando"}>
                {estado === "enviando" ? contacto.enviando : contacto.boton}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
