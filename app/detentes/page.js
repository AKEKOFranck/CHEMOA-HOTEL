import Image from "next/image";
import Link from "next/link";

import {
  FiArrowUpRight,
  FiCheck,
  FiClock,
  FiShield,
  FiInfo,
} from "react-icons/fi";

import styles from "./page.module.css";

export const metadata = {
  title: "Détentes | Piscine & Loisirs | CHEMOA",
  description:
    "Découvrez l'espace détente CHEMOA, sa piscine, ses tarifs et les règles à respecter pour profiter d'un moment agréable en toute sécurité.",
};

const tarifsPiscine = [
  {
    category: "Adultes",
    age: "16 ans et plus",
    semaine: "5 000 FCFA",
    weekend: "8 000 FCFA",
  },
  {
    category: "Enfants",
    age: "De 6 à 15 ans",
    semaine: "3 000 FCFA",
    weekend: "3 000 FCFA",
  },
  {
    category: "Bébés",
    age: "Moins de 6 ans",
    semaine: "Gratuit",
    weekend: "Gratuit",
  },
];

const reglesPiscine = [
  "Se rincer avant d'entrer dans la piscine.",
  "Ne pas boire ni manger à proximité ou à l'intérieur de la piscine.",
  "Ne pas se soulager dans la piscine.",
  "Le maillot de bain est obligatoire.",
  "Respecter les consignes du maître-nageur.",
  "L'hôtel ne prend pas en charge les téléphones ou objets tombés dans l'eau.",
  "Ne pas courir autour de la piscine afin d'éviter les risques de chute.",
  "Les comportements sexuels sont strictement interdits dans la piscine.",
];

export default function Detentes() {
  return (
    <main className={styles.main}>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className={styles.hero}>

        <Image
          src="/fondDetente.jpeg"
          alt="Espace détente CHEMOA"
          fill
          priority
          className={styles.heroImage}
          sizes="100vw"
        />

        <div className={styles.heroOverlay}></div>

        <div className={styles.heroContent}>

          <span className={styles.eyebrow}>
            L'ESPACE DÉTENTE
          </span>

          <h1>
            Détente &
            <span>évasion.</span>
          </h1>

          <p>
            Profitez d'un espace pensé pour vous offrir
            des moments de fraîcheur, de repos et de plaisir.
          </p>

          <a
            href="#piscine"
            className={styles.heroButton}
          >
            Découvrir
            <FiArrowUpRight />
          </a>

        </div>

        <div className={styles.heroBottom}>
          <span>CHEMOA</span>
          <span>HÔTEL · RESTAURANT · DÉTENTE</span>
        </div>

      </section>


      {/* =====================================================
          INTRODUCTION
      ===================================================== */}

      <section className={styles.intro}>

        <div className={styles.introInner}>

          <span className={styles.label}>
            PRENDRE LE TEMPS
          </span>

          <h2>
            Un moment pour
            <span>vous.</span>
          </h2>

          <p>
            Chez CHEMOA, la détente fait partie intégrante
            de l'expérience. Que vous séjourniez dans l'une
            de nos chambres ou que vous profitiez simplement
            de notre espace détente, notre piscine vous invite
            à ralentir et à profiter pleinement de votre journée.
          </p>

          <p>
            Notre espace est accessible à nos clients de
            l'hôtel ainsi qu'aux visiteurs souhaitant profiter
            de la piscine selon les conditions d'accès.
          </p>

        </div>

      </section>


      {/* =====================================================
          PISCINE
      ===================================================== */}

      <section
        id="piscine"
        className={styles.pool}
      >

        {/* Images */}

        <div className={styles.poolGallery}>

          <div className={styles.poolMainImage}>

            <Image
              src="/fondThird.jpeg"
              alt="Piscine CHEMOA"
              fill
              sizes="(max-width: 900px) 90vw, 50vw"
            />

          </div>

          <div className={styles.poolSmallImage}>

            <Image
              src="/fondDetentes2.jpeg"
              alt="Espace piscine CHEMOA"
              fill
              sizes="300px"
            />

          </div>

          <div className={styles.imageNumber}>
            01
          </div>

        </div>


        {/* Texte */}

        <div className={styles.poolContent}>

          <span className={styles.label}>
            LA PISCINE
          </span>

          <h2>
            Fraîcheur,
            <span>plaisir & détente.</span>
          </h2>

          <p className={styles.highlight}>
            Notre piscine est accessible à tous les clients
            de l'hôtel, qu'ils séjournent dans une chambre
            ou qu'ils profitent de notre espace détente.
          </p>

          <p>
            Pour les clients séjournant à l'hôtel, l'accès
            à la piscine est inclus dans l'offre. Aucun
            supplément n'est nécessaire pour profiter
            de cet espace.
          </p>

          <div className={styles.infoBox}>

            <FiCheck />

            <div>
              <strong>
                Clients de l'hôtel
              </strong>

              <span>
                Accès piscine inclus dans votre séjour.
              </span>
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          TARIFS
      ===================================================== */}

      <section className={styles.pricing}>

        <div className={styles.sectionHeader}>

          <span className={styles.label}>
            ESPACE DÉTENTE
          </span>

          <h2>
            Tarifs de la
            <span>piscine.</span>
          </h2>

          <p>
            Pour les visiteurs de l'espace détente,
            l'accès à la piscine est disponible selon
            les tarifs suivants.
          </p>

        </div>


        <div className={styles.priceGrid}>

          {tarifsPiscine.map((tarif, index) => (

            <div
              className={styles.priceCard}
              key={tarif.category}
            >

              <span className={styles.cardNumber}>
                0{index + 1}
              </span>

              <h3>
                {tarif.category}
              </h3>

              <p className={styles.age}>
                {tarif.age}
              </p>

              <div className={styles.priceRow}>

                <div>
                  <span>
                    SEMAINE
                  </span>

                  <strong>
                    {tarif.semaine}
                  </strong>
                </div>

                <div>
                  <span>
                    WEEK-END
                  </span>

                  <strong>
                    {tarif.weekend}
                  </strong>
                </div>

              </div>

            </div>

          ))}

        </div>


        <div className={styles.priceNote}>

          <FiInfo />

          <p>
            Les tarifs indiqués concernent l'accès à la
            piscine sans consommation.
          </p>

        </div>

      </section>


      {/* =====================================================
          EXPERIENCE
      ===================================================== */}

      <section className={styles.experience}>

        <div className={styles.experienceImage}>

          <Image
            src="/fondFourth.jpeg"
            alt="Moment de détente à la piscine CHEMOA"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
          />

        </div>

        <div className={styles.experienceContent}>

          <span className={styles.label}>
            VOTRE MOMENT
          </span>

          <h2>
            Profitez.
            <span>Respirez.</span>
            <span>Déconnectez.</span>
          </h2>

          <p>
            Installez-vous, profitez de l'eau et laissez
            le temps ralentir. L'espace détente CHEMOA
            est imaginé comme une parenthèse où chacun
            peut simplement profiter du moment.
          </p>

          <div className={styles.experienceFeatures}>

            <div>
              <FiClock />

              <span>
                Moment de détente
              </span>
            </div>

            <div>
              <FiShield />

              <span>
                Espace encadré
              </span>
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          RÈGLES
      ===================================================== */}

      <section className={styles.rules}>

        <div className={styles.rulesOverlay}></div>

        <div className={styles.rulesContent}>

          <span className={styles.label}>
            SÉCURITÉ & RESPECT
          </span>

          <h2>
            Les règles de
            <span>la piscine.</span>
          </h2>

          <p className={styles.rulesIntro}>
            Ces règles ont été établies pour préserver
            le confort, la sécurité et le bien-être de
            tous nos visiteurs. Nous vous remercions
            de les respecter.
          </p>


          <div className={styles.rulesList}>

            {reglesPiscine.map((regle, index) => (

              <div
                className={styles.rule}
                key={index}
              >

                <span className={styles.ruleNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <FiCheck />

                <p>
                  {regle}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className={styles.cta}>

        <span className={styles.label}>
          CHEMOA
        </span>

        <h2>
          Votre prochaine
          <span>pause commence ici.</span>
        </h2>

        <p>
          Chambre, restaurant ou espace détente,
          choisissez votre expérience et profitez
          pleinement de votre séjour.
        </p>

        <div className={styles.ctaButtons}>

          <Link
            href="/room"
            className={styles.primaryButton}
          >
            Réserver une chambre
            <FiArrowUpRight />
          </Link>

          <Link
            href="/resto"
            className={styles.secondaryButton}
          >
            Découvrir le restaurant
            <FiArrowUpRight />
          </Link>

        </div>

      </section>

    </main>
  );
}