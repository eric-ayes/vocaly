import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vocaly — Escribe en tu voz, no en la de la IA",
  description:
    "Vocaly aprende tu estilo y genera borradores para LinkedIn y newsletter que suenan exactamente como tú.",
  openGraph: {
    title: "Vocaly — Escribe en tu voz, no en la de la IA",
    description:
      "Vocaly aprende tu estilo y genera borradores para LinkedIn y newsletter que suenan exactamente como tú.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-white font-sans text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
