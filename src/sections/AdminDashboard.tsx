// ============================================
// ADMIN DASHBOARD - KPI, Charts, CRM, Export
// ============================================

import React, { useState, useMemo } from 'react';
import type { Booking, Client, Operator, Service } from '@/types';
import { getMonthlyStats, exportToCSV, formatDateItalian } from '@/lib/utils';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '@/lib/data';
import { Avatar } from '@/components/Avatar';

interface AdminDashboardProps {
  salon: { operators: Operator[]; services: Service[] };
  bookings: Booking[];
  clients: Client[];
  onUpdateBookingStatus: (id: string, status: Booking['status']) => void;
  onDeleteBooking: (id: string) => void;
  onUpdateClient?: (id: string, data: Partial<Client>) => void;
}

type DashTab = 'overview' | 'bookings' | 'clients';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  salon,
  bookings,
  clients,
  onUpdateBookingStatus,
  onDeleteBooking,
  onUpdateClient: _onUpdateClient
}) => {
  const [dashTab, setDashTab] = useState<DashTab>('overview');
  const [monthOffset, setMonthOffset] = useState(0);
  const [searchClient, setSearchClient] = useState('');
  const [bookingFilter, setBookingFilter] = useState<string>('all');

  const currentMonth = useMemo(() => {
    const d = new Date();
    d.setMonth(d.getMonth() + monthOffset);
    return d;
  }, [monthOffset]);

  const stats = useMemo(() =>
    getMonthlyStats(bookings, currentMonth.getMonth(), currentMonth.getFullYear(), salon.services),
    [bookings, currentMonth, salon.services]
  );

  const filteredClients = useMemo(() => {
    if (!searchClient) return clients;
    const q = searchClient.toLowerCase();
    return clients.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      c.email.toLowerCase().includes(q)
    );
  }, [clients, searchClient]);

  const filteredBookings = useMemo(() => {
    let list = [...bookings].sort((a, b) => b.date.localeCompare(a.date) || b.startTime.localeCompare(a.startTime));
    if (bookingFilter !== 'all') {
      list = list.filter(b => b.status === bookingFilter);
    }
    return list;
  }, [bookings, bookingFilter]);

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      confirmed: 'bg-[#c19a6b]/10 text-[#c19a6b]',
      completed: 'bg-[#8fc9a3]/10 text-[#8fc9a3]',
      cancelled: 'bg-red-100 text-red-500',
      'no-show': 'bg-red-50 text-red-400'
    };
    const labels: Record<string, string> = {
      confirmed: 'Confermata',
      completed: 'Completata',
      cancelled: 'Cancellata',
      'no-show': 'No Show'
    };
    return (
      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${styles[status] || 'bg-gray-100 text-gray-500'}`}>
        {labels[status] || status}
      </span>
    );
  };

  // Chart: Revenue by Category (Pie)
  const pieData = useMemo(() => {
    const entries = Object.entries(stats.revenueByCategory);
    const total = entries.reduce((s, [, v]) => s + v, 0);
    if (total === 0) return [];
    let cumulative = 0;
    return entries.map(([cat, value]) => {
      const start = cumulative;
      cumulative += value / total;
      return { cat, value, start, end: cumulative, color: CATEGORY_COLORS[cat] || '#ccc' };
    });
  }, [stats.revenueByCategory]);

  // Chart: Weekly Revenue (Bar)
  const maxWeeklyRevenue = useMemo(() =>
    Math.max(...stats.weeklyData.map(w => w.revenue), 1),
    [stats.weeklyData]
  );

  return (
    <div className="py-6 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-[#333333]">Dashboard Admin</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMonthOffset(m => m - 1)}
            className="p-2 rounded-xl border border-[#ede0d0] hover:border-[#c19a6b] transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span className="px-3 py-2 bg-white border border-[#ede0d0] rounded-xl text-sm font-medium text-[#333333] min-w-[100px] text-center">
            {currentMonth.toLocaleDateString('it-IT', { month: 'long', year: 'numeric' })}
          </span>
          <button
            onClick={() => setMonthOffset(m => m + 1)}
            className="p-2 rounded-xl border border-[#ede0d0] hover:border-[#c19a6b] transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Dashboard Tabs */}
      <div className="flex gap-2 mb-6">
        {[
          { id: 'overview' as DashTab, label: 'Panoramica' },
          { id: 'bookings' as DashTab, label: 'Prenotazioni' },
          { id: 'clients' as DashTab, label: 'Clienti' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setDashTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
              ${dashTab === tab.id
                ? 'bg-[#c19a6b] text-white shadow-sm'
                : 'bg-white text-[#666666] border border-[#ede0d0] hover:border-[#c19a6b]'
              }`}
          >
            {tab.label}
          </button>
        ))}
        <button
          onClick={() => exportToCSV(bookings)}
          className="ml-auto flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8fc9a3] hover:bg-[#6ab889] text-white text-sm font-medium transition-all shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export CSV
        </button>
      </div>

      {/* OVERVIEW TAB */}
      {dashTab === 'overview' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Fatturato', value: `\u20ac${stats.totalRevenue}`, icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', color: 'bg-[#c19a6b]' },
              { label: 'Prenotazioni', value: String(stats.totalBookings), icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', color: 'bg-[#7cafc4]' },
              { label: 'Media/Prezzo', value: `\u20ac${stats.avgBookingValue}`, icon: 'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z', color: 'bg-[#8fc9a3]' },
              { label: 'No Show', value: String(stats.noShowBookings), icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z', color: 'bg-red-400' },
            ].map(kpi => (
              <div key={kpi.label} className="bg-white rounded-xl border border-[#ede0d0] p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${kpi.color} flex items-center justify-center`}>
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={kpi.icon} />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#666666] uppercase tracking-wide">{kpi.label}</p>
                    <p className="text-xl font-bold text-[#333333]">{kpi.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Weekly Revenue Bar Chart */}
            <div className="bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm">
              <h3 className="font-bold text-[#333333] mb-4">Fatturato Settimanale</h3>
              {stats.weeklyData.length > 0 ? (
                <div className="space-y-3">
                  {stats.weeklyData.map((w, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#666666]">Sett. {i + 1}</span>
                        <span className="font-medium text-[#333333]">&euro;{w.revenue}</span>
                      </div>
                      <div className="h-6 bg-[#f9f5f0] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#c19a6b] rounded-full transition-all duration-500"
                          style={{ width: `${(w.revenue / maxWeeklyRevenue) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#666666] text-center py-8">Nessun dato disponibile</p>
              )}
            </div>

            {/* Revenue by Category Pie Chart */}
            <div className="bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm">
              <h3 className="font-bold text-[#333333] mb-4">Fatturato per Categoria</h3>
              {pieData.length > 0 ? (
                <div className="flex items-center gap-6">
                  {/* SVG Pie */}
                  <svg viewBox="0 0 100 100" className="w-32 h-32 flex-shrink-0">
                    {pieData.map(slice => (
                      <circle
                        key={slice.cat}
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke={slice.color}
                        strokeWidth="20"
                        strokeDasharray={`${(slice.end - slice.start) * 251.2} 251.2`}
                        strokeDashoffset={-slice.start * 251.2}
                        transform="rotate(-90 50 50)"
                      />
                    ))}
                    <circle cx="50" cy="50" r="28" fill="white" />
                  </svg>
                  {/* Legend */}
                  <div className="space-y-2 flex-1">
                    {pieData.map(slice => (
                      <div key={slice.cat} className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: slice.color }} />
                        <span className="text-xs text-[#666666] flex-1">{CATEGORY_LABELS[slice.cat] || slice.cat}</span>
                        <span className="text-xs font-bold text-[#333333]">&euro;{slice.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[#666666] text-center py-8">Nessun dato disponibile</p>
              )}
            </div>
          </div>

          {/* Revenue by Operator */}
          <div className="bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm">
            <h3 className="font-bold text-[#333333] mb-4">Fatturato per Operatore</h3>
            {Object.keys(stats.revenueByOperator).length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {Object.entries(stats.revenueByOperator).map(([opId, revenue]) => {
                  const op = salon.operators.find(o => o.id === opId);
                  return (
                    <div key={opId} className="flex items-center gap-3 p-3 bg-[#f9f5f0] rounded-xl">
                      {op && <Avatar name={op.name} size={36} />}
                      <div>
                        <p className="text-sm font-medium text-[#333333]">{op?.name.split(' ')[0]}</p>
                        <p className="text-sm font-bold text-[#c19a6b]">&euro;{revenue}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-[#666666] text-center py-4">Nessun dato disponibile</p>
            )}
          </div>
        </div>
      )}

      {/* BOOKINGS TAB */}
      {dashTab === 'bookings' && (
        <div className="animate-in fade-in duration-300">
          {/* Filters */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {[
              { id: 'all', label: 'Tutte' },
              { id: 'confirmed', label: 'Confermate' },
              { id: 'completed', label: 'Completate' },
              { id: 'cancelled', label: 'Cancellate' },
              { id: 'no-show', label: 'No Show' }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setBookingFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                  ${bookingFilter === f.id
                    ? 'bg-[#c19a6b] text-white'
                    : 'bg-white text-[#666666] border border-[#ede0d0]'
                  }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl border border-[#ede0d0] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#f9f5f0] text-left">
                    <th className="px-4 py-3 text-xs font-semibold text-[#666666] uppercase">Data/Ora</th>
                    <th className="px-4 py-3 text-xs font-semibold text-[#666666] uppercase">Cliente</th>
                    <th className="px-4 py-3 text-xs font-semibold text-[#666666] uppercase">Servizio</th>
                    <th className="px-4 py-3 text-xs font-semibold text-[#666666] uppercase">Operatore</th>
                    <th className="px-4 py-3 text-xs font-semibold text-[#666666] uppercase">Prezzo</th>
                    <th className="px-4 py-3 text-xs font-semibold text-[#666666] uppercase">Stato</th>
                    <th className="px-4 py-3 text-xs font-semibold text-[#666666] uppercase">Azioni</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ede0d0]">
                  {filteredBookings.map(booking => {
                    const op = salon.operators.find(o => o.id === booking.operatorId);
                    const service = salon.services.find(s => s.id === booking.serviceId);
                    return (
                      <tr key={booking.id} className="hover:bg-[#fef8f3]/50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="font-medium text-[#333333]">{booking.startTime}</div>
                          <div className="text-[10px] text-[#666666]">{formatDateItalian(booking.date)}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-medium text-[#333333]">{booking.clientName}</div>
                          <div className="text-[10px] text-[#666666]">{booking.clientPhone}</div>
                        </td>
                        <td className="px-4 py-3 text-[#333333]">{service?.name || booking.serviceId}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            {op && <Avatar name={op.name} size={20} />}
                            <span className="text-[#333333]">{op?.name.split(' ')[0]}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-medium text-[#c19a6b]">&euro;{booking.totalPrice}</td>
                        <td className="px-4 py-3">{getStatusBadge(booking.status)}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            {booking.status === 'confirmed' && (
                              <>
                                <button
                                  onClick={() => onUpdateBookingStatus(booking.id, 'completed')}
                                  className="p-1 rounded hover:bg-[#8fc9a3]/10 text-[#8fc9a3]"
                                  title="Segna come completata"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                  </svg>
                                </button>
                                <button
                                  onClick={() => onUpdateBookingStatus(booking.id, 'no-show')}
                                  className="p-1 rounded hover:bg-red-50 text-red-400"
                                  title="Segna come no-show"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                </button>
                              </>
                            )}
                            <button
                              onClick={() => {
                                if (confirm('Eliminare questa prenotazione?')) {
                                  onDeleteBooking(booking.id);
                                }
                              }}
                              className="p-1 rounded hover:bg-red-50 text-red-400"
                              title="Elimina"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {filteredBookings.length === 0 && (
              <p className="text-sm text-[#666666] text-center py-8">Nessuna prenotazione trovata</p>
            )}
          </div>
        </div>
      )}

      {/* CLIENTS TAB (Mini-CRM) */}
      {dashTab === 'clients' && (
        <div className="animate-in fade-in duration-300 space-y-4">
          {/* Search */}
          <div className="relative">
            <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchClient}
              onChange={e => setSearchClient(e.target.value)}
              placeholder="Cerca per nome, telefono o email..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#ede0d0] bg-white text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#c19a6b] text-sm"
            />
          </div>

          {/* Client Cards */}
          <div className="grid md:grid-cols-2 gap-4">
            {filteredClients.map(client => {
              const clientBookings = bookings.filter(b => b.clientId === client.id).sort((a, b) => b.date.localeCompare(a.date));
              return (
                <div key={client.id} className="bg-white rounded-xl border border-[#ede0d0] p-4 shadow-sm">
                  <div className="flex items-start gap-3 mb-3">
                    <Avatar name={client.name} size={44} />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-[#333333] text-sm">{client.name}</h3>
                      <p className="text-xs text-[#666666]">{client.phone}</p>
                      {client.email && <p className="text-xs text-[#666666] truncate">{client.email}</p>}
                    </div>
                    <div className="text-right">
                      <span className="text-xs px-2 py-0.5 bg-[#c19a6b]/10 text-[#c19a6b] rounded-full font-medium">
                        {client.loyaltyPoints} pts
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-3 text-center">
                    <div className="bg-[#f9f5f0] rounded-lg p-2">
                      <p className="text-[10px] text-[#666666]">Visite</p>
                      <p className="text-sm font-bold text-[#333333]">{client.visitCount}</p>
                    </div>
                    <div className="bg-[#f9f5f0] rounded-lg p-2">
                      <p className="text-[10px] text-[#666666]">Speso</p>
                      <p className="text-sm font-bold text-[#c19a6b]">&euro;{client.totalSpent}</p>
                    </div>
                    <div className="bg-[#f9f5f0] rounded-lg p-2">
                      <p className="text-[10px] text-[#666666]">Ultima</p>
                      <p className="text-sm font-bold text-[#333333]">
                        {client.lastVisit ? new Date(client.lastVisit + 'T00:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }) : '-'}
                      </p>
                    </div>
                  </div>

                  {client.preferences && (
                    <p className="text-[11px] text-[#666666] bg-[#fef8f3] p-2 rounded-lg mb-2">
                      <strong>Preferenze:</strong> {client.preferences}
                    </p>
                  )}

                  {/* Recent bookings */}
                  {clientBookings.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-[#ede0d0]">
                      <p className="text-[10px] text-[#999] uppercase font-medium mb-1">Storico recente</p>
                      <div className="space-y-1">
                        {clientBookings.slice(0, 3).map(b => {
                          const service = salon.services.find(s => s.id === b.serviceId);
                          return (
                            <div key={b.id} className="flex items-center justify-between text-xs">
                              <span className="text-[#333333]">{service?.name || b.serviceId}</span>
                              <span className="text-[#666666]">{b.date} &bull; {getStatusBadge(b.status)}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filteredClients.length === 0 && (
            <p className="text-sm text-[#666666] text-center py-8">Nessun cliente trovato</p>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
