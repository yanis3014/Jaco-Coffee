import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JACO - Café | Bistro | Bar à Nice",
  description: "L'élégance sauvage au cœur du Vieux-Nice. Bar, bistro et café chic ouvert 7j/7 de 11h à 23h au 4 Rue Sainte-Réparate.",
  keywords: "bar Nice, bistro Nice, café Nice, Vieux-Nice, restaurant Nice, cocktails Nice",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${playfair.variable} ${montserrat.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
