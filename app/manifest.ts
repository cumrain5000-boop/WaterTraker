import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Трекер воды",
    short_name: "Вода",
    description: "Минималистичный ежедневный трекер воды с локальным сохранением и автоматическим сбросом каждый день.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffaf4",
    theme_color: "#fffaf4",
    lang: "ru",
    orientation: "portrait",
  };
}
