import "./globals.css";

export const metadata = {
  title: "Mes devoirs en s'amusant",
  description:
    "Application d'aide aux devoirs douce et ludique, pensée pour les enfants avec un TDAH.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#5b8def",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
