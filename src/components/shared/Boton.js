import Link from "next/link";
import styles from "./Boton.module.css";

// Botón del Figma. variante: "rojo" (370 × 76) o "naranja" (380 × 89).
export default function Boton({ href, children, variante = "rojo", icono, flecha, className = "" }) {
  return (
    <Link href={href} className={`${styles.boton} ${styles[variante]} ${className}`}>
      {icono && <img src={icono} alt="" className={styles.icono} />}
      <span>{children}</span>
      {flecha && <img src={flecha} alt="" className={styles.flecha} />}
    </Link>
  );
}
