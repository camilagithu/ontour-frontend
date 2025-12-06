import Hero from "../components/Hero.jsx";
import ServiceCards from "../components/ServiceCards.jsx";
import StatsBar from "../components/StatsBar.jsx";
import AlertBanner from "../components/AlertBanner.jsx";

export default function Home() {
  return (
    <>
      <AlertBanner />
      <Hero />
      <StatsBar />
      <ServiceCards />
    </>
  );
}
