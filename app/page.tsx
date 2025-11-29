import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HighlightFeatures from "@/components/HighlightFeatures";
import Navbar from "@/components/Navbar";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <HighlightFeatures />
      <Testimonials />
      <Footer />
    </>
  );
}
