import Boton from "@/components/shared/Boton";
import Titulo from "@/components/shared/Titulo";
import { llamado } from "@/data/contenido";
import styles from "./Llamado.module.css";

export default function Llamado() {
  return (
    <section className={styles.seccion}>
      <div className={styles.caja}>
        <Titulo
          className={styles.titulo}
          antes={llamado.titulo}
          destacado={llamado.destacado}
          despues={llamado.tituloFinal}
        />
        <div className={styles.botones}>
          {llamado.botones.map((b) => (
            <Boton key={b.texto} href={b.href} variante="naranja" icono={b.icono} flecha={b.flecha}>
              {b.texto}
            </Boton>
          ))}
        </div>
      </div>
    </section>
  );
}
