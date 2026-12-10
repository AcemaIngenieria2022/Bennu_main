import "./globals.css";
import { Google_Sans_Flex } from "next/font/google";
import { sitio } from "@/data/contenido";

const googleSans = Google_Sans_Flex({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-google-sans",
  display: "swap",
});

export const metadata = {
  title: sitio.titulo,
  description: sitio.descripcion,
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={googleSans.variable}>
      <body>{children}</body>
    </html>
  );
}
