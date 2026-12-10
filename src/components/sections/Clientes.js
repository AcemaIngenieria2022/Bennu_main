"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Titulo from "@/components/shared/Titulo";
import { clientes } from "@/data/contenido";
import styles from "./Clientes.module.css";

// Con pocos clientes se repite la lista para que el carrusel siempre tenga tarjetas a los lados.
const MINIMO = 5;
const repetir = (lista) => {
  if (lista.length === 0) return [];
  const veces = Math.ceil(MINIMO / lista.length);
  return Array.from({ length: veces }, () => lista).flat();
};

export default function Clientes() {
  const tarjetas = repetir(clientes.lista);
  const total = tarjetas.length;
  const [activo, setActivo] = useState(0);

  useEffect(() => {
    if (total < 2) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (quieto.matches) return;
    const id = setInterval(() => setActivo((a) => (a + 1) % total), clientes.segundosPorCliente * 1000);
    return () => clearInterval(id);
  }, [total]);

  return (
    <section className={styles.seccion} aria-labelledby="clientes-titulo">
      <div className={`contenedor ${styles.interior}`}>
        <div id="clientes-titulo">
          <Titulo
            alineacion="izquierda"
            className={styles.titulo}
            antes={clientes.titulo}
            destacado={clientes.destacado}
            despues={clientes.tituloFinal}
          />
        </div>

        <div className={styles.carrusel}>
          {tarjetas.map((c, i) => {
            // Posición cíclica respecto a la tarjeta activa: -1 (izquierda), 0 (centro), 1, 2...
            let pos = (i - activo + total) % total;
            if (pos === total - 1) pos = -1;
            const daLaVuelta = pos === total - 2 && total > 3;
            const contenido = (
              <Image src={c.logo} alt={c.nombre} width={1748} height={925} className={styles.logo} />
            );
            return (
              <div
                key={i}
                className={`${styles.tarjeta} ${daLaVuelta ? styles.sinTransicion : ""}`}
                style={{ "--pos": pos }}
                aria-hidden={pos !== 0}
              >
                {c.href ? (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" tabIndex={pos === 0 ? 0 : -1}>
                    {contenido}
                  </a>
                ) : (
                  contenido
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
