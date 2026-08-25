"use client";

import { useState } from "react";
import styles from "./page.module.css";

const WHATSAPP_NUMBER = "2250789763083";

export default function ReservationRestaurantPage() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    heure: "",
    telephone: "",
    places: "1",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.nom.trim()) {
      newErrors.nom = "Le nom est requis.";
    }

    if (!formData.prenom.trim()) {
      newErrors.prenom = "Le prénom est requis.";
    }

    if (!formData.heure) {
      newErrors.heure = "L'heure est requise.";
    }

    if (!formData.telephone.trim()) {
      newErrors.telephone = "Le numéro de téléphone est requis.";
    }

    if (!formData.places || Number(formData.places) < 1) {
      newErrors.places = "Indiquez au moins 1 place.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const message = buildWhatsAppMessage(formData);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <span className={styles.eyebrow}>CHEMOA HOTEL</span>

        <h1 className={styles.title}>
          Réserver une table
        </h1>

        <p className={styles.subtitle}>
          Profitez d&apos;un moment privilégié dans notre restaurant.
          Remplissez le formulaire ci-dessous et envoyez votre demande
          directement par WhatsApp.
        </p>
      </section>

      <section className={styles.reservationSection}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2>Votre réservation</h2>

            <p>
              Indiquez vos informations afin que notre équipe puisse
              confirmer votre réservation.
            </p>
          </div>

          <form
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="nom">Nom</label>

                <input
                  id="nom"
                  name="nom"
                  type="text"
                  value={formData.nom}
                  onChange={handleChange}
                  placeholder="Votre nom"
                />

                {errors.nom && (
                  <span className={styles.error}>
                    {errors.nom}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="prenom">Prénom</label>

                <input
                  id="prenom"
                  name="prenom"
                  type="text"
                  value={formData.prenom}
                  onChange={handleChange}
                  placeholder="Votre prénom"
                />

                {errors.prenom && (
                  <span className={styles.error}>
                    {errors.prenom}
                  </span>
                )}
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="heure">Heure</label>

                <input
                  id="heure"
                  name="heure"
                  type="time"
                  value={formData.heure}
                  onChange={handleChange}
                />

                {errors.heure && (
                  <span className={styles.error}>
                    {errors.heure}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="places">
                  Nombre de places
                </label>

                <input
                  id="places"
                  name="places"
                  type="number"
                  min="1"
                  value={formData.places}
                  onChange={handleChange}
                />

                {errors.places && (
                  <span className={styles.error}>
                    {errors.places}
                  </span>
                )}
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="telephone">
                Numéro de téléphone
              </label>

              <input
                id="telephone"
                name="telephone"
                type="tel"
                value={formData.telephone}
                onChange={handleChange}
                placeholder="Ex : 0700000000"
              />

              {errors.telephone && (
                <span className={styles.error}>
                  {errors.telephone}
                </span>
              )}
            </div>

            <button
              type="submit"
              className={styles.submitButton}
            >
              <span>Réserver via WhatsApp</span>
              <span className={styles.arrow}>↗</span>
            </button>
          </form>
        </div>

        <div className={styles.info}>
          <div className={styles.infoItem}>
            <span className={styles.infoNumber}>01</span>

            <div>
              <h3>Remplissez le formulaire</h3>
              <p>
                Indiquez vos coordonnées ainsi que l&apos;heure
                et le nombre de personnes.
              </p>
            </div>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.infoNumber}>02</span>

            <div>
              <h3>Envoyez votre demande</h3>
              <p>
                Votre demande est automatiquement préparée
                dans WhatsApp.
              </p>
            </div>
          </div>

          <div className={styles.infoItem}>
            <span className={styles.infoNumber}>03</span>

            <div>
              <h3>Confirmation</h3>
              <p>
                Notre équipe vous confirme la disponibilité
                de votre table.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function buildWhatsAppMessage(data) {
  return (
    `Bonjour, je souhaite réserver une table au restaurant.\n\n` +
    `Nom : ${data.nom}\n` +
    `Prénom : ${data.prenom}\n` +
    `Heure : ${data.heure}\n` +
    `Nombre de places : ${data.places}\n` +
    `Téléphone : ${data.telephone}\n\n` +
    `Merci de me confirmer la disponibilité.`
  );
}