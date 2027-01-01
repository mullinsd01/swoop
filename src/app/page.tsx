import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Pricing } from "@/components/sections/Pricing";
import { Problem } from "@/components/sections/Problem";
import { Questions } from "@/components/sections/Questions";
import { StartPilot } from "@/components/sections/StartPilot";
import { TryIt } from "@/components/sections/TryIt";
import { WhoItsFor } from "@/components/sections/WhoItsFor";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return (
    <>
      <Header />
      <main id="content">
        <Hero />
        <Problem />
        <HowItWorks />
        <TryIt />
        <WhoItsFor />
        <Pricing />
        <Questions />
        <StartPilot />
      </main>
      <Footer />
    </>
  );
}
