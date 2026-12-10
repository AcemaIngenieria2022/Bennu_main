import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Banner from "@/components/sections/Banner";
import Servicios from "@/components/sections/Servicios";
import Predios from "@/components/sections/Predios";
import PorQue from "@/components/sections/PorQue";
import Clientes from "@/components/sections/Clientes";
import Llamado from "@/components/sections/Llamado";

export default function Inicio() {
  return (
    <>
      <Navbar />
      <main>
        <Banner />
        <Servicios />
        <Predios />
        <PorQue />
        <Clientes />
        <Llamado />
      </main>
      <Footer />
    </>
  );
}
