import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Progresa Caribe IA",
  description: "Chat guiado para convertir ideas comunitarias en proyectos sociales ejecutables."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
