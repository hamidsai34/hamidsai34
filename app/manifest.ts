import type { MetadataRoute } from "next";

/** Lets the site be installed on Android (Chrome: menu > "Installer l'application" / "Ajouter à l'écran d'accueil"). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Elite Key",
    short_name: "Elite Key",
    description: "Elite Key, location de voitures : gestion de votre agence",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#000000",
    theme_color: "#000000",
    lang: "ar",
    dir: "rtl",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
