"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { empresa, menu, funciones } from "@/data/contenido";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <header className={styles.barra}>
      <div className={`contenedor ${styles.interior}`}>
        <Link href="/" className={styles.logo} onClick={cerrar} aria-label={empresa.nombre}>
          <Image
            src={empresa.logo.src}
            alt={empresa.nombre}
            width={empresa.logo.ancho}
            height={empresa.logo.alto}
            loading="eager"
          />
        </Link>

        <button
          type="button"
          className={styles.hamburguesa}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          aria-controls="menu-principal"
          onClick={() => setAbierto((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="menu-principal" className={`${styles.menu} ${abierto ? styles.abierto : ""}`}>
          {menu.enlaces.map((enlace) => (
            <Link key={enlace.href} href={enlace.href} className={styles.enlace} onClick={cerrar}>
              {enlace.texto}
            </Link>
          ))}
          {funciones.mostrarLogin && (
            <Link href="/login" className={styles.enlace} onClick={cerrar}>
              Ingresar
            </Link>
          )}
          <Link href={menu.boton.href} className={styles.boton} onClick={cerrar}>
            {menu.boton.texto}
          </Link>
        </nav>
      </div>
    </header>
  );
}
