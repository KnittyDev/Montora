import { CityLinks } from "./components/CityLinks";
import { FeaturedJobs } from "./components/FeaturedJobs";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { StatsBar } from "./components/StatsBar";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-white text-[#121712]">
      <Header />
      <main className="flex-grow">
        <Hero />
        <StatsBar />
        <FeaturedJobs />
        <CityLinks />
      </main>
      <Footer />
    </div>
  );
}
