import Image from "next/image";
import Link from "next/link";
import { empresa, piePagina } from "@/data/contenido";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.pie}>
      <div className={`contenedor ${styles.interior}`}>
        <Image
          className={styles.logo}
          src={empresa.logoBlanco.src}
          alt={empresa.nombre}
          width={empresa.logoBlanco.ancho}
          height={empresa.logoBlanco.alto}
        />
        <div className={styles.columnas}>
          {piePagina.columnas.map((col) => (
            <div key={col.titulo} className={styles.columna}>
              <h3 className={styles.titulo}>{col.titulo}</h3>
              <p className={styles.texto}>{col.texto}</p>
            </div>
          ))}
        </div>
        <div className={styles.legales}>
          {piePagina.legales.map((l) => (
            <Link key={l.texto} href={l.href}>
              {l.texto}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
