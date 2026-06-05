import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Lessons from "@/components/Lessons";
import About from "@/components/About";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Lessons />
        <About />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
