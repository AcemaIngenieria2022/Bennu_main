import Titulo from "@/components/shared/Titulo";
import { porQue } from "@/data/contenido";
import styles from "./PorQue.module.css";

export default function PorQue() {
  return (
    <section id="nosotros" className={styles.seccion}>
      <div className={`contenedor ${styles.interior}`}>
        <Titulo antes={porQue.titulo} destacado={porQue.destacado} subtitulo={porQue.subtitulo} />
        <div className={styles.zona}>
          <img src={porQue.marcaAgua} alt="" className={styles.marcaAgua} />
          <div className={styles.tarjetas}>
            {porQue.tarjetas.map((t) => (
              <article key={t.titulo} className={styles.tarjeta}>
                <img src={t.icono} alt="" className={styles.icono} />
                <h3 className={styles.titulo}>{t.titulo}</h3>
                <p className={styles.texto}>{t.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
