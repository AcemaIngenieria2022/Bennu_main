import Image from "next/image";
import Link from "next/link";
import Boton from "@/components/shared/Boton";
import { banner } from "@/data/contenido";
import styles from "./Banner.module.css";

export default function Banner() {
  return (
    <section className={styles.banner} aria-labelledby="banner-titulo">
      <Image
        src={banner.imagen}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        className={styles.fondo}
      />
      <div className={styles.contenido}>
        <h1 id="banner-titulo" className={styles.titulo}>
          {banner.titulo}
          <br />
          <span className={styles.destacado}>{banner.destacado}</span>
        </h1>
        <p className={styles.subtitulo}>{banner.subtitulo}</p>
        <div className={styles.botones}>
          {banner.botones.map((b) => (
            <Boton key={b.texto} href={b.href}>
              {b.texto}
            </Boton>
          ))}
        </div>
      </div>
      <Link href={banner.flechaAbajo.href} className={styles.flecha} aria-label="Bajar a servicios">
        <img src={banner.flechaAbajo.src} alt="" />
      </Link>
    </section>
  );
}
