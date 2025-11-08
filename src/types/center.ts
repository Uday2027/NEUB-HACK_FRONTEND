// @/types/center.ts

export interface VaccineStock {
  id: string;
  name: string;
  stock: number;
  capacity: number;
  expiredCount: number;
  damagedCount: number;
  lastUpdated: string;
  batchNumber: string;
}

export interface Metrics {
  todayAppointments: number;
  completedToday: number;
  totalCapacity: number;
  averageWaitTime: number;
}

export interface StockItem {
  id: string;
  vaccineId: string;
  vaccineName: string;
  quantity: number;
  batchNumber: string;
  expiryDate: string;
  arrivalDate: string;
  status: "good" | "damaged" | "expired";
  notes?: string;
}

export interface VaccinationRecord {
  id: string;
  citizenId: string;
  citizenName: string;
  vaccine: string;
  doseId: string;
  administeredBy: string;
  lotNumber: string;
  dateTime: string;
  verificationStatus: "pending" | "verified" | "rejected";
  otpSent: boolean;
}

export interface VaccineLot {
  id: string;
  qrCode: string;
  vaccines: {
    name: string;
    quantity: number;
    batchNumber: string;
  }[];
  timestamp: string;
  verified: boolean;
  adminHash: string;
}

export interface DemandMetric {
  vaccine: string;
  appointments: number;
  wishlist: number;
  trend: "up" | "down";
  trendValue: number;
}

export interface AdminNotification {
  id: string;
  type: "alert" | "request" | "info" | "urgent";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionRequired: boolean;
  data?: {
    vaccineType?: string;
    quantity?: number;
    centerName?: string;
  };
}

export interface StaffMember {
  id: string;
  name: string;
  role: "doctor" | "nurse" | "receptionist" | "admin";
  email: string;
  phone: string;
  department: string;
  status: "active" | "inactive" | "on_leave";
  startDate: string;
  certificationsCount: number;
  vaccinationsAdministered: number;
}

export interface RequestItem {
  vaccine: string;
  quantity: number;
  priority: "low" | "medium" | "high" | "urgent";
}

export interface Request {
  id: string;
  requestDate: string;
  status: "pending" | "approved" | "processing" | "delivered";
  items: RequestItem[];
  notes: string;
  expectedDelivery: string;
}
