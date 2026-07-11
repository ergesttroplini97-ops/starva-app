// ============================================
// CALENDAR VIEW - Weekly Interactive Calendar (FIXED)
// ============================================

import React, { useState, useMemo } from 'react';
import type { Booking, Operator, Service } from '@/types';
import { getWeekDates, toISODate, formatDateShort, formatDateItalian } from '@/lib/utils';
import { CATEGORY_COLORS } from '@/lib/data';
import { Avatar } from '@/components/Avatar';

interface CalendarViewProps {
  salon: { operators: Operator[]; services: Service[] };
  bookings: Booking[];
  operatorSchedules?: Record<string, Record<string, { status: string; start?: string; end?: string; breaks?: { start: string; end: string }[] }>>;
  onSlotClick: (date: string, operatorId: string) => void;
}

const START_HOUR = 8;
const END_HOUR = 22;
const HOUR_HEIGHT = 48; // pixels per hour
const TOTAL_HEIGHT = (END_HOUR - START_HOUR) * HOUR_HEIGHT;

const timeToMinutes = (time: string): number => {
  const [h, m] = time.split(':').map(Number);
  return (h - START_HOUR) * 60 + m;
};

export const CalendarView: React.FC<CalendarViewProps> = ({
  salon,
  bookings,
  onSlotClick
}) => {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedOperatorFilter, setSelectedOperatorFilter] = useState<string>('all');

  const weekDates = useMemo(() => getWeekDates(currentWeek), [currentWeek]);
  const dayNames = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];

  const navigateWeek = (direction: number) => {
    const newDate = new Date(currentWeek);
    newDate.setDate(newDate.getDate() + direction * 7);
    setCurrentWeek(newDate);
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'confirmed': return '#c19a6b';
      case 'completed': return '#8fc9a3';
      case 'no-show': return '#ef4444';
      default: return '#666';
    }
  };

  const getStatusLabel = (status: string): string => {
    switch (status) {
      case 'confirmed': return 'Confermata';
      case 'completed': return 'Completata';
      case 'no-show': return 'No Show';
      default: return status;
    }
  };

  // Get bookings for each day column
  const getDayBookings = (date: string): Booking[] => {
    if (selectedOperatorFilter === 'all') {
      return bookings.filter(b => b.date === date && b.status !== 'cancelled');
    }
    return bookings.filter(b => b.date === date && b.operatorId === selectedOperatorFilter && b.status !== 'cancelled');
  };

  return (
    <div className="py-6 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#333333]">Calendario Settimanale</h2>
          <p className="text-sm text-[#666666] mt-0.5">
            {formatDateShort(toISODate(weekDates[0]))} &mdash; {formatDateShort(toISODate(weekDates[5]))}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => navigateWeek(-1)} className="p-2 rounded-xl border border-[#ede0d0] hover:border-[#c19a6b] hover:text-[#c19a6b] transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button onClick={() => setCurrentWeek(new Date())} className="px-3 py-2 rounded-xl border border-[#ede0d0] text-sm font-medium text-[#333333] hover:border-[#c19a6b] hover:text-[#c19a6b] transition-all">
            Oggi
          </button>
          <button onClick={() => navigateWeek(1)} className="p-2 rounded-xl border border-[#ede0d0] hover:border-[#c19a6b] hover:text-[#c19a6b] transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Operator Filter */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
        <button onClick={() => setSelectedOperatorFilter('all')} className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${selectedOperatorFilter === 'all' ? 'bg-[#c19a6b] text-white shadow-sm' : 'bg-white text-[#666666] border border-[#ede0d0] hover:border-[#c19a6b]'}`}>
          Tutti
        </button>
        {salon.operators.map(op => (
          <button key={op.id} onClick={() => setSelectedOperatorFilter(op.id)} className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${selectedOperatorFilter === op.id ? 'bg-[#c19a6b] text-white shadow-sm' : 'bg-white text-[#666666] border border-[#ede0d0] hover:border-[#c19a6b]'}`}>
            <Avatar name={op.name} size={20} />
            <span className="hidden sm:inline">{op.name.split(' ')[0]}</span>
          </button>
        ))}
      </div>

      {/* Calendar */}
      <div className="overflow-x-auto">
        <div className="min-w-[750px]">
          {/* Day Headers */}
          <div className="grid grid-cols-[56px_1fr_1fr_1fr_1fr_1fr_1fr] gap-px mb-px">
            <div className="text-center text-xs text-[#999] font-medium py-2">ORA</div>
            {weekDates.map((date, i) => {
              const iso = toISODate(date);
              const isToday = iso === toISODate(new Date());
              return (
                <div key={i} className={`text-center py-2 rounded-t-lg text-sm font-medium ${isToday ? 'bg-[#c19a6b] text-white' : 'bg-white text-[#333333]'}`}>
                  <div className="text-[10px] uppercase opacity-70">{dayNames[i]}</div>
                  <div>{date.getDate()}</div>
                </div>
              );
            })}
          </div>

          {/* Time Grid with Bookings Overlay */}
          <div className="grid grid-cols-[56px_1fr_1fr_1fr_1fr_1fr_1fr] gap-px bg-[#ede0d0]/50">
            {/* Time labels column */}
            <div className="bg-[#f9f5f0] relative" style={{ height: TOTAL_HEIGHT }}>
              {Array.from({ length: END_HOUR - START_HOUR }, (_, i) => (
                <div key={i} className="absolute right-1 text-[10px] text-[#999]" style={{ top: i * HOUR_HEIGHT - 6 }}>
                  {String(i + START_HOUR).padStart(2, '0')}:00
                </div>
              ))}
            </div>

            {/* Day columns */}
            {weekDates.map((date, dayIndex) => {
              const iso = toISODate(date);
              const isToday = iso === toISODate(new Date());
              const dayBookings = getDayBookings(iso);

              return (
                <div
                  key={dayIndex}
                  className={`relative ${isToday ? 'bg-[#fef8f3]' : 'bg-white'}`}
                  style={{ height: TOTAL_HEIGHT }}
                >
                  {/* Hour lines */}
                  {Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => (
                    <div
                      key={i}
                      className="absolute left-0 right-0 border-t border-[#ede0d0]/30"
                      style={{ top: i * HOUR_HEIGHT }}
                    />
                  ))}

                  {/* Bookings as overlays */}
                  {dayBookings.map(booking => {
                    const startMin = timeToMinutes(booking.startTime);
                    const endMin = timeToMinutes(booking.endTime);
                    const top = (startMin / 60) * HOUR_HEIGHT;
                    const height = Math.max(((endMin - startMin) / 60) * HOUR_HEIGHT, 24);
                    const op = salon.operators.find(o => o.id === booking.operatorId);
                    const service = salon.services.find(s => s.id === booking.serviceId);
                    const color = getStatusColor(booking.status);

                    return (
                      <div
                        key={booking.id}
                        className="absolute left-0.5 right-0.5 rounded-md overflow-hidden cursor-pointer hover:brightness-110 transition-all shadow-sm"
                        style={{
                          top,
                          height,
                          backgroundColor: color,
                          zIndex: 10
                        }}
                        title={`${booking.clientName} - ${service?.name} (${booking.startTime}-${booking.endTime})`}
                      >
                        <div className="px-1.5 py-0.5 text-white text-[10px] leading-tight">
                          <div className="font-bold truncate">{booking.clientName}</div>
                          {height > 30 && <div className="truncate opacity-90">{service?.name}</div>}
                          {height > 40 && (
                            <div className="flex items-center gap-1 mt-0.5">
                              <span className="opacity-75">{booking.startTime}-{booking.endTime}</span>
                              {selectedOperatorFilter === 'all' && op && (
                                <span className="ml-auto font-semibold opacity-90">{op.name.split(' ')[0]}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {/* Clickable overlay for empty slots */}
                  {Array.from({ length: END_HOUR - START_HOUR }, (_, i) => (
                      <div
                        key={i}
                        className="absolute left-0 right-0 cursor-pointer hover:bg-[#c19a6b]/5 transition-colors"
                        style={{ top: i * HOUR_HEIGHT, height: HOUR_HEIGHT }}
                        onClick={() => {
                          if (selectedOperatorFilter !== 'all') {
                            onSlotClick(iso, selectedOperatorFilter);
                          }
                        }}
                      />
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Booking Details List */}
      <div className="mt-6 space-y-3">
        {weekDates.map(date => {
          const iso = toISODate(date);
          const dayBookings = getDayBookings(iso).sort((a, b) => a.startTime.localeCompare(b.startTime));
          if (dayBookings.length === 0) return null;

          return (
            <div key={iso} className="bg-white rounded-xl border border-[#ede0d0] p-4">
              <h3 className="text-sm font-bold text-[#333333] mb-3">{formatDateItalian(iso)}</h3>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {dayBookings.map(booking => {
                  const op = salon.operators.find(o => o.id === booking.operatorId);
                  const service = salon.services.find(s => s.id === booking.serviceId);
                  const catColor = CATEGORY_COLORS[service?.category || 'capelli'];
                  const statusColor = getStatusColor(booking.status);

                  return (
                    <div key={booking.id} className="flex items-start gap-3 p-3 rounded-xl border border-[#ede0d0] hover:border-[#c19a6b]/50 transition-all">
                      <div className="w-1 self-stretch rounded-full" style={{ backgroundColor: catColor }} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#333333] text-sm">{booking.startTime}</span>
                          <span className="text-[9px] px-1.5 py-0.5 rounded-full text-white" style={{ backgroundColor: statusColor }}>
                            {getStatusLabel(booking.status)}
                          </span>
                        </div>
                        <p className="text-sm text-[#333333] truncate font-medium">{booking.clientName}</p>
                        <p className="text-xs text-[#666666]">{service?.name}</p>
                        <div className="flex items-center gap-1.5 mt-1">
                          {op && <Avatar name={op.name} size={16} />}
                          <span className="text-[10px] text-[#666666]">{op?.name.split(' ')[0]}</span>
                          <span className="text-[#c19a6b] font-bold text-xs ml-auto">&euro;{booking.totalPrice}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* No bookings message */}
      {weekDates.every(date => {
        const iso = toISODate(date);
        return getDayBookings(iso).length === 0;
      }) && (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-full bg-[#f9f5f0] flex items-center justify-center mx-auto mb-3">
            <svg className="w-8 h-8 text-[#c19a6b]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-[#666666] text-sm">Nessuna prenotazione questa settimana</p>
          {selectedOperatorFilter !== 'all' && (
            <p className="text-[#999] text-xs mt-1">Clicca su uno slot per prenotare</p>
          )}
        </div>
      )}

      {/* Legend */}
      <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#666666]">
        <span className="font-medium">Stato:</span>
        {[
          { color: '#c19a6b', label: 'Confermata' },
          { color: '#8fc9a3', label: 'Completata' },
          { color: '#ef4444', label: 'No Show' },
        ].map(item => (
          <span key={item.label} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
};

export default CalendarView;
