import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://camilo-andres-tamayo-portafolio.vercel.app"
  ),
  title: "Camilo Andrés Tamayo Durán — Portafolio | Desarrollador Full-Stack",
  description:
    "Portafolio profesional de Camilo Andrés Tamayo Durán: Tecnólogo en Análisis y Desarrollo de Software (ADSO · SENA). Desarrollo Full-Stack (Java Spring Boot, Node.js, Python Django, PHP Laravel, React, Next.js), PostgreSQL, MySQL, Docker Compose e IA aplicada.",
  openGraph: {
    title: "Camilo Andrés Tamayo Durán — Desarrollador de Software Full-Stack",
    description:
      "Proyectos de software full-stack, arquitectura backend en capas, bases de datos PostgreSQL/MySQL, contenedores Docker y automatización con IA.",
    url: "/",
    siteName: "Camilo Andrés Tamayo Durán",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: "/camilo-tamayo.jpg",
        width: 1024,
        height: 1024,
        alt: "Camilo Andrés Tamayo Durán",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Camilo Andrés Tamayo Durán — Portafolio Profesional",
    description:
      "Desarrollador Full-Stack & Tecnólogo ADSO (SENA). Spring Boot, Node.js, Django, Laravel, React, PostgreSQL y Docker.",
    images: ["/camilo-tamayo.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
