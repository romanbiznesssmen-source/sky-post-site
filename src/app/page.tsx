import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { BrandStack } from "@/components/BrandStack";
import { Editorial } from "@/components/Editorial";
import { OnePlace } from "@/components/OnePlace";
import { PoweredByTelegram } from "@/components/PoweredByTelegram";
import { AiRewrite } from "@/components/AiRewrite";
import { ForEveryone } from "@/components/ForEveryone";
import { Connects } from "@/components/Connects";
import { Stats } from "@/components/Stats";
import { AboutBlock } from "@/components/AboutBlock";
import { StartBlock } from "@/components/StartBlock";
import { Pricing } from "@/components/Pricing";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <BrandStack />
        <Editorial />
        <OnePlace />
        <PoweredByTelegram />
        <AiRewrite />
        <ForEveryone />
        <Connects />
        <Stats />
        <AboutBlock />
        <StartBlock />
        <Pricing />
        <Faq />
        <Footer />
      </main>
    </>
  );
}
