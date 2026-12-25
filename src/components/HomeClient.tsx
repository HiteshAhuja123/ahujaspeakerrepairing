"use client";

import { useState } from "react";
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
import { BookingPreviewModal } from "@/modules/booking/BookingPreviewModal";

export function HomeClient() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <Header />
      <main id="main-content">
        <Hero onOpenBooking={() => setBookingOpen(true)} />
        <Legacy />
        <RepairServices onOpenBooking={() => setBookingOpen(true)} />
        <HMAudio />
        <ComponentsCatalogue />
        <AnatomyPreview />
        <Workshop />
        <Contact onOpenBooking={() => setBookingOpen(true)} />
      </main>
      <Footer />
      <MobileActionBar />
      <BookingPreviewModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
