import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { OnePlace } from "@/components/OnePlace";
import { PoweredByTelegram } from "@/components/PoweredByTelegram";
import { ForEveryone } from "@/components/ForEveryone";
import { Connects } from "@/components/Connects";
import { Stats } from "@/components/Stats";
import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <OnePlace />
        <PoweredByTelegram />
        <ForEveryone />
        <Connects />
        <Stats />
        <Pricing />
        <Footer />
      </main>
    </>
  );
}
