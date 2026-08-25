import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.background}></div>

      <section className={styles.content}>
        <span className={styles.code}>404</span>

        <div className={styles.line}></div>

        <p className={styles.eyebrow}>CHEMOA HOTEL · PISCINE · RESTAURANT</p>

        <h1>Cette page n’existe pas</h1>

        <p className={styles.description}>
          La page que vous recherchez semble avoir disparu ou l’adresse
          indiquée est incorrecte.
        </p>

        <div className={styles.actions}>
          <Link href="/" className={styles.primaryButton}>
            Retour à l’accueil
          </Link>

          <Link href="/chambres" className={styles.secondaryButton}>
            Découvrir nos chambres
          </Link>
        </div>
      </section>

      <div className={styles.bottom}>
        <span>CHEMOA</span>
        <span>Une expérience entre élégance & détente</span>
      </div>
    </main>
  );
}