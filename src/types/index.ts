// ============================================
// TYPES - New Beauty Center Barby
// ============================================

export interface Operator {
  id: string;
  name: string;
  rating: number;
  specialties: string[];
}

export interface Service {
  id: string;
  name: string;
  duration: number;
  price: number;
  category: string;
}

export interface Package {
  id: string;
  name: string;
  services: string[];
  discount: number;
  total_price: number;
}

export interface SalonData {
  name: string;
  location: string;
  rating: number;
  reviews: number;
  hours: Record<string, string>;
  operators: Operator[];
  services: Service[];
  packages: Package[];
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  birthday: string;
  preferences: string;
  loyaltyPoints: number;
  totalSpent: number;
  lastVisit: string;
  visitCount: number;
  feedback: Feedback[];
}

export interface Feedback {
  date: string;
  serviceId: string;
  rating: number;
  comment: string;
}

export type BookingStatus = 'confirmed' | 'completed' | 'cancelled' | 'no-show';

export interface Booking {
  id: string;
  clientId: string;
  operatorId: string;
  serviceId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  status: BookingStatus;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  totalPrice: number;
  notes: string;
  createdAt: string;
}

export interface DaySchedule {
  status: 'on' | 'off' | string;
  start?: string;
  end?: string;
  breaks?: { start: string; end: string }[];
}

export type OperatorSchedule = Record<string, DaySchedule>;

// Client tabs
export type ClientTab = 'prenota' | 'profilo' | 'promozioni';
// Owner professional tabs
export type OwnerTab = 'panoramica' | 'clienti' | 'calendario' | 'dipendenti';
export type AppTab = ClientTab | OwnerTab;

export interface AppState {
  salon: SalonData;
  clients: Client[];
  bookings: Booking[];
  operatorSchedules: Record<string, OperatorSchedule>;
  activeTab: AppTab;
  isAdminLoggedIn: boolean;
}
