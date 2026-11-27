import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import MenuSection from "./components/menu/MenuSection.jsx";
import AboutSection from "./components/about/AboutSection.jsx";
import OrderSection from "./components/order/OrderSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <AboutSection />
        <OrderSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
