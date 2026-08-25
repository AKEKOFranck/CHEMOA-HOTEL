import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation/navigation";
import Footer from "@/components/footer/footer";

/* =========================================================
   FONTS
========================================================= */

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});


/* =========================================================
   SITE CONFIGURATION
========================================================= */

const siteConfig = {
  name: "CHEMOA",

  fullName: "CHEMOA Hotel Piscine Restaurant",

  description:
    "Découvrez CHEMOA Hotel Piscine Restaurant, une adresse d'exception dédiée au séjour, à la gastronomie et à la détente. Profitez de nos chambres, de notre piscine, de notre restaurant et de nos expériences exclusives.",

  url: "https://chemoa-hotel.vercel.app/",

  locale: "fr_FR",

  keywords: [
    "CHEMOA Hôtel",
    "CHEMOA Hotel Piscine Restaurant",
    "hôtel CHEMOA",
    "hôtel de luxe",
    "hôtel avec piscine",
    "restaurant CHEMOA",
    "hôtel restaurant",
    "restaurant hôtel",
    "réservation hôtel",
    "réservation restaurant",
    "séjour hôtel",
    "chambres hôtel",
    "suites hôtel",
    "piscine hôtel",
    "restaurant gastronomique",
    "hôtel Côte d'Ivoire",
    "hôtel Abidjan",
    "restaurant Abidjan",
    "hôtel piscine Abidjan",
  ],
};


/* =========================================================
   METADATA
========================================================= */

export const metadata = {

  title: {
    default: siteConfig.fullName,

    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,

  keywords: siteConfig.keywords,

  authors: [
    {
      name: "CHEMOA Hotel Piscine Restaurant",
    },
  ],

  creator: "CHEMOA Hotel Piscine Restaurant",

  publisher: "CHEMOA Hotel Piscine Restaurant",

  metadataBase: new URL(siteConfig.url),


  /* =====================================================
     CANONICAL
  ===================================================== */

  alternates: {
    canonical: "/",

    languages: {
      "fr-FR": "/",
    },
  },


  /* =====================================================
     ROBOTS
  ===================================================== */

  robots: {
    index: true,

    follow: true,

    googleBot: {
      index: true,
      follow: true,

      "max-video-preview": -1,

      "max-image-preview": "large",

      "max-snippet": -1,
    },
  },


  /* =====================================================
     OPEN GRAPH
  ===================================================== */

  openGraph: {

    title:
      "CHEMOA Hotel Piscine Restaurant",

    description:
      siteConfig.description,

    url: siteConfig.url,

    siteName:
      "CHEMOA Hotel Piscine Restaurant",

    locale: "fr_FR",

    type: "website",

    images: [
      {
        url: "/logoHotel.jpg",

        width: 1200,

        height: 630,

        alt:
          "CHEMOA Hotel Piscine Restaurant",
      },
    ],
  },


  /* =====================================================
     TWITTER
  ===================================================== */

  twitter: {

    card: "/logoHotel.png",

    title:
      "CHEMOA Hotel Piscine Restaurant",

    description:
      siteConfig.description,

    images: [
      "/og-image.jpg",
    ],
  },


  /* =====================================================
     ICONS
  ===================================================== */

  icons: {

    icon: [
      {
        url: "/logoHotel.ico",
      },

      {
        url: "/logoHotel.png",

        type: "/logoHotel.png",
      },
    ],

    apple: [
      {
        url: "/logoHotel.png",

        sizes: "180x180",
      },
    ],
  },


  /* =====================================================
     CATEGORY
  ===================================================== */

  category: "travel",

  classification:
    "Hotel, Restaurant, Piscine et Hébergement",


  /* =====================================================
     REFERRER
  ===================================================== */

  referrer:
    "origin-when-cross-origin",
};


/* =========================================================
   VIEWPORT
========================================================= */

export const viewport = {

  width: "device-width",

  initialScale: 1,

  maximumScale: 5,

  userScalable: true,

  themeColor: "#070707",

  colorScheme: "dark",
};


/* =========================================================
   STRUCTURED DATA — HOTEL
========================================================= */

const hotelSchema = {

  "@context": "https://schema.org",

  "@type": "Hotel",

  "@id": `${siteConfig.url}/#hotel`,

  name:
    "CHEMOA Hotel Piscine Restaurant",

  alternateName: "CHEMOA",

  description:
    siteConfig.description,

  url: siteConfig.url,

  image: [
    `${siteConfig.url}/hotel.jpg`,

    `${siteConfig.url}/rooms.jpg`,

    `${siteConfig.url}/pool.jpg`,

    `${siteConfig.url}/restaurant.jpg`,
  ],

  priceRange: "$$$$",

  telephone:  "+33 7 62 68 28 58",

  email: "Espachemoa@gmail.com",


  /* =====================================================
     SERVICES
  ===================================================== */

  amenityFeature: [

    {
      "@type":
        "https://maps.app.goo.gl/aKv8VgixfH35EGAc6?g_st=iw",

      name: "Piscine",

      value: true,
    },

    {
      "@type":
        "https://maps.app.goo.gl/aKv8VgixfH35EGAc6?g_st=iw",

      name: "Restaurant",

      value: true,
    },

    {
      "@type":
        "https://maps.app.goo.gl/aKv8VgixfH35EGAc6?g_st=iw",

      name: "Wi-Fi gratuit",

      value: true,
    },

    {
      "@type":
        "https://maps.app.goo.gl/aKv8VgixfH35EGAc6?g_st=iw",

      name: "Parking",

      value: true,
    },

    {
      "@type":
        "https://maps.app.goo.gl/aKv8VgixfH35EGAc6?g_st=iw",

      name: "Service de restauration",

      value: true,
    },
  ],


  /* =====================================================
     OFFERS
  ===================================================== */

  makesOffer: [

    {
      "@type": "Offer",

      name:
        "Séjour à CHEMOA",

      description:
        "Réservez une chambre ou une suite au CHEMOA Hotel.",
    },

    {
      "@type": "Offer",

      name:
        "Réservation restaurant",

      description:
        "Réservez votre table au restaurant CHEMOA.",
    },

    {
      "@type": "Offer",

      name:
        "Accès piscine",

      description:
        "Profitez d'un moment de détente autour de la piscine.",
    },
  ],


  /* =====================================================
     CONTACT
  ===================================================== */

  contactPoint: {

    "@type": "ContactPoint",

    telephone:
      "+33 7 62 68 28 58",

    contactType:
      "customer service",

    availableLanguage: [
      "French",
    ],
  },


  /* =====================================================
     SOCIAL MEDIA
  ===================================================== */

  sameAs: [
   "https://www.instagram.com/hotel.chemoa?igsi=MXIwNG5qaW9sbG4zcA==",
    "https://www.tiktok.com/@hotel_chemoa_?_r=1&_t=ZS-9989TmBF7jD",
  ],
};


/* =========================================================
   STRUCTURED DATA — RESTAURANT
========================================================= */

const restaurantSchema = {

  "@context": "https://schema.org",

  "@type": "Restaurant",

  "@id":
    `${siteConfig.url}/#restaurant`,

  name:
    "CHEMOA Restaurant",

  description:
    "Restaurant du CHEMOA Hotel proposant une expérience gastronomique dans un cadre élégant.",

  url:
    `${siteConfig.url}/restaurant`,

  image:
    `${siteConfig.url}/restaurant.jpg`,

  servesCuisine: [
    "Cuisine africaine",
    "Cuisine internationale",
  ],

  priceRange: "$$$$",

  acceptsReservations: true,

  menu:
    `${siteConfig.url}/restaurant/menu`,
};


/* =========================================================
   ROOT LAYOUT
========================================================= */

export default function RootLayout({ children }) {

  return (

    <html
      lang="fr"
      className={`
        ${cormorant.variable}
        ${montserrat.variable}
      `}
    >

      <head>

        {/* ===============================================
            HOTEL SCHEMA
        =============================================== */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              JSON.stringify(hotelSchema),
          }}
        />


        {/* ===============================================
            RESTAURANT SCHEMA
        =============================================== */}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              JSON.stringify(restaurantSchema),
          }}
        />

      </head>


      <body>
        <Navigation/>
        {children}
        <Footer/>
      </body>

    </html>
  );
}