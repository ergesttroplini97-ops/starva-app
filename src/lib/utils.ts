// ============================================
// UTILITY FUNCTIONS - Business Logic + Helpers
// ============================================

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Booking, OperatorSchedule } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const timeToMinutes = (time: string): number => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

const minutesToTime = (minutes: number): string => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
};

const getDayKey = (dateStr: string): string => {
  const date = new Date(dateStr + 'T00:00:00');
  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  return days[date.getDay()];
};

export const getAvailableTimeSlots = (
  dateStr: string,
  operatorId: string,
  serviceDuration: number,
  existingBookings: Booking[],
  operatorSchedules: Record<string, OperatorSchedule>
): string[] => {
  const dayKey = getDayKey(dateStr);
  const schedule = operatorSchedules[operatorId]?.[dayKey];

  if (!schedule || schedule.status === 'off' || !schedule.start || !schedule.end) {
    return [];
  }

  const dayStart = timeToMinutes(schedule.start);
  const dayEnd = timeToMinutes(schedule.end);
  const breaks = schedule.breaks || [];

  // Get existing bookings for this operator on this date
  const operatorBookings = existingBookings.filter(
    b => b.operatorId === operatorId && b.date === dateStr && b.status !== 'cancelled'
  );

  const occupiedSlots: { start: number; end: number }[] = operatorBookings.map(b => ({
    start: timeToMinutes(b.startTime),
    end: timeToMinutes(b.endTime)
  }));

  // Add breaks as occupied
  breaks.forEach(br => {
    occupiedSlots.push({ start: timeToMinutes(br.start), end: timeToMinutes(br.end) });
  });

  // Sort occupied slots
  occupiedSlots.sort((a, b) => a.start - b.start);

  // Generate available slots (every 30 min)
  const slots: string[] = [];
  const slotInterval = 30;

  for (let start = dayStart; start + serviceDuration <= dayEnd; start += slotInterval) {
    const end = start + serviceDuration;
    let isAvailable = true;

    for (const occ of occupiedSlots) {
      if (start < occ.end && end > occ.start) {
        isAvailable = false;
        break;
      }
    }

    if (isAvailable) {
      slots.push(minutesToTime(start));
    }
  }

  return slots;
};

export const calculateEndTime = (startTime: string, durationMinutes: number): string => {
  return minutesToTime(timeToMinutes(startTime) + durationMinutes);
};

export const formatDateItalian = (dateStr: string): string => {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
};

export const formatDateShort = (dateStr: string): string => {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
};

export const getWeekDates = (referenceDate: Date): Date[] => {
  const day = referenceDate.getDay();
  const diff = referenceDate.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(referenceDate);
  monday.setDate(diff);
  monday.setHours(0, 0, 0, 0);

  const dates: Date[] = [];
  for (let i = 0; i < 6; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    dates.push(d);
  }
  return dates;
};

export const toISODate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const getMonthName = (monthIndex: number): string => {
  const months = [
    'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
    'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'
  ];
  return months[monthIndex];
};

export interface MonthlyStats {
  totalRevenue: number;
  totalBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  noShowBookings: number;
  avgBookingValue: number;
  dailyRevenue: Record<string, number>;
  revenueByCategory: Record<string, number>;
  revenueByOperator: Record<string, number>;
  weeklyData: { week: string; revenue: number; bookings: number }[];
}

export const getMonthlyStats = (
  bookings: Booking[],
  month: number,
  year: number,
  services: { id: string; category: string }[]
): MonthlyStats => {
  const monthBookings = bookings.filter(b => {
    const d = new Date(b.date + 'T00:00:00');
    return d.getMonth() === month && d.getFullYear() === year && b.status !== 'cancelled';
  });

  const confirmedBookings = monthBookings.filter(b => b.status === 'confirmed').length;
  const completedBookings = monthBookings.filter(b => b.status === 'completed').length;
  const cancelledBookings = bookings.filter(b => {
    const d = new Date(b.date + 'T00:00:00');
    return d.getMonth() === month && d.getFullYear() === year && b.status === 'cancelled';
  }).length;
  const noShowBookings = monthBookings.filter(b => b.status === 'no-show').length;

  const totalRevenue = monthBookings.reduce((sum, b) => sum + b.totalPrice, 0);

  // Daily revenue
  const dailyRevenue: Record<string, number> = {};
  monthBookings.forEach(b => {
    dailyRevenue[b.date] = (dailyRevenue[b.date] || 0) + b.totalPrice;
  });

  // Revenue by category
  const revenueByCategory: Record<string, number> = {};
  monthBookings.forEach(b => {
    const service = services.find(s => s.id === b.serviceId);
    const cat = service?.category || 'altro';
    revenueByCategory[cat] = (revenueByCategory[cat] || 0) + b.totalPrice;
  });

  // Revenue by operator
  const revenueByOperator: Record<string, number> = {};
  monthBookings.forEach(b => {
    revenueByOperator[b.operatorId] = (revenueByOperator[b.operatorId] || 0) + b.totalPrice;
  });

  // Weekly data
  const weeklyMap: Record<string, { revenue: number; bookings: number }> = {};
  monthBookings.forEach(b => {
    const d = new Date(b.date + 'T00:00:00');
    const weekStart = new Date(d);
    weekStart.setDate(d.getDate() - d.getDay() + 1);
    const weekKey = weekStart.toISOString().split('T')[0];
    if (!weeklyMap[weekKey]) weeklyMap[weekKey] = { revenue: 0, bookings: 0 };
    weeklyMap[weekKey].revenue += b.totalPrice;
    weeklyMap[weekKey].bookings += 1;
  });
  const weeklyData = Object.entries(weeklyMap)
    .map(([week, data]) => ({ week, ...data }))
    .sort((a, b) => a.week.localeCompare(b.week));

  return {
    totalRevenue,
    totalBookings: monthBookings.length,
    confirmedBookings,
    completedBookings,
    cancelledBookings,
    noShowBookings,
    avgBookingValue: monthBookings.length > 0 ? Math.round(totalRevenue / monthBookings.length) : 0,
    dailyRevenue,
    revenueByCategory,
    revenueByOperator,
    weeklyData
  };
};

export const exportToCSV = (bookings: Booking[], filename = 'prenotazioni.csv'): void => {
  const headers = ['ID', 'Data', 'Ora Inizio', 'Ora Fine', 'Cliente', 'Telefono', 'Email', 'Operatore', 'Servizio', 'Prezzo', 'Stato', 'Note', 'Creata il'];
  const rows = bookings.map(b => [
    b.id,
    b.date,
    b.startTime,
    b.endTime,
    b.clientName,
    b.clientPhone,
    b.clientEmail,
    b.operatorId,
    b.serviceId,
    b.totalPrice.toString(),
    b.status,
    b.notes,
    b.createdAt
  ]);

  const csv = [headers, ...rows]
    .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(';'))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const generateBookingId = (): string => {
  return 'bk_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
};

export const generateClientId = (): string => {
  return 'cl_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
};
