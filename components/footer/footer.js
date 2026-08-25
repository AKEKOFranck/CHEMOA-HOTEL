import Link from "next/link";

import {
  FiInstagram,
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";

import { FaTiktok } from "react-icons/fa";

import styles from "./footer.module.css";


/* =========================================================
   LIENS DU FOOTER
========================================================= */

const footerLinks = [
  {
    title: "TikTok",
    href: "https://www.tiktok.com/@hotel_chemoa_?_r=1&_t=ZS-9989TmBF7jD",
    icon: FaTiktok,
    external: true,
  },

  {
    title: "Email",
    href:
      "mailto:Espachemoa@gmail.com?subject=Demande%20d'information%20CHEMOA",
    icon: FiMail,
    external: false,
  },

  {
    title: "Instagram",
    href: "https://www.instagram.com/hotel.chemoa?igsi=MXIwNG5qaW9sbG4zcA==",
    icon: FiInstagram,
    external: true,
  },

  {
    title: "Contact",
    href: "tel:+2250700000000",
    icon: FiPhone,
    external: false,
  },

  {
    title: "Localisation",
    href:
      "https://maps.app.goo.gl/aKv8VgixfH35EGAc6?g_st=iw",
    icon: FiMapPin,
    external: true,
  },
];


/* =========================================================
   FOOTER
========================================================= */

export default function Footer() {
  return (
    <footer className={styles.footer}>

      {/* =====================================================
          PARTIE HAUTE
      ===================================================== */}

      <div className={styles.footerTop}>

        <span className={styles.footerLabel}>
          L'EXPÉRIENCE CHEMOA
        </span>

        <h2>CHEMOA</h2>

        <p>
          Hôtel · Restaurant · Détente
        </p>

      </div>


      {/* =====================================================
          PARTIE CENTRALE
      ===================================================== */}

      <div className={styles.footerMiddle}>

        <p>
          Une expérience pensée pour votre confort,
          votre plaisir et votre détente.
        </p>

      </div>


      {/* =====================================================
          PARTIE BASSE
      ===================================================== */}

      <div className={styles.footerBottom}>

        {/* Copyright */}

        <div className={styles.copyright}>

          © {new Date().getFullYear()} CHEMOA

        </div>


        {/* Liens */}

        <nav className={styles.footerLinks}>

          {footerLinks.map((link) => {

            const Icon = link.icon;

            return (
              <Link
                key={link.title}
                href={link.href}
                className={styles.footerLink}
                target={link.external ? "_blank" : undefined}
                rel={
                  link.external
                    ? "noopener noreferrer"
                    : undefined
                }
              >

                <Icon className={styles.icon} />

                <span>
                  {link.title}
                </span>

                <FiArrowUpRight
                  className={styles.arrow}
                />

              </Link>
            );

          })}

        </nav>


        {/* Retour en haut */}

        <a
          href="#top"
          className={styles.backTop}
        >

          Retour en haut

          <span>
            ↑
          </span>

        </a>

      </div>

    </footer>
  );
}