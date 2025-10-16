
// app/page.tsx
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import HotItems from "./components/HotItems";
import PromoBanner from "./components/PromoBanner";
import AboutUs from "./components/About";

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <HotItems />
      <PromoBanner />
      <AboutUs/>
    </main>
  );
}
