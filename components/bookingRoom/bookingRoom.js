"use client";

import { useState } from "react";
import styles from "./bookingRoom.module.css";

// Numéro WhatsApp de l'hôtel (format international, sans le 0 initial)
const WHATSAPP_NUMBER = "2250779848484";

export default function BookingRoom({ room, onClose }) {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    personnes: "1",
    date: "",
    heure: "",
    telephone: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.nom.trim()) newErrors.nom = "Le nom est requis.";
    if (!formData.prenom.trim()) newErrors.prenom = "Le prénom est requis.";
    if (!formData.personnes || Number(formData.personnes) < 1)
      newErrors.personnes = "Indiquez au moins 1 personne.";
    if (!formData.date) newErrors.date = "La date est requise.";
    if (!formData.heure) newErrors.heure = "L'heure est requise.";
    if (!formData.telephone.trim())
      newErrors.telephone = "Le numéro de téléphone est requis.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const message = buildWhatsAppMessage(room, formData);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");

    if (onClose) onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Fermer"
        >
          &times;
        </button>

        <h2 className={styles.title}>Réserver — {room?.name}</h2>
        <p className={styles.subtitle}>
          Remplissez le formulaire, votre demande sera envoyée directement
          par WhatsApp.
        </p>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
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
                <span className={styles.error}>{errors.nom}</span>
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
                <span className={styles.error}>{errors.prenom}</span>
              )}
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="personnes">Nombre de personnes</label>
              <input
                id="personnes"
                name="personnes"
                type="number"
                min="1"
                value={formData.personnes}
                onChange={handleChange}
              />
              {errors.personnes && (
                <span className={styles.error}>{errors.personnes}</span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="telephone">Numéro de téléphone</label>
              <input
                id="telephone"
                name="telephone"
                type="tel"
                value={formData.telephone}
                onChange={handleChange}
                placeholder="Ex: 0700000000"
              />
              {errors.telephone && (
                <span className={styles.error}>{errors.telephone}</span>
              )}
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="date">Date</label>
              <input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
              />
              {errors.date && (
                <span className={styles.error}>{errors.date}</span>
              )}
            </div>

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
                <span className={styles.error}>{errors.heure}</span>
              )}
            </div>
          </div>

          <button type="submit" className={styles.submitButton}>
            Envoyer sur WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}

function buildWhatsAppMessage(room, data) {
  return (
    `Bonjour, je souhaite réserver la chambre/suite : *${room?.name}*\n\n` +
    `Nom : ${data.nom}\n` +
    `Prénom : ${data.prenom}\n` +
    `Nombre de personnes : ${data.personnes}\n` +
    `Date : ${data.date}\n` +
    `Heure : ${data.heure}\n` +
    `Téléphone : ${data.telephone}\n\n` +
    `Merci de me confirmer la disponibilité.`
  );
}