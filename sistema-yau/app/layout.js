export const metadata = {
  title: "Yau - Gestión Inteligente",
  description: "Sistema Automatizado de Gestión de Trámites impulsado por IA",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <div className="background-container">
          <div className="bg-orb bg-orb-1"></div>
          <div className="bg-orb bg-orb-2"></div>
          <div className="bg-orb bg-orb-3"></div>
        </div>
        <main className="container fade-in-up">
          {children}
        </main>
      </body>
    </html>
  );
}
