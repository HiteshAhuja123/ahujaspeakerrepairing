"use client";

import { Header, MobileActionBar } from "@/components/Header";
import { Hero } from "@/sections/Hero";
import { Legacy } from "@/sections/Legacy";
import { RepairServices } from "@/sections/RepairServices";
import { HMAudio } from "@/sections/HMAudio";
import { ComponentsCatalogue } from "@/sections/ComponentsCatalogue";
import { AnatomyPreview } from "@/modules/anatomy/AnatomyPreview";
import { Workshop } from "@/sections/Workshop";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

export function HomeClient() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Legacy />
        <RepairServices />
        <HMAudio />
        <ComponentsCatalogue />
        <AnatomyPreview />
        <Workshop />
        <Contact />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
