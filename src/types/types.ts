// types.ts - Centralized type definitions for the vaccine management system

import { type LucideIcon } from "lucide-react";

// ============= Vaccine Related Types =============

export interface VaccineRecord {
  id: number;
  name: string;
  dose: string;
  date: string;
  doseId: string;
  provider?: string;
  lotNumber?: string;
}

export interface UpcomingVaccine extends VaccineRecord {
  dueDate: string;
  status?: "scheduled" | "pending" | "confirmed";
  center?: string;
  time?: string;
}

export interface DueVaccine {
  id: number;
  name: string;
  dose: string;
  dueDate: string;
  recommendedDoseId: string;
}

export interface WishlistVaccine {
  id: number;
  name: string;
  dose: string;
  center?: string;
  notifyWhenAvailable: boolean;
}

export interface AvailableVaccine {
  id: number;
  name: string;
  doses: string[];
  suggestedDoseIds: string[];
}

// ============= User Related Types =============

export interface UserData {
  name: string;
  id: string;
  email: string;
  phone: string;
  dob?: string;
  completedVaccines: VaccineRecord[];
  upcomingVaccines: UpcomingVaccine[];
  dueVaccines: DueVaccine[];
  wishlist: WishlistVaccine[];
}

// ============= Vaccination Center Types =============

export interface Coordinates {
  x: number;
  y: number;
  z: number;
}

export interface VaccinationCenter {
  id: number;
  name: string;
  address: string;
  distance: number;
  capacity: number;
  currentLoad: number;
  availableSlots: string[];
  vaccines: string[];
  coordinates: Coordinates;
}

// ============= Notification Types =============

export interface Notification {
  id: number;
  type: "reminder" | "wishlist" | "confirmation" | "due" | "alert";
  title: string;
  message: string;
  date: string;
  read: boolean;
  icon: LucideIcon;
}

export interface NotificationSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  reminderTiming: "1day" | "3days" | "1week";
  wishlistAlerts: boolean;
  dueReminders: boolean;
}

export interface AppointmentReminder {
  id: number;
  vaccine: string;
  date: string;
  time: string;
  center: string;
  daysUntil: number;
  reminderSent: boolean;
}

// ============= OCR and Upload Types =============

export interface OCRVaccineData {
  vaccineName: string;
  dose: string;
  date: string;
  doseId: string;
  provider: string;
  lotNumber: string;
}

export interface OCRResult {
  success: boolean;
  data: OCRVaccineData[];
  error?: string;
}

// ============= Certificate Types =============

export interface CertificateData {
  userId: string;
  name: string;
  dob: string;
  vaccinations: VaccineRecord[];
  issueDate: string;
  qrCode: string;
}

// ============= Three.js and Animation Types =============

export interface MarkerData {
  pin: THREE.Mesh;
  sphere: THREE.Mesh;
  ring: THREE.Mesh;
  center: VaccinationCenter;
}

// ============= Form and Component State Types =============

export interface VaccineApplicationForm {
  selectedVaccine: string;
  selectedDose: string;
  suggestedDoseId: string;
  preferredDate: string;
}

export interface FileUploadState {
  selectedFile: File | null;
  preview: string | null;
  processing: boolean;
  ocrResults: OCRResult | null;
  imported: boolean;
}

// ============= Navigation Types =============

export interface NavLink {
  href: string;
  label: string;
  icon?: React.ComponentType;
}

export interface NavbarContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

// ============= Utility Types =============

export type TabValue =
  | "overview"
  | "completed"
  | "upcoming"
  | "due"
  | "wishlist";

export type SortOption = "distance" | "capacity" | "availability";

export type CapacityLevel = "low" | "medium" | "high";

// ============= Helper Type Guards =============

export const isVaccineRecord = (obj: any): obj is VaccineRecord => {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.id === "number" &&
    typeof obj.name === "string" &&
    typeof obj.dose === "string" &&
    typeof obj.date === "string" &&
    typeof obj.doseId === "string"
  );
};

export const isOCRResult = (obj: any): obj is OCRResult => {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.success === "boolean" &&
    Array.isArray(obj.data)
  );
};
