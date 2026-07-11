// ============================================
// OWNER CALENDAR - Professional Interactive Calendar
// ============================================

import React, { useState, useMemo } from 'react';
import type { Booking, Operator, Service } from '@/types';
import { toISODate, formatDateItalian, getWeekDates } from '@/lib/utils';
import { Avatar } from '@/components/Avatar';

interface OwnerCalendarProps {
  salon: { operators: Operator[]; services: Service[] };
  bookings: Booking[];
  operatorSchedules: Record<string, Record<string, { status: string; start?: string; end?: string; breaks?: { start: string; end: string }[] }>>;
  onUpdateBookingStatus: (id: string, status: Booking['status']) => void;
  onDeleteBooking: (id: string) => void;
}

const START_HOUR = 8;
const END_HOUR = 22;
const HOUR_HEIGHT = 56;
const TOTAL_HEIGHT = (END_HOUR - START_HOUR) * HOUR_HEIGHT;


const timeToY = (time: string): number => {
  const [h, m] = time.split(':').map(Number);
  return ((h - START_HOUR) * 60 + m) / 60 * HOUR_HEIGHT;
};





export const OwnerCalendar: React.FC<OwnerCalendarProps> = ({
  salon,
  bookings,
  operatorSchedules,
  onUpdateBookingStatus,
  onDeleteBooking
}) => {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedOperatorFilter, setSelectedOperatorFilter] = useState<string>('all');

  const weekDates = useMemo(() => getWeekDates(currentWeek), [currentWeek]);
  const dayNames = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];

  const navigateWeek = (dir: number) => {
    const d = new Date(currentWeek);
    d.setDate(d.getDate() + dir * 7);
    setCurrentWeek(d);
  };

  const getDayBookings = (date: string): Booking[] => {
    let list = bookings.filter(b => b.date === date && b.status !== 'cancelled');
    if (selectedOperatorFilter !== 'all') {
      list = list.filter(b => b.operatorId === selectedOperatorFilter);
    }
    return list.sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  const getStatusColor = (s: string) => {
    switch (s) {
      case 'confirmed': return { bg: 'bg-[#c19a6b]', text: 'text-white', label: 'Confermata' };
      case 'completed': return { bg: 'bg-[#8fc9a3]', text: 'text-white', label: 'Completata' };
      case 'no-show': return { bg: 'bg-red-400', text: 'text-white', label: 'No Show' };
      default: return { bg: 'bg-gray-400', text: 'text-white', label: s };
    }
  };

  // Get operator schedule for a day
  const getOperatorDaySchedule = (opId: string, dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const dayKey = days[date.getDay()];
    return operatorSchedules[opId]?.[dayKey];
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-[#333333]">Calendario</h2>
          <p className="text-sm text-[#666666]">
            {formatDateShort(toISODate(weekDates[0]))} &mdash; {formatDateShort(toISODate(weekDates[5]))}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => navigateWeek(-1)} className="p-2 rounded-xl border border-[#ede0d0] hover:border-[#c19a6b]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button onClick={() => setCurrentWeek(new Date())} className="px-3 py-2 rounded-xl border border-[#ede0d0] text-sm font-medium">Oggi</button>
          <button onClick={() => navigateWeek(1)} className="p-2 rounded-xl border border-[#ede0d0] hover:border-[#c19a6b]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      {/* Operator Filter */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        <button onClick={() => setSelectedOperatorFilter('all')}
          className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${selectedOperatorFilter === 'all' ? 'bg-[#c19a6b] text-white' : 'bg-white text-[#666666] border border-[#ede0d0]'}`}>
          Tutti i dipendenti
        </button>
        {salon.operators.map(op => (
          <button key={op.id} onClick={() => setSelectedOperatorFilter(op.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${selectedOperatorFilter === op.id ? 'bg-[#c19a6b] text-white' : 'bg-white text-[#666666] border border-[#ede0d0]'}`}>
            <Avatar name={op.name} size={20} />
            {op.name.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Day headers */}
          <div className="grid grid-cols-[56px_1fr_1fr_1fr_1fr_1fr_1fr] gap-px mb-px">
            <div />
            {weekDates.map((date, i) => {
              const iso = toISODate(date);
              const isToday = iso === toISODate(new Date());
              const count = getDayBookings(iso).length;
              return (
                <div key={i} className={`text-center py-2 rounded-t-lg ${isToday ? 'bg-[#c19a6b] text-white' : 'bg-white text-[#333333]'}`}>
                  <div className="text-[10px] uppercase opacity-70">{dayNames[i]}</div>
                  <div className="text-sm font-bold">{date.getDate()}</div>
                  {count > 0 && <div className="text-[9px] opacity-70">{count} app.</div>}
                </div>
              );
            })}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-[56px_1fr_1fr_1fr_1fr_1fr_1fr] gap-px bg-[#ede0d0]/30">
            {/* Time column */}
            <div className="bg-[#f9f5f0] relative" style={{ height: TOTAL_HEIGHT }}>
              {Array.from({ length: END_HOUR - START_HOUR }, (_, i) => (
                <div key={i} className="absolute right-1 text-[10px] text-[#999]" style={{ top: i * HOUR_HEIGHT - 6 }}>
                  {String(i + START_HOUR).padStart(2, '0')}:00
                </div>
              ))}
            </div>

            {/* Day columns */}
            {weekDates.map((date, dayIdx) => {
              const iso = toISODate(date);
              const isToday = iso === toISODate(new Date());
              const dayBookings = getDayBookings(iso);

              // Get work hours overlay for each operator
              const workHourOverlays: { opId: string; start: number; end: number; color: string }[] = [];
              if (selectedOperatorFilter === 'all') {
                salon.operators.forEach((op, idx) => {
                  const sched = getOperatorDaySchedule(op.id, iso);
                  if (sched && sched.status === 'on' && sched.start && sched.end) {
                    workHourOverlays.push({
                      opId: op.id,
                      start: timeToY(sched.start),
                      end: timeToY(sched.end),
                      color: ['#c19a6b20', '#7cafc420', '#8fc9a320', '#e8927c20', '#d4a5d420', '#f0c97520', '#a8a8a820'][idx % 7]
                    });
                  }
                });
              } else {
                const sched = getOperatorDaySchedule(selectedOperatorFilter, iso);
                if (sched && sched.status === 'on' && sched.start && sched.end) {
                  workHourOverlays.push({
                    opId: selectedOperatorFilter,
                    start: timeToY(sched.start),
                    end: timeToY(sched.end),
                    color: '#c19a6b15'
                  });
                }
              }

              return (
                <div key={dayIdx} className={`relative ${isToday ? 'bg-[#fef8f3]' : 'bg-white'}`} style={{ height: TOTAL_HEIGHT }}>
                  {/* Hour lines */}
                  {Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => (
                    <div key={i} className="absolute left-0 right-0 border-t border-[#ede0d0]/30" style={{ top: i * HOUR_HEIGHT }} />
                  ))}

                  {/* Work hours background */}
                  {workHourOverlays.map((w, i) => (
                    <div key={i} className="absolute left-0 right-0" style={{ top: w.start, height: w.end - w.start, backgroundColor: w.color }} />
                  ))}

                  {/* Booking blocks */}
                  {dayBookings.map(b => {
                    const top = timeToY(b.startTime);
                    const bottom = timeToY(b.endTime);
                    const height = Math.max(bottom - top, 28);
                    const op = salon.operators.find(o => o.id === b.operatorId);
                    const svc = salon.services.find(s => s.id === b.serviceId);
                    const status = getStatusColor(b.status);

                    return (
                      <div
                        key={b.id}
                        onClick={() => { setSelectedBooking(b); setShowBookingModal(true); }}
                        className={`absolute left-0.5 right-0.5 rounded-lg overflow-hidden cursor-pointer hover:brightness-110 transition-all shadow-sm ${status.bg}`}
                        style={{ top, height, zIndex: 10 }}
                      >
                        <div className="px-1.5 py-0.5 text-white leading-tight">
                          <div className="font-bold text-[11px] truncate">{b.clientName}</div>
                          {height > 32 && <div className="text-[10px] opacity-90 truncate">{svc?.name}</div>}
                          {height > 42 && (
                            <div className="flex items-center justify-between mt-0.5">
                              <span className="text-[9px] opacity-75">{b.startTime}-{b.endTime}</span>
                              {selectedOperatorFilter === 'all' && op && (
                                <span className="text-[9px] font-semibold opacity-90">{op.name.split(' ')[0]}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-[#666666]">
        <span className="font-medium">Stato:</span>
        {[
          { color: '#c19a6b', label: 'Confermata' },
          { color: '#8fc9a3', label: 'Completata' },
          { color: '#f87171', label: 'No Show' },
        ].map(item => (
          <span key={item.label} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
            {item.label}
          </span>
        ))}
        <span className="text-[#999] ml-4">Sfondo colorato = orario lavorativo del dipendente</span>
      </div>

      {/* Booking Detail Modal */}
      {showBookingModal && selectedBooking && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowBookingModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <button onClick={() => setShowBookingModal(false)} className="absolute top-4 right-4 text-[#666666] hover:text-[#333333]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <h3 className="text-lg font-bold text-[#333333] mb-4">Dettaglio Prenotazione</h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-[#666666]">Cliente</span><span className="font-medium text-[#333333]">{selectedBooking.clientName}</span></div>
              <div className="flex justify-between"><span className="text-[#666666]">Telefono</span><span className="font-medium">{selectedBooking.clientPhone}</span></div>
              <div className="flex justify-between"><span className="text-[#666666]">Servizio</span><span className="font-medium">{salon.services.find(s => s.id === selectedBooking.serviceId)?.name}</span></div>
              <div className="flex justify-between"><span className="text-[#666666]">Operatore</span><span className="font-medium">{salon.operators.find(o => o.id === selectedBooking.operatorId)?.name}</span></div>
              <div className="flex justify-between"><span className="text-[#666666]">Data</span><span className="font-medium">{formatDateItalian(selectedBooking.date)}</span></div>
              <div className="flex justify-between"><span className="text-[#666666]">Orario</span><span className="font-medium">{selectedBooking.startTime} - {selectedBooking.endTime}</span></div>
              <div className="flex justify-between"><span className="text-[#666666]">Prezzo</span><span className="font-bold text-[#c19a6b]">&euro;{selectedBooking.totalPrice}</span></div>
              <div className="flex justify-between items-center">
                <span className="text-[#666666]">Stato</span>
                <span className={`text-xs px-2 py-0.5 rounded-full text-white ${getStatusColor(selectedBooking.status).bg}`}>
                  {getStatusColor(selectedBooking.status).label}
                </span>
              </div>
              {selectedBooking.notes && (
                <div className="bg-[#f9f5f0] rounded-lg p-2 text-xs text-[#666666]"><strong>Note:</strong> {selectedBooking.notes}</div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-5">
              {selectedBooking.status === 'confirmed' && (
                <>
                  <button onClick={() => { onUpdateBookingStatus(selectedBooking.id, 'completed'); setShowBookingModal(false); }}
                    className="flex-1 py-2.5 rounded-xl bg-[#8fc9a3] hover:bg-[#6ab889] text-white font-semibold text-sm transition-all">
                    Completata
                  </button>
                  <button onClick={() => { onUpdateBookingStatus(selectedBooking.id, 'no-show'); setShowBookingModal(false); }}
                    className="flex-1 py-2.5 rounded-xl bg-red-400 hover:bg-red-500 text-white font-semibold text-sm transition-all">
                    No Show
                  </button>
                </>
              )}
              <button onClick={() => { if (confirm('Eliminare questa prenotazione?')) { onDeleteBooking(selectedBooking.id); setShowBookingModal(false); } }}
                className="px-4 py-2.5 rounded-xl border border-red-300 text-red-500 hover:bg-red-50 font-semibold text-sm transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function formatDateShort(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
}

export default OwnerCalendar;
