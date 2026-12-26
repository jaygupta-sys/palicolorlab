import type { Metadata } from "next";
import { Archivo_Black, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pali Color Lab | Photography, Commercial & Printing Studio — Ludhiana",
  description:
    "Pali Color Lab, Ludhiana — Wedding photography, commercial & brand visuals, product photography, and fine-art printing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${archivoBlack.variable}`}>
      <body className="antialiased selection:bg-white/25 selection:text-inherit">
        {children}
      </body>
    </html>
  );
}
