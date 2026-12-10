import Image from "next/image";
import Link from "next/link";
import Boton from "@/components/shared/Boton";
import Titulo from "@/components/shared/Titulo";
import { empresa, servicios } from "@/data/contenido";
import styles from "./Servicios.module.css";

export default function Servicios() {
  return (
    <section id="servicios" className={styles.seccion}>
      <img src={servicios.ondas.izquierda} alt="" className={`${styles.onda} ${styles.ondaIzq}`} />
      <img src={servicios.ondas.derecha} alt="" className={`${styles.onda} ${styles.ondaDer}`} />

      <div className={`contenedor ${styles.interior}`}>
        <Titulo antes={servicios.titulo} destacado={servicios.destacado} subtitulo={servicios.subtitulo} />

        <div className={styles.tarjetas}>
          {servicios.tarjetas.map((t) => (
            <article key={t.titulo} className={styles.tarjeta}>
              <div className={styles.superior}>
                {t.foto && <Image src={t.foto} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" className={styles.foto} />}
                <h3 className={styles.titulo}>
                  <img src={t.icono} alt="" className={styles.icono} />
                  {t.titulo}
                </h3>
              </div>
              <div className={styles.inferior}>
                <p className={styles.texto}>{t.texto}</p>
                <Link href={t.href} className={styles.verMas}>
                  <Image src={empresa.logo.src} alt="" width={empresa.logo.ancho} height={empresa.logo.alto} className={styles.logo} />
                  <span>{servicios.verMas}</span>
                  <img src="/imagenes/figma/flecha-ver-mas.svg" alt="" className={styles.flecha} />
                  <span className="sr-only"> sobre {t.titulo}</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <Boton href={servicios.boton.href} flecha="/imagenes/figma/flecha-blanca.svg" className={styles.boton}>
          {servicios.boton.texto}
        </Boton>
      </div>
    </section>
  );
}
