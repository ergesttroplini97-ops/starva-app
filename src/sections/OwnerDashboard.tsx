// ============================================
// OWNER DASHBOARD - Professional Salon Overview
// ============================================

import React, { useState, useMemo } from 'react';
import type { Booking, Client, Operator, Service } from '@/types';
import { formatDateItalian, toISODate, getMonthlyStats } from '@/lib/utils';
import { CATEGORY_COLORS } from '@/lib/data';
import { Avatar } from '@/components/Avatar';

interface OwnerDashboardProps {
  salon: { name: string; operators: Operator[]; services: Service[] };
  bookings: Booking[];
  clients: Client[];
  onViewBooking: (bookingId: string) => void;
  onViewClient: (clientId: string) => void;
}

export const OwnerDashboard: React.FC<OwnerDashboardProps> = ({
  salon,
  bookings,
  clients,
  onViewBooking,
  onViewClient
}) => {
  const today = toISODate(new Date());
  const [selectedDate, setSelectedDate] = useState(today);

  const todayBookings = useMemo(() =>
    bookings.filter(b => b.date === selectedDate && b.status === 'confirmed')
      .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [bookings, selectedDate]
  );

  const stats = useMemo(() => {
    const d = new Date();
    return getMonthlyStats(bookings, d.getMonth(), d.getFullYear(), salon.services);
  }, [bookings, salon.services]);

  const next7Days = useMemo(() => {
    const days: { date: string; label: string; isToday: boolean; count: number }[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const iso = toISODate(d);
      const count = bookings.filter(b => b.date === iso && b.status === 'confirmed').length;
      days.push({
        date: iso,
        label: d.toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric' }),
        isToday: i === 0,
        count
      });
    }
    return days;
  }, [bookings]);

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-[#c19a6b]';
      case 'completed': return 'bg-[#8fc9a3]';
      case 'no-show': return 'bg-red-400';
      case 'cancelled': return 'bg-gray-300';
      default: return 'bg-gray-300';
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-[#333333]">Panoramica</h2>
        <p className="text-sm text-[#666666]">{salon.name} &bull; {formatDateItalian(today)}</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Prenotazioni Oggi', value: String(todayBookings.length), icon: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5', color: 'bg-[#c19a6b]', sub: 'confermate' },
          { label: 'Fatturato Mese', value: `\u20ac${stats.totalRevenue}`, icon: 'M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z', color: 'bg-[#8fc9a3]', sub: `${stats.totalBookings} prenotazioni` },
          { label: 'Clienti Totali', value: String(clients.length), icon: 'M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z', color: 'bg-[#7cafc4]', sub: `${clients.filter(c => c.lastVisit && c.lastVisit >= today).length} in arrivo` },
          { label: 'Dipendenti', value: String(salon.operators.length), icon: 'M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z', color: 'bg-[#e8927c]', sub: 'attivi' },
        ].map(kpi => (
          <div key={kpi.label} className="bg-white rounded-xl border border-[#ede0d0] p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${kpi.color} flex items-center justify-center flex-shrink-0`}>
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={kpi.icon} />
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-[#666666] uppercase tracking-wide">{kpi.label}</p>
                <p className="text-xl font-bold text-[#333333]">{kpi.value}</p>
                <p className="text-[10px] text-[#999]">{kpi.sub}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Next 7 Days + Today's Bookings */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Day selector */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm">
          <h3 className="font-bold text-[#333333] mb-4">Prossimi 7 Giorni</h3>
          <div className="flex gap-2 mb-5">
            {next7Days.map(day => (
              <button
                key={day.date}
                onClick={() => setSelectedDate(day.date)}
                className={`flex-1 py-2.5 rounded-xl text-center transition-all border-2
                  ${selectedDate === day.date
                    ? 'border-[#c19a6b] bg-[#fef8f3]'
                    : 'border-[#ede0d0] bg-white hover:border-[#c19a6b]/50'
                  }`}
              >
                <div className={`text-[10px] uppercase ${day.isToday ? 'text-[#c19a6b] font-bold' : 'text-[#999]'}`}>
                  {day.isToday ? 'Oggi' : day.label.split(' ')[0]}
                </div>
                <div className={`text-sm font-bold ${selectedDate === day.date ? 'text-[#c19a6b]' : 'text-[#333333]'}`}>
                  {day.label.split(' ')[1] || day.label}
                </div>
                <div className="text-[10px] text-[#999] mt-0.5">{day.count} app.</div>
              </button>
            ))}
          </div>

          {/* Selected day bookings */}
          <h4 className="text-sm font-bold text-[#333333] mb-3">
            {selectedDate === today ? 'Oggi' : formatDateItalian(selectedDate)}
          </h4>
          {todayBookings.length > 0 ? (
            <div className="space-y-2">
              {todayBookings.map(b => {
                const op = salon.operators.find(o => o.id === b.operatorId);
                const svc = salon.services.find(s => s.id === b.serviceId);
                return (
                  <div
                    key={b.id}
                    onClick={() => onViewBooking(b.id)}
                    className="flex items-center gap-3 p-3 rounded-xl border border-[#ede0d0] hover:border-[#c19a6b] hover:bg-[#fef8f3] transition-all cursor-pointer"
                  >
                    <div className={`w-2 h-2 rounded-full ${getStatusDot(b.status)}`} />
                    <div className="w-16 text-sm font-bold text-[#333333]">{b.startTime}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#333333] truncate">{b.clientName}</p>
                      <p className="text-xs text-[#666666]">{svc?.name}</p>
                    </div>
                    {op && <Avatar name={op.name} size={28} />}
                    <span className="text-sm font-bold text-[#c19a6b]">&euro;{b.totalPrice}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-[#999] text-sm">Nessuna prenotazione per questa data</div>
          )}
        </div>

        {/* Side panel */}
        <div className="space-y-6">
          {/* Revenue mini chart */}
          <div className="bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm">
            <h3 className="font-bold text-[#333333] mb-3">Fatturato Settimanale</h3>
            {stats.weeklyData.slice(0, 4).map((w, i) => (
              <div key={i} className="mb-2">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#666666]">Sett. {i + 1}</span>
                  <span className="font-medium text-[#333333]">&euro;{w.revenue}</span>
                </div>
                <div className="h-3 bg-[#f9f5f0] rounded-full overflow-hidden">
                  <div className="h-full bg-[#c19a6b] rounded-full" style={{ width: `${Math.min((w.revenue / Math.max(stats.totalRevenue, 1)) * 400, 100)}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Top clients */}
          <div className="bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm">
            <h3 className="font-bold text-[#333333] mb-3">Clienti Top</h3>
            <div className="space-y-3">
              {[...clients].sort((a, b) => b.totalSpent - a.totalSpent).slice(0, 5).map(c => (
                <div
                  key={c.id}
                  onClick={() => onViewClient(c.id)}
                  className="flex items-center gap-3 cursor-pointer hover:bg-[#f9f5f0] p-2 rounded-lg transition-colors"
                >
                  <Avatar name={c.name} size={32} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#333333] truncate">{c.name}</p>
                    <p className="text-[10px] text-[#666666]">{c.visitCount} visite</p>
                  </div>
                  <span className="text-sm font-bold text-[#c19a6b]">&euro;{c.totalSpent}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue by category */}
          <div className="bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm">
            <h3 className="font-bold text-[#333333] mb-3">Per Categoria</h3>
            <div className="space-y-2">
              {Object.entries(stats.revenueByCategory).map(([cat, val]) => (
                <div key={cat} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: CATEGORY_COLORS[cat] || '#ccc' }} />
                  <span className="text-xs text-[#666666] flex-1 capitalize">{cat}</span>
                  <span className="text-xs font-bold text-[#333333]">&euro;{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
