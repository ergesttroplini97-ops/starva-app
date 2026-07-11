// ============================================
// OWNER STAFF - Employee Management
// ============================================

import React, { useState } from 'react';
import type { Operator, Booking } from '@/types';
import { Avatar } from '@/components/Avatar';
import { CATEGORY_LABELS } from '@/lib/data';

interface OwnerStaffProps {
  operators: Operator[];
  bookings: Booking[];
  operatorSchedules: Record<string, Record<string, { status: string; start?: string; end?: string; breaks?: { start: string; end: string }[] }>>;
}

const DAYS = [
  { key: 'monday', label: 'Luned\u00ec' },
  { key: 'tuesday', label: 'Marted\u00ec' },
  { key: 'wednesday', label: 'Mercoled\u00ec' },
  { key: 'thursday', label: 'Gioved\u00ec' },
  { key: 'friday', label: 'Venerd\u00ec' },
  { key: 'saturday', label: 'Sabato' },
  { key: 'sunday', label: 'Domenica' },
];

export const OwnerStaff: React.FC<OwnerStaffProps> = ({ operators, bookings, operatorSchedules }) => {
  const [selectedOp, setSelectedOp] = useState<Operator | null>(null);

  const getOperatorStats = (opId: string) => {
    const opBookings = bookings.filter(b => b.operatorId === opId && b.status !== 'cancelled');
    const revenue = opBookings.reduce((s, b) => s + b.totalPrice, 0);
    const today = new Date().toISOString().split('T')[0];
    const todayCount = opBookings.filter(b => b.date === today).length;
    return { totalBookings: opBookings.length, revenue, todayCount };
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      confirmed: 'bg-[#c19a6b]/10 text-[#c19a6b]',
      completed: 'bg-[#8fc9a3]/10 text-[#8fc9a3]',
      cancelled: 'bg-red-100 text-red-500',
      'no-show': 'bg-red-50 text-red-400'
    };
    const labels: Record<string, string> = { confirmed: 'Confermata', completed: 'Completata', cancelled: 'Cancellata', 'no-show': 'No Show' };
    return <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${styles[status] || ''}`}>{labels[status] || status}</span>;
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4">
      {!selectedOp ? (
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h2 className="text-2xl font-bold text-[#333333]">Gestione Dipendenti</h2>
            <p className="text-sm text-[#666666]">{operators.length} operatori attivi</p>
          </div>

          {/* Staff Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {operators.map(op => {
              const stats = getOperatorStats(op.id);
              const sched = operatorSchedules[op.id];
              return (
                <div
                  key={op.id}
                  onClick={() => setSelectedOp(op)}
                  className="bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm hover:border-[#c19a6b] hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <Avatar name={op.name} size={52} />
                    <div className="flex-1">
                      <h3 className="font-bold text-[#333333]">{op.name}</h3>
                      <div className="flex items-center gap-1 mt-0.5">
                        <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-xs text-[#666666]">{op.rating}</span>
                      </div>
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {op.specialties.map(sp => (
                          <span key={sp} className="text-[10px] px-2 py-0.5 bg-[#f9f5f0] rounded-full text-[#666666]">{CATEGORY_LABELS[sp] || sp}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-[#ede0d0]">
                    <div className="text-center">
                      <p className="text-[10px] text-[#666666]">Prenotazioni</p>
                      <p className="text-lg font-bold text-[#333333]">{stats.totalBookings}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] text-[#666666]">Fatturato</p>
                      <p className="text-lg font-bold text-[#c19a6b]">&euro;{stats.revenue}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] text-[#666666]">Oggi</p>
                      <p className="text-lg font-bold text-[#333333]">{stats.todayCount}</p>
                    </div>
                  </div>

                  {/* Mini schedule preview */}
                  <div className="mt-3 flex gap-1 flex-wrap">
                    {DAYS.slice(1, 6).map(d => {
                      const daySched = sched?.[d.key];
                      const isOn = daySched?.status === 'on';
                      return (
                        <span key={d.key} className={`text-[9px] px-1.5 py-0.5 rounded ${isOn ? 'bg-[#8fc9a3]/10 text-[#8fc9a3]' : 'bg-gray-100 text-gray-400'}`}>
                          {d.label.substring(0, 3)}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Employee Detail */
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setSelectedOp(null)} className="text-[#666666] hover:text-[#c19a6b]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h2 className="text-2xl font-bold text-[#333333]">Profilo Dipendente</h2>
          </div>

          {/* Profile Card */}
          <div className="bg-white rounded-xl border border-[#ede0d0] p-6 shadow-sm">
            <div className="flex items-start gap-5">
              <Avatar name={selectedOp.name} size={72} />
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-[#333333]">{selectedOp.name}</h3>
                <div className="flex items-center gap-1 mt-1">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  <span className="text-sm font-medium text-[#333333]">{selectedOp.rating}</span>
                </div>
                <div className="flex gap-2 mt-3 flex-wrap">
                  {selectedOp.specialties.map(sp => (
                    <span key={sp} className="text-xs px-3 py-1 bg-[#c19a6b]/10 text-[#c19a6b] rounded-full font-medium">{CATEGORY_LABELS[sp] || sp}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Weekly Schedule */}
          <div className="bg-white rounded-xl border border-[#ede0d0] p-6 shadow-sm">
            <h3 className="font-bold text-[#333333] mb-4">Orario Settimanale</h3>
            <div className="space-y-2">
              {DAYS.map(d => {
                const sched = operatorSchedules[selectedOp.id]?.[d.key];
                const isOn = sched?.status === 'on';
                return (
                  <div key={d.key} className="flex items-center gap-4 p-3 rounded-lg hover:bg-[#f9f5f0] transition-colors">
                    <div className="w-24 text-sm font-medium text-[#333333]">{d.label}</div>
                    <div className="flex-1">
                      {isOn ? (
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-[#8fc9a3] font-medium">Lavoro</span>
                          <span className="text-sm text-[#333333]">{sched?.start} - {sched?.end}</span>
                          {sched?.breaks && sched.breaks.length > 0 && (
                            <span className="text-[10px] text-[#999]">
                              Pausa: {sched.breaks.map(b => `${b.start}-${b.end}`).join(', ')}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-sm text-[#999]">Riposo</span>
                      )}
                    </div>
                    <div className={`w-2.5 h-2.5 rounded-full ${isOn ? 'bg-[#8fc9a3]' : 'bg-gray-300'}`} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="bg-white rounded-xl border border-[#ede0d0] p-6 shadow-sm">
            <h3 className="font-bold text-[#333333] mb-4">Prenotazioni Recenti</h3>
            {bookings.filter(b => b.operatorId === selectedOp.id).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8).length > 0 ? (
              <div className="space-y-2">
                {bookings.filter(b => b.operatorId === selectedOp.id).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8).map(b => (
                  <div key={b.id} className="flex items-center justify-between p-3 bg-[#f9f5f0] rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-[#333333]">{b.clientName}</p>
                      <p className="text-xs text-[#666666]">{b.startTime} &bull; {b.date}</p>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(b.status)}
                      <p className="text-xs font-bold text-[#c19a6b] mt-0.5">&euro;{b.totalPrice}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#666666] text-center py-6">Nessuna prenotazione</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default OwnerStaff;
