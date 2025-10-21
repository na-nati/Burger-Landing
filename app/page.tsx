
// app/page.tsx
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import HotItems from "./components/HotItems";
import PromoBanner from "./components/PromoBanner";
import AboutUs from "./components/About";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <HotItems />
      <PromoBanner />
      <AboutUs/>
      <HowItWorks/>
      <Testimonials/>
    </main>
  );
}
