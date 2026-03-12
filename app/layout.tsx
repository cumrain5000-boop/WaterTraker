import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Трекер воды",
  description: "Минималистичный трекер воды с ежедневным сбросом, локальным сохранением и готовностью к офлайн-использованию.",
  applicationName: "Трекер воды",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Трекер воды",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
