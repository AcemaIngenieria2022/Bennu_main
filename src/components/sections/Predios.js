"use client";

import { useState } from "react";
import Image from "next/image";
import Titulo from "@/components/shared/Titulo";
import { predios } from "@/data/contenido";
import styles from "./Predios.module.css";

const MAPA_ANCHO = 585;
const MAPA_ALTO = 761;
const pct = (n, total) => `${(n / total) * 100}%`;

// Animación del Figma: cada departamento se enciende (2 s, curva suave) en su momento
// del ciclo de 8 s y el ciclo va y vuelve.
const keyframes = predios.departamentos
  .map((d, i) => {
    const inicio = d.aparece * 100;
    const fin = Math.min(inicio + 25, 100);
    return `@keyframes bn-depto-${i} {
  0%, ${inicio}% { opacity: 0; animation-timing-function: cubic-bezier(0.5, 0, 0.5, 1); }
  ${fin}%, 100% { opacity: 1; }
}`;
  })
  .join("\n");

export default function Predios() {
  const [activo, setActivo] = useState(null);

  return (
    <section id="proyectos" className={styles.seccion}>
      <style>{keyframes}</style>
      <img src={predios.onda} alt="" className={styles.onda} />

      <div className={styles.lienzo}>
        <Titulo
          className={styles.titulo}
          antes={predios.titulo}
          destacado={predios.destacado}
          despues={predios.tituloFinal}
        />

        <div className={styles.lista}>
          <p className={styles.ayuda}>{predios.ayuda}</p>
          <ul className={styles.botones}>
            {predios.departamentos.map((d) => (
              <li key={d.nombre}>
                <a
                  href={d.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.boton}
                  onMouseEnter={() => setActivo(d.nombre)}
                  onMouseLeave={() => setActivo(null)}
                  onFocus={() => setActivo(d.nombre)}
                  onBlur={() => setActivo(null)}
                >
                  {d.nombre}
                  <span className="sr-only"> (abre Google Maps)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.mapa}>
          <Image
            src={predios.mapa.src}
            alt="Mapa de Colombia con los departamentos donde buscamos predios"
            width={predios.mapa.ancho}
            height={predios.mapa.alto}
            className={styles.mapaBase}
          />
          {predios.departamentos.map((d, i) => (
            <img
              key={d.nombre}
              src={d.img}
              alt=""
              className={`${styles.depto} ${activo === d.nombre ? styles.activo : ""}`}
              style={{
                left: pct(d.x, MAPA_ANCHO),
                top: pct(d.y, MAPA_ALTO),
                width: pct(d.ancho, MAPA_ANCHO),
                height: pct(d.alto, MAPA_ALTO),
                animationName: `bn-depto-${i}`,
                animationDuration: `${predios.duracionAnimacion}s`,
              }}
            />
          ))}
        </div>

        <Image
          src={predios.logo.src}
          alt=""
          width={predios.logo.ancho}
          height={predios.logo.alto}
          className={styles.logo}
        />
      </div>
    </section>
  );
}
