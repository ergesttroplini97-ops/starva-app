// ============================================
// MOCK DATA - New Beauty Center Barby
// ============================================

import type { SalonData, Client, Booking, OperatorSchedule } from '@/types';

export const INITIAL_SALON: SalonData = {
  name: "New Beauty Center Barby",
  location: "Via Enrico dell'Acqua, 10 \u2013 Busto Arsizio (VA)",
  rating: 4.9,
  reviews: 543,
  hours: {
    monday: "CLOSED",
    tuesday: "09:00\u201319:30",
    wednesday: "09:00\u201322:00",
    thursday: "09:00\u201319:30",
    friday: "09:00\u201319:30",
    saturday: "09:00\u201318:00",
    sunday: "CLOSED"
  },
  operators: [
    { id: "antonio", name: "Antonio", rating: 5.0, specialties: ["capelli", "consulenza"] },
    { id: "mattia", name: "Mattia Starvaggi", rating: 5.0, specialties: ["barba", "taglio_uomo", "capelli"] },
    { id: "gioele", name: "Gioele Larossa", rating: 5.0, specialties: ["barba", "taglio_uomo", "capelli"] },
    { id: "luca", name: "Luca", rating: 4.9, specialties: ["barba", "capelli"] },
    { id: "andrea", name: "Andrea", rating: 5.0, specialties: ["barba", "capelli"] },
    { id: "barbara", name: "Barbara", rating: 4.8, specialties: ["viso", "depilazione", "corpo"] },
    { id: "alessandra", name: "Alessandra", rating: 4.8, specialties: ["viso", "corpo", "unghie", "capelli"] }
  ],
  services: [
    { id: "taglio_uomo", name: "Taglio uomo", duration: 45, price: 18, category: "capelli" },
    { id: "taglio_donna", name: "Taglio donna", duration: 45, price: 22, category: "capelli" },
    { id: "colore_piega_corta", name: "Colore + piega corta", duration: 120, price: 51, category: "capelli" },
    { id: "colore_piega_lunga", name: "Colore + piega lunga", duration: 150, price: 67, category: "capelli" },
    { id: "permanente", name: "Permanente piega corta", duration: 120, price: 57, category: "capelli" },
    { id: "laminazione", name: "Laminazione sopracciglia", duration: 30, price: 25, category: "viso" },
    { id: "taglio_barba", name: "Taglio barba", duration: 30, price: 10, category: "barba" },
    { id: "piega", name: "Piega capelli", duration: 45, price: 17, category: "capelli" },
    { id: "manicure", name: "Manicure Semipermanente", duration: 60, price: 25, category: "unghie" },
    { id: "trattamenti_viso", name: "Pulizia viso profonda", duration: 60, price: 45, category: "viso" },
    { id: "massaggio", name: "Massaggio Rilassante Corpo", duration: 60, price: 50, category: "corpo" },
    { id: "epilazione", name: "Epilazione Sopracciglia/Labbretto", duration: 15, price: 7, category: "depilazione" }
  ],
  packages: [
    { id: "pkg_taglio_piega", name: "Taglio + piega", services: ["taglio_donna", "piega"], discount: 3, total_price: 36 },
    { id: "pkg_barba_rasatura", name: "Taglio Capelli + Regolazione Barba", services: ["taglio_uomo", "taglio_barba"], discount: 3, total_price: 25 }
  ]
};

export const INITIAL_CLIENTS: Client[] = [
  {
    id: "cl_marco_r",
    name: "Marco Rossi",
    phone: "+39 333 123 4567",
    email: "marco.rossi@email.it",
    birthday: "1988-05-12",
    preferences: "Taglio sfumato cortissimo, usa cera opaca",
    loyaltyPoints: 45,
    totalSpent: 270,
    lastVisit: "2026-06-15",
    visitCount: 15,
    feedback: [{ date: "2026-06-15", serviceId: "taglio_uomo", rating: 5, comment: "Mattia il top!" }]
  },
  {
    id: "cl_elena_b",
    name: "Elena Bianchi",
    phone: "+39 347 987 6543",
    email: "elena.b@gmail.com",
    birthday: "1993-11-22",
    preferences: "Sotto-tono freddo per colore, piega mossa",
    loyaltyPoints: 80,
    totalSpent: 540,
    lastVisit: "2026-06-28",
    visitCount: 8,
    feedback: [{ date: "2026-06-28", serviceId: "colore_piega_lunga", rating: 5, comment: "Colore fantastico fatto da Alessandra" }]
  },
  {
    id: "cl_giuseppe_v",
    name: "Giuseppe Verdi",
    phone: "+39 328 444 5555",
    email: "peppe.verdi@outlook.com",
    birthday: "1975-02-02",
    preferences: "Modellatura barba con panno caldo",
    loyaltyPoints: 20,
    totalSpent: 110,
    lastVisit: "2026-07-02",
    visitCount: 6,
    feedback: []
  },
  {
    id: "cl_valeria_m",
    name: "Valeria Marini",
    phone: "+39 339 888 9999",
    email: "valeria.m@yahoo.it",
    birthday: "1990-08-19",
    preferences: "Smalto semipermanente nude, pelle sensibile",
    loyaltyPoints: 50,
    totalSpent: 310,
    lastVisit: "2026-07-04",
    visitCount: 10,
    feedback: [{ date: "2026-07-04", serviceId: "manicure", rating: 4, comment: "Molto precisa" }]
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "bk_001", clientId: "cl_marco_r", operatorId: "mattia", serviceId: "taglio_uomo",
    date: "2026-07-07", startTime: "10:00", endTime: "10:45", status: "confirmed",
    clientName: "Marco Rossi", clientPhone: "+39 333 123 4567", clientEmail: "marco.rossi@email.it",
    totalPrice: 18, notes: "Taglio sfumato ordinario", createdAt: "2026-07-05T14:20:00Z"
  },
  {
    id: "bk_002", clientId: "cl_giuseppe_v", operatorId: "gioele", serviceId: "taglio_barba",
    date: "2026-07-07", startTime: "11:30", endTime: "12:00", status: "confirmed",
    clientName: "Giuseppe Verdi", clientPhone: "+39 328 444 5555", clientEmail: "peppe.verdi@outlook.com",
    totalPrice: 10, notes: "Panno caldo incluso", createdAt: "2026-07-06T09:15:00Z"
  },
  {
    id: "bk_003", clientId: "cl_elena_b", operatorId: "alessandra", serviceId: "colore_piega_lunga",
    date: "2026-07-08", startTime: "15:00", endTime: "17:30", status: "confirmed",
    clientName: "Elena Bianchi", clientPhone: "+39 347 987 6543", clientEmail: "elena.b@gmail.com",
    totalPrice: 67, notes: "", createdAt: "2026-07-04T18:00:00Z"
  },
  {
    id: "bk_004", clientId: "cl_valeria_m", operatorId: "barbara", serviceId: "trattamenti_viso",
    date: "2026-07-09", startTime: "09:30", endTime: "10:30", status: "confirmed",
    clientName: "Valeria Marini", clientPhone: "+39 339 888 9999", clientEmail: "valeria.m@yahoo.it",
    totalPrice: 45, notes: "Pelle delicata", createdAt: "2026-07-06T11:00:00Z"
  },
  {
    id: "bk_hist_001", clientId: "cl_marco_r", operatorId: "mattia", serviceId: "taglio_uomo",
    date: "2026-06-15", startTime: "16:00", endTime: "16:45", status: "completed",
    clientName: "Marco Rossi", clientPhone: "+39 333 123 4567", clientEmail: "marco.rossi@email.it",
    totalPrice: 18, notes: "", createdAt: "2026-06-12T10:00:00Z"
  },
  {
    id: "bk_hist_002", clientId: "cl_giuseppe_v", operatorId: "luca", serviceId: "taglio_uomo",
    date: "2026-06-20", startTime: "11:00", endTime: "11:45", status: "no-show",
    clientName: "Giuseppe Verdi", clientPhone: "+39 328 444 5555", clientEmail: "peppe.verdi@outlook.com",
    totalPrice: 18, notes: "Non si \u00e8 presentato", createdAt: "2026-06-18T15:30:00Z"
  }
];

export const INITIAL_SCHEDULES: Record<string, OperatorSchedule> = {
  antonio: {
    tuesday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "13:00", end: "14:00" }] },
    wednesday: { status: "on", start: "09:00", end: "22:00", breaks: [{ start: "13:00", end: "14:00" }, { start: "19:30", end: "20:15" }] },
    thursday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "13:00", end: "14:00" }] },
    friday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "13:00", end: "14:00" }] },
    saturday: { status: "on", start: "09:00", end: "18:00", breaks: [{ start: "12:30", end: "13:15" }] }
  },
  mattia: {
    tuesday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "13:00", end: "14:00" }] },
    wednesday: { status: "on", start: "14:00", end: "22:00", breaks: [{ start: "18:30", end: "19:00" }] },
    thursday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "13:00", end: "14:00" }] },
    friday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "13:00", end: "14:00" }] },
    saturday: { status: "on", start: "09:00", end: "18:00", breaks: [{ start: "13:00", end: "13:30" }] }
  },
  gioele: {
    tuesday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "12:00", end: "13:00" }] },
    wednesday: { status: "on", start: "09:00", end: "17:00", breaks: [{ start: "13:00", end: "14:00" }] },
    thursday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "12:00", end: "13:00" }] },
    friday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "12:00", end: "13:00" }] },
    saturday: { status: "on", start: "09:00", end: "18:00", breaks: [{ start: "12:00", end: "12:30" }] }
  },
  luca: {
    tuesday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "14:00", end: "15:00" }] },
    wednesday: { status: "on", start: "13:00", end: "22:00", breaks: [{ start: "17:00", end: "17:30" }] },
    thursday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "14:00", end: "15:00" }] },
    friday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "14:00", end: "15:00" }] },
    saturday: { status: "on", start: "09:00", end: "18:00", breaks: [{ start: "13:30", end: "14:00" }] }
  },
  andrea: {
    tuesday: { status: "off" },
    wednesday: { status: "on", start: "09:00", end: "22:00", breaks: [{ start: "13:00", end: "14:00" }] },
    thursday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "13:00", end: "14:00" }] },
    friday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "13:00", end: "14:00" }] },
    saturday: { status: "on", start: "09:00", end: "18:00", breaks: [{ start: "13:00", end: "13:30" }] }
  },
  barbara: {
    tuesday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "13:00", end: "14:00" }] },
    wednesday: { status: "on", start: "09:00", end: "22:00", breaks: [{ start: "13:00", end: "14:00" }] },
    thursday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "13:00", end: "14:00" }] },
    friday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "13:00", end: "14:00" }] },
    saturday: { status: "off" }
  },
  alessandra: {
    tuesday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "12:30", end: "13:30" }] },
    wednesday: { status: "on", start: "12:00", end: "22:00", breaks: [{ start: "16:00", end: "16:30" }] },
    thursday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "12:30", end: "13:30" }] },
    friday: { status: "on", start: "09:00", end: "19:30", breaks: [{ start: "12:30", end: "13:30" }] },
    saturday: { status: "on", start: "09:00", end: "18:00", breaks: [{ start: "13:00", end: "13:30" }] }
  }
};

export const CATEGORY_LABELS: Record<string, string> = {
  capelli: 'Capelli',
  viso: 'Viso',
  barba: 'Barba',
  unghie: 'Unghie',
  corpo: 'Corpo',
  depilazione: 'Depilazione',
  consulenza: 'Consulenza',
  taglio_uomo: 'Taglio Uomo'
};

export const CATEGORY_COLORS: Record<string, string> = {
  capelli: '#c19a6b',
  viso: '#e8927c',
  barba: '#7cafc4',
  unghie: '#d4a5d4',
  corpo: '#8fc9a3',
  depilazione: '#f0c975',
  consulenza: '#a8a8a8',
  taglio_uomo: '#c19a6b'
};

export const ADMIN_PASSWORD = 'barby2026';
