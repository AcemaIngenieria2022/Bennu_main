import styles from "./Titulo.module.css";

// Título de sección con una parte en rojo, como en el Figma.
// "despues" incluye su propio espacio inicial si lo necesita (ej. " en nosotros" o "?").
export default function Titulo({ antes, destacado, despues = "", subtitulo, alineacion = "centro", className = "" }) {
  return (
    <div className={`${styles.bloque} ${styles[alineacion]} ${className}`}>
      <h2 className={styles.titulo}>
        {antes} <span className="rojo">{destacado}</span>
        {despues}
      </h2>
      {subtitulo && <p className={styles.subtitulo}>{subtitulo}</p>}
    </div>
  );
}
