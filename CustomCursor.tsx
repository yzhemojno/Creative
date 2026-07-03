import { useEffect, useState } from "react";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import ProgressThread from "./components/ProgressThread";
import Nav, { type SectionLink } from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import MapSection from "./components/MapSection";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Contact from "./components/Contact";

const sections: SectionLink[] = [
  { id: "hero", label: "Главная", index: "00" },
  { id: "about", label: "О нас", index: "01" },
  { id: "map", label: "Карта", index: "02" },
  { id: "services", label: "Услуги", index: "03" },
  { id: "portfolio", label: "Кейсы", index: "04" },
  { id: "process", label: "Процесс", index: "05" },
  { id: "contact", label: "Контакты", index: "06" },
];

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    document.body.style.overflow = loaded ? "auto" : "hidden";
  }, [loaded]);

  return (
    <>
      <Preloader onDone={() => setLoaded(true)} />
      <CustomCursor />
      <ProgressThread />
      <Nav sections={sections} />
      <main className="bg-[#f2f1ed] text-[#0d0d0d]">
        <Hero />
        <Marquee />
        <About />
        <MapSection />
        <Services />
        <Portfolio />
        <Process />
        <Contact />
      </main>
    </>
  );
}
