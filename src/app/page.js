import About from "@/components/sections/About";
import ContactForm from "@/components/sections/ContactForm";
import Founders from "@/components/sections/Founders";
import Hero from "@/components/sections/Hero";
import Pillars from "@/components/sections/Pillars";
import Portfolio from "@/components/sections/Portfolio";
import Services from "@/components/sections/Services";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Pillars />
        <Services />
        <Founders />
        <Portfolio />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
