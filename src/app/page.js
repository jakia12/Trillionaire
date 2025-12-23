import NetWorth from "./components/landing/NetWorth";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Roadmap from "./components/sections/Roadmap";
import Tokenomics from "./components/sections/Tokenomics";
import ElfSightWidget from "./components/widget/ElfSightWidget";

export default function Home() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: "80px" }}>
        <NetWorth />
        <About />
        <Tokenomics />
        <Roadmap />
        <ElfSightWidget />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
