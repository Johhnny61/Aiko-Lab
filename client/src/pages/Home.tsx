import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Catalog from "@/components/Catalog";
import Capabilities from "@/components/Capabilities";
import ContactForm from "@/components/ContactForm";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Catalog />
      <Capabilities />
      <ContactForm />
      <Contacts />
      <Footer />
    </div>
  );
}
