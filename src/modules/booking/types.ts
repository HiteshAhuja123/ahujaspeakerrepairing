import type { Locale } from "@/i18n/types";

/**
 * Phase 2 Online Booking Domain Contracts.
 * Kept cleanly separated in `src/modules/booking/` so Phase 2 backend,
 * PostgreSQL schema, WhatsApp Business notifications, and the father-friendly
 * mobile admin dashboard plug directly into these shared types.
 */

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "rescheduled"
  | "declined"
  | "cancelled"
  | "completed";

export type RepairServiceType =
  | "speaker_repair"
  | "speaker_reconing"
  | "driver_diaphragm_service"
  | "inspection";

export interface BookingMediaAttachment {
  id: string;
  kind: "photo" | "video";
  storageKey: string;
  mimeType: string;
  sizeBytes: number;
  uploadedAt: string;
}

export interface RepairBookingRequest {
  serviceType: RepairServiceType;
  /** Supports all speaker sizes including custom "Other" values */
  speakerSize: string;
  quantity: number;
  problemDescription: string;
  media: BookingMediaAttachment[];
  preferredDate: string; // YYYY-MM-DD (Mondays excluded)
  preferredSlotId: string;
  customerName: string;
  customerPhone: string; // 10-digit Indian mobile normalized to +91XXXXXXXXXX
  locale: Locale;
}

export interface BookingRecord extends RepairBookingRequest {
  id: string;
  bookingReference: string; // e.g. AHJ-2026-0142
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
  adminNotes?: string;
  rescheduledDate?: string;
  rescheduledSlotId?: string;
}

export interface AvailabilitySlot {
  slotId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  available: boolean;
  heldUntil?: string;
}
