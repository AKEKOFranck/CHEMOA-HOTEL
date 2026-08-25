"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FiMenu,
  FiX,
  FiArrowUpRight,
} from "react-icons/fi";

import {
  MdHotel,
  MdRestaurant,
  MdOutlineBeachAccess,
  MdEventAvailable,
} from "react-icons/md";

import styles from "./navigation.module.css";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={styles.header}>

      <div className={styles.nav}>

        {/* =========================
            MOBILE MENU BUTTON
        ========================= */}
        <button
          className={styles.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>


        {/* =========================
            LOGO
        ========================= */}
        <Link
          href="/"
          className={styles.logo}
          onClick={closeMenu}
        >
          <span className={styles.logoMain}>
            CHEMOA
          </span>

          <span className={styles.logoSub}>
            HOTEL · PISCINE · RESTAURANT
          </span>
        </Link>


        {/* =========================
            DESKTOP NAVIGATION
        ========================= */}
        <nav className={styles.desktopNav}>

          <Link
            href="/"
            className={styles.navLink}
          >
            Accueil
          </Link>

          <Link
            href="/room"
            className={styles.navLink}
          >
            Chambres
          </Link>

          <Link
            href="/resto"
            className={styles.navLink}
          >
            Restaurant
          </Link>

          <Link
            href="/detentes"
            className={styles.navLink}
          >
            Détentes
          </Link>

        </nav>


        {/* =========================
            RESERVATION
        ========================= */}
        <Link
          href="/bookingResto"
          className={styles.reserveButton}
        >
          <span>RÉSERVER</span>
          <FiArrowUpRight />
        </Link>

      </div>


      {/* =========================
          MOBILE NAVIGATION
      ========================= */}
      <div
        className={`${styles.mobileMenu} ${
          menuOpen ? styles.mobileMenuActive : ""
        }`}
      >

        <div className={styles.mobileMenuInner}>

          <p className={styles.mobileEyebrow}>
            DÉCOUVREZ CHEMOA
          </p>


          {/* =========================
              ACCUEIL
          ========================= */}
          <Link
            href="/"
            onClick={closeMenu}
            className={styles.mobileLink}
          >
            <div className={styles.mobileIcon}>
              <MdHotel />
            </div>

            <div>
              <span>ACCUEIL</span>
              <small>Découvrez CHEMOA</small>
            </div>
          </Link>


          {/* =========================
              CHAMBRES
          ========================= */}
          <Link
            href="/room"
            onClick={closeMenu}
            className={styles.mobileLink}
          >
            <div className={styles.mobileIcon}>
              <MdHotel />
            </div>

            <div>
              <span>CHAMBRES</span>
              <small>Nos chambres & suites</small>
            </div>
          </Link>


          {/* =========================
              RESTAURANT
          ========================= */}
          <Link
            href="/resto"
            onClick={closeMenu}
            className={styles.mobileLink}
          >
            <div className={styles.mobileIcon}>
              <MdRestaurant />
            </div>

            <div>
              <span>RESTAURANT</span>
              <small>Saveurs & gastronomie</small>
            </div>
          </Link>


          {/* =========================
              DÉTENTES
          ========================= */}
          <Link
            href="/detentes"
            onClick={closeMenu}
            className={styles.mobileLink}
          >
            <div className={styles.mobileIcon}>
              <MdOutlineBeachAccess />
            </div>

            <div>
              <span>DÉTENTES</span>
              <small>Piscine & moments de détente</small>
            </div>
          </Link>


          {/* =========================
              RESERVATION
          ========================= */}
          <Link
            href="/bookingResto"
            onClick={closeMenu}
            className={styles.mobileReservation}
          >
            <MdEventAvailable />

            <span>
              FAIRE UNE RÉSERVATION
            </span>

            <FiArrowUpRight />
          </Link>

        </div>

      </div>

    </header>
  );
}