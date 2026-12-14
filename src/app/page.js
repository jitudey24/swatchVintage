import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MoodSection from "@/components/MoodSection";
import ColorSection from "@/components/ColorSection";
import YearFinder from "@/components/YearFinder";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MoodSection />
        <ColorSection />
        <YearFinder />
      </main>
      <Footer />
    </>
  );
}
