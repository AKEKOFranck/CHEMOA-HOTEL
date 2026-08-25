import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main className={styles.main}>

      {/* =====================================================
          FIRST SECTION — HERO
      ===================================================== */}

      <section className={styles.first}>

        <div className={styles.first_overlay}></div>

        <div className={styles.first_content}>

          <span className={styles.first_eyebrow}>
            BIENVENUE À
          </span>

          <h1>CHEMOA</h1>

          <nav className={styles.first_links}>

            <Link
              href="/room"
              className={styles.first_bt}
            >
              Hôtel
            </Link>

            <Link
              href="/resto"
              className={styles.first_bt}
            >
              Restaurant
            </Link>

            <Link
              href="/detentes"
              className={styles.first_bt}
            >
              Détentes
            </Link>

          </nav>

        </div>

      </section>


      {/* =====================================================
          SECOND SECTION — EXPÉRIENCE CHEMOA
      ===================================================== */}

      <section className={styles.second}>

        <div className={styles.second_container}>

          <span className={styles.second_label}>
            L'EXPÉRIENCE CHEMOA
          </span>

          <h2>
            Bien plus qu’un hôtel,
            <span>une expérience.</span>
          </h2>

          <p>
            CHEMOA vous invite à vivre bien plus qu’un simple séjour.
            Nos établissements réunissent hôtel, restaurant, plages et
            piscines dans un même univers pensé pour votre confort,
            votre plaisir et votre détente.
          </p>

          <p>
            Présent dans plusieurs pays d’Afrique, notamment en
            Côte d’Ivoire, au Cameroun, au Burkina Faso, au Togo,
            au Gabon, au Mali, au Nigeria et au Sénégal, CHEMOA vous
            accompagne dans vos moments de repos, de découverte
            et de partage.
          </p>

          <Link
            href="/room"
            className={styles.second_bt}
          >
            Réservez
            <span>↗</span>
          </Link>

        </div>

      </section>


      {/* =====================================================
          THIRD SECTION — CHAMBRES & SUITES
      ===================================================== */}

      <section className={styles.third}>

        {/* GALERIE */}

        <div className={styles.third_gallery}>

          <div className={styles.third_mainImage}>
            <Image
              src="/fondSecond.jpeg"
              alt="Suite CHEMOA Hotel"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className={styles.third_smallImageOne}>
            <Image
              src="/fondSecond2.jpeg"
              alt="Chambre CHEMOA Hotel"
              fill
              sizes="200px"
            />
          </div>

          <div className={styles.third_smallImageTwo}>
            <Image
              src="/fondSecond3.jpeg"
              alt="Piscine CHEMOA"
              fill
              sizes="200px"
            />
          </div>

        </div>


        {/* DESCRIPTION */}

        <div className={styles.third_content}>

          <span className={styles.third_label}>
            SÉJOURNER CHEZ CHEMOA
          </span>

          <h2>
            Votre séjour,
            <span>votre espace.</span>
          </h2>

          <p className={styles.third_intro}>
            Installez-vous dans un cadre pensé pour votre confort.
            CHEMOA vous propose des chambres élégantes et des suites
            soigneusement aménagées pour rendre chaque séjour
            agréable et mémorable.
          </p>

          <p>
            Que vous soyez en voyage, en famille ou simplement à la
            recherche d’un moment de détente, choisissez l’espace qui
            vous correspond et réservez facilement votre séjour.
          </p>


          <div className={styles.third_features}>

            <div>
              <span>01</span>
              <p>Chambres confortables</p>
            </div>

            <div>
              <span>02</span>
              <p>Suites élégantes</p>
            </div>

            <div>
              <span>03</span>
              <p>Réservation & acompte</p>
            </div>

          </div>


          <Link
            href="/chambres-et-suites"
            className={styles.third_bt}
          >
            Découvrir nos chambres
            <span>↗</span>
          </Link>

        </div>

      </section>


      {/* =====================================================
          FOURTH SECTION — RESTAURANT
      ===================================================== */}

      <section className={styles.fourth}>

        <div className={styles.fourth_overlay}></div>

        <div className={styles.fourth_content}>

          <span className={styles.fourth_label}>
            L'ART DE LA TABLE
          </span>

          <h2>
            Une table à la hauteur
            <span>de vos envies.</span>
          </h2>

          <p>
            Découvrez le restaurant CHEMOA, un espace chaleureux où
            saveurs, élégance et convivialité se rencontrent. Une cuisine
            pensée pour vous faire découvrir de belles assiettes, dans un
            cadre idéal pour partager un repas, un dîner ou simplement
            profiter d’un moment privilégié.
          </p>

          <Link
            href="/resto"
            className={styles.fourth_bt}
          >
            Découvrir le restaurant
            <span>↗</span>
          </Link>

         

        </div>

      </section>


      {/* =====================================================
          FIFTH SECTION — DÉTENTE
      ===================================================== */}

      <section className={styles.fifth}>

        {/* Image principale */}

        <div className={styles.fifth_image}>
          <Image
            src="/fondFourth.jpeg"
            alt="Espace détente CHEMOA - plage et piscine"
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
          />
        </div>


        {/* Overlay */}

        <div className={styles.fifth_overlay}></div>


        {/* Contenu */}

        <div className={styles.fifth_content}>

          <span className={styles.fifth_label}>
            ESPACE DÉTENTE
          </span>

          <h2>
            Prenez le temps
            <span>de respirer.</span>
          </h2>

          <p>
            Chez CHEMOA, la détente fait partie de l’expérience.
            Profitez d’un cadre pensé pour ralentir, vous retrouver
            et simplement savourer chaque instant.
          </p>


          {/* Cartes */}

          <div className={styles.fifth_cards}>

            {/* PLAGE */}

            <div className={styles.fifth_card}>

              <span className={styles.fifth_number}>
                01
              </span>

              <h3>La Plage</h3>

              <p>
                Évadez-vous au bord de l’eau et profitez d’un
                espace idéal pour vous détendre, bronzer ou
                partager un moment entre proches.
              </p>

             

            </div>


            {/* PISCINE */}

            <div className={styles.fifth_card}>

              <span className={styles.fifth_number}>
                02
              </span>

              <h3>La Piscine</h3>

              <p>
                Profitez de nos espaces piscine pour vous
                rafraîchir, vous détendre et prolonger votre
                expérience CHEMOA en toute sérénité.
              </p>

             

            </div>

          </div>


          {/* Bouton principal */}

          <Link
            href="/detentes"
            className={styles.fifth_bt}
          >
            Explorer nos espaces détente
            <span>↗</span>
          </Link>

        </div>

      </section>

    </main>
  );
}