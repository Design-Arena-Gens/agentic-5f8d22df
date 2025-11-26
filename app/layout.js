import "./globals.css";
import { IBM_Plex_Sans } from "next/font/google";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"]
});

export const metadata = {
  title: "Fenêtre Aluminium Moderne",
  description: "Comparatif avant/après pour une fenêtre aluminium moderne."
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={plexSans.className}>{children}</body>
    </html>
  );
}
