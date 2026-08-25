import { Cormorant_Garamond, Jost } from "next/font/google";
import styles from "./page.module.css";
import menu from "@/lib/data/Menu.json";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
});

const body = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
});

export const metadata = {
  title: "Chemoa — Carte",
  description:
    "La carte du restaurant Chemoa : plats, viandes, fruits de mer, cocktails et formules de groupe.",
};

// Icône trait unique en forme de palmier, écho discret du logo Chemoa.
function PalmMark() {
  return (
    <svg
      className={styles.palm}
      viewBox="0 0 120 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M60 58 L60 22" />
      <path d="M60 24 C 48 18, 40 8, 26 6" />
      <path d="M60 24 C 50 14, 46 4, 40 -2" />
      <path d="M60 22 C 62 10, 70 2, 80 0" />
      <path d="M60 24 C 70 20, 82 16, 94 10" />
      <path d="M60 26 C 66 30, 72 34, 84 34" />
      <path d="M60 26 C 54 32, 48 36, 36 36" />
      <path d="M40 58 L80 58" />
    </svg>
  );
}

function Leader({ name, price }) {
  return (
    <li className={styles.item}>
      <span className={styles.itemName}>{name}</span>
      <span className={styles.dots} aria-hidden="true" />
      <span className={styles.itemPrice}>{price}</span>
    </li>
  );
}

export default function Resto() {
  const {
    restaurant,
    categories,
    cocktailTiers,
    tournees,
    shots,
    beers,
    freshDrinks,
    groupFormulas,
  } = menu;

  return (
    <main className={`${styles.page} ${display.variable} ${body.variable}`}>

      {/* ---------- HERO ---------- */}
      <header className={styles.hero}>
        <h1 className={styles.title}>{restaurant.name}</h1>

        <PalmMark />

        <p className={styles.heroSub}>La carte</p>

        <nav
          className={styles.nav}
          aria-label="Sections de la carte"
        >
          {categories.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className={styles.navLink}
            >
              {c.title}
            </a>
          ))}

          <a href="#cocktails" className={styles.navLink}>
            Cocktails
          </a>

          <a href="#cave" className={styles.navLink}>
            Cave &amp; boissons
          </a>

          <a href="#formules" className={styles.navLink}>
            Formules de groupe
          </a>
        </nav>
      </header>

      {/* ---------- CARTE ---------- */}
      <section className={styles.section}>
        <div className={styles.grid}>
          {categories.map((cat) => (
            <div
              key={cat.id}
              id={cat.id}
              className={styles.card}
            >
              <h2 className={styles.cardTitle}>
                {cat.title}
              </h2>

              <ul className={styles.list}>
                {cat.items.map((it) => (
                  <Leader
                    key={it.name}
                    name={it.name}
                    price={it.price}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- COCKTAILS ---------- */}
      <section
        id="cocktails"
        className={styles.section}
      >
        <h2 className={styles.sectionTitle}>
          Cocktails
        </h2>

        <div className={styles.grid}>
          {cocktailTiers.map((tier) => (
            <div
              key={tier.id}
              className={styles.card}
            >
              <h3 className={styles.cardTitle}>
                {tier.title}
              </h3>

              <p className={styles.priceLabel}>
                {tier.priceLabel}
              </p>

              <ul className={styles.descList}>
                {tier.items.map((it) => (
                  <li
                    key={it.name}
                    className={styles.descItem}
                  >
                    <span className={styles.descName}>
                      {it.name}
                    </span>

                    <span className={styles.descText}>
                      {it.desc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CAVE & BOISSONS ---------- */}
      <section
        id="cave"
        className={styles.section}
      >
        <h2 className={styles.sectionTitle}>
          Cave &amp; boissons
        </h2>

        <div className={styles.grid}>

          {/* TOURNÉES */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>
              Nos tournées
            </h3>

            <ul className={styles.list}>
              {tournees.map((it) => (
                <Leader
                  key={it.name}
                  name={it.name}
                  price={it.price}
                />
              ))}
            </ul>
          </div>

          {/* SHOTS & BIÈRES */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>
              Nos shots
            </h3>

            <ul className={styles.list}>
              {shots.map((it) => (
                <Leader
                  key={it.name}
                  name={it.name}
                  price={it.price}
                />
              ))}
            </ul>

            <h3 className={styles.cardTitleSpaced}>
              Nos bières
            </h3>

            <p className={styles.priceLabel}>
              {beers.priceLabel}
            </p>

            <ul className={styles.chipList}>
              {beers.items.map((b) => (
                <li
                  key={b}
                  className={styles.chip}
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* BOISSONS FRAÎCHES */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>
              Boissons fraîches
            </h3>

            {freshDrinks.map((tier) => (
              <div
                key={tier.priceLabel}
                className={styles.freshTier}
              >
                <p className={styles.priceLabel}>
                  {tier.priceLabel}
                </p>

                <ul className={styles.chipList}>
                  {tier.items.map((b) => (
                    <li
                      key={b}
                      className={styles.chip}
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ---------- FORMULES DE GROUPE ---------- */}
      <section
        id="formules"
        className={styles.section}
      >
        <h2 className={styles.sectionTitle}>
          Formules de groupe
        </h2>

        <div className={styles.formulasGrid}>
          {groupFormulas.map((f) => (
            <div
              key={f.id}
              className={styles.formulaCard}
            >
              <h3 className={styles.formulaTitle}>
                {f.title}
              </h3>

              <p className={styles.formulaPrice}>
                {f.price}
              </p>

              <div className={styles.formulaBody}>
                {Object.entries(f.sections).map(
                  ([label, items]) => (
                    <div
                      key={label}
                      className={styles.formulaSection}
                    >
                      <p className={styles.formulaLabel}>
                        {label}
                      </p>

                      <ul className={styles.formulaList}>
                        {items.map((it) => (
                          <li key={it}>
                            {it}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className={styles.footer}>
        <PalmMark />

        <p>
          {restaurant.name} — {restaurant.tagline}
        </p>
      </footer>

    </main>
  );
}