"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";
import BookingRoom from "@/components/bookingRoom/bookingRoom";

// Données du catalogue Hotel Chemoa
// Chaque chambre/suite possède plusieurs images (fondRoom1, fondRoom2, ...)
const rooms = [
  {
    id: 1,
    name: "Suite Côte d'Ivoire",
    description: "Suite avec vue imprenable sur l'océan et terrasse privée.",
    weekPrice: "120.000f",
    weekendPrice: "150.000f",
    images: "/roomImages/fondRoomIvoire (1).jpg",
  },
  {
    id: 2,
    name: "Suite Cameroun",
    description: "Suite spacieuse avec baignoire balnéo et coin salon.",
    weekPrice: "120.000f",
    weekendPrice: "150.000f",
    images: "/roomImages/fondRoomCamer (1).jpg",
  },
  {
    id: 3,
    name: "Chambre Burkina",
    description: "Chambre confortable avec salle de bain privée.",
    weekPrice: "60.000f",
    weekendPrice: "75.000f",
    images: "/roomImages/fondRoomBurki (1).jpg",
  },
  {
    id: 4,
    name: "Chambre Bénin (2 pièces)",
    description: "Chambre à deux pièces avec salle de bain moderne.",
    weekPrice: "70.000f",
    weekendPrice: "80.000f",
    images: "/roomImages/fondRoomBenin (1).jpg",
  },
  {
    id: 5,
    name: "Chambre Sénégal",
    description: "Chambre chaleureuse au décor boisé et salle de bain carrelée.",
    weekPrice: "70.000f",
    weekendPrice: "85.000f",
    images: "/roomImages/fondRoomSene (1).jpg",
  },
  {
    id: 6,
    name: "Chambre Nigeria",
    description: "Chambre lumineuse avec vue sur balcon et salle de bain marbrée.",
    weekPrice: "50.000f",
    weekendPrice: "70.000f",
    images: "/roomImages/fondRoomNigeria (1).jpg",
  },
  {
    id: 7,
    name: "Chambre Mali",
    description: "Chambre cosy avec coin salon et salle de bain privative.",
    weekPrice: "60.000f",
    weekendPrice: "75.000f",
    images: "/roomImages/fondRoomMali (1).jpg",
  },
  {
    id: 8,
    name: "Chambre Gabon",
    description: "Chambre au charme rustique avec salle de bain voûtée.",
    weekPrice: "70.000f",
    weekendPrice: "85.000f",
    images: "/roomImages/fondRoomGabon (1).jpg",
  },
  {
    id: 9,
    name: "Chambre Togo",
    description: "Chambre élégante avec salle de bain en mosaïque bleue.",
    weekPrice: "65.000f",
    weekendPrice: "75.000f",
    images: "/roomImages/fondRoomTogo (1).jpg",
  },
];

export default function Room() {
  const [selectedRoom, setSelectedRoom] = useState(null);

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.title}>Nos Chambres & Suites</h1>
        <p className={styles.subtitle}>
          Découvrez notre sélection de chambres et suites pensées pour votre confort — Hotel Chemoa.
        </p>
      </section>

      <section className={styles.grid}>
        {rooms.map((room) => (
          <article key={room.id} className={styles.card}>
            <div className={styles.imageWrapper}>
              <Image
                src={room.images}
                alt={room.name}
                fill
                className={styles.image}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>

            <div className={styles.cardContent}>
              <h2 className={styles.roomName}>{room.name}</h2>
              <p className={styles.roomDescription}>{room.description}</p>

              <div className={styles.priceBlock}>
                <div className={styles.priceRow}>
                  <span className={styles.priceLabel}>Semaine (Lun-Jeu)</span>
                  <span className={styles.priceValue}>{room.weekPrice}</span>
                </div>
                <div className={styles.priceRow}>
                  <span className={styles.priceLabel}>Week-end (Ven-Dim)</span>
                  <span className={styles.priceValue}>{room.weekendPrice}</span>
                </div>
              </div>

              <div className={styles.cardFooter}>
                <button
                  className={styles.bookButton}
                  onClick={() => setSelectedRoom(room)}
                >
                  Réserver
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {selectedRoom && (
        <BookingRoom
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
        />
      )}
    </main>
  );
}