import type { Metadata } from "next";
import { BookingPageClient } from "@/modules/booking/BookingPageClient";

export const metadata: Metadata = {
  title: "Book a Speaker Repair Appointment | AHUJA SPEAKERS Ulhasnagar",
  description:
    "Book a professional DJ speaker repair or reconing appointment at AHUJA SPEAKERS, Maruti Shopping Complex, Ulhasnagar. All speaker sizes supported. Open Tuesday to Sunday, 10 AM – 8 PM.",
  alternates: { canonical: "/book" },
};

export default function BookAppointmentPage() {
  return <BookingPageClient />;
}
