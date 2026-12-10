import { Raleway } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FormularioContacto from "@/components/sections/FormularioContacto";
import { contacto } from "@/data/contenido";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata = {
  title: `${contacto.titulo} | Bennu Desarrollos`,
};

export default function Contacto() {
  return (
    <>
      <Navbar />
      <main className={raleway.variable}>
        <FormularioContacto />
      </main>
      <Footer />
    </>
  );
}
