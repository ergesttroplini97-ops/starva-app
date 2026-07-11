// ============================================
// CLIENT PROFILE - Personal Dashboard
// ============================================

import React, { useState, useMemo } from 'react';
import type { Booking, Client } from '@/types';
import { formatDateItalian } from '@/lib/utils';
import { Avatar } from '@/components/Avatar';

interface ClientProfileProps {
  clients: Client[];
  bookings: Booking[];
}

export const ClientProfile: React.FC<ClientProfileProps> = ({ clients, bookings }) => {
  const [searchPhone, setSearchPhone] = useState('');
  const [searched, setSearched] = useState(false);

  const matchedClient = useMemo(() => {
    if (!searchPhone || searchPhone.length < 8) return null;
    return clients.find(c => c.phone.replace(/\s/g, '').includes(searchPhone.replace(/\s/g, ''))) || null;
  }, [searchPhone, clients]);

  const clientBookings = useMemo(() => {
    if (!matchedClient) return [];
    return bookings
      .filter(b => b.clientId === matchedClient.id)
      .sort((a, b) => b.date.localeCompare(a.date) || b.startTime.localeCompare(a.startTime));
  }, [matchedClient, bookings]);

  const upcomingBookings = clientBookings.filter(b => b.status === 'confirmed' && b.date >= new Date().toISOString().split('T')[0]);
  const pastBookings = clientBookings.filter(b => b.status !== 'confirmed' || b.date < new Date().toISOString().split('T')[0]);

  const handleSearch = () => {
    setSearched(true);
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
    <div className="max-w-2xl mx-auto py-6 px-4">
      <h2 className="text-2xl font-bold text-[#333333] mb-6">Il Mio Profilo</h2>

      {/* Phone Search */}
      <div className="bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm mb-6">
        <label className="text-sm font-medium text-[#333333] mb-2 block">Inserisci il tuo numero di telefono per visualizzare il profilo</label>
        <div className="flex gap-2">
          <input
            type="tel"
            value={searchPhone}
            onChange={e => setSearchPhone(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            placeholder="+39 333 123 4567"
            className="flex-1 px-4 py-3 rounded-xl border border-[#ede0d0] bg-[#f9f5f0] text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#c19a6b] text-sm"
          />
          <button
            onClick={handleSearch}
            className="px-5 py-3 rounded-xl bg-[#c19a6b] hover:bg-[#9d7e54] text-white font-semibold text-sm transition-all"
          >
            Cerca
          </button>
        </div>
      </div>

      {/* Not found */}
      {searched && !matchedClient && (
        <div className="text-center py-8 bg-white rounded-xl border border-[#ede0d0]">
          <div className="w-14 h-14 rounded-full bg-[#f9f5f0] flex items-center justify-center mx-auto mb-3">
            <svg className="w-7 h-7 text-[#999]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <p className="text-sm text-[#666666]">Nessun cliente trovato con questo numero.</p>
          <p className="text-xs text-[#999] mt-1">Effettua una prenotazione per creare il tuo profilo.</p>
        </div>
      )}

      {/* Profile Card */}
      {matchedClient && (
        <div className="space-y-6">
          {/* Personal Info */}
          <div className="bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm">
            <div className="flex items-start gap-4">
              <Avatar name={matchedClient.name} size={56} />
              <div className="flex-1">
                <h3 className="text-lg font-bold text-[#333333]">{matchedClient.name}</h3>
                <p className="text-sm text-[#666666]">{matchedClient.phone}</p>
                {matchedClient.email && <p className="text-sm text-[#666666]">{matchedClient.email}</p>}
              </div>
              <span className="text-xs px-3 py-1 bg-[#c19a6b]/10 text-[#c19a6b] rounded-full font-bold">
                {matchedClient.loyaltyPoints} pts
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-[#f9f5f0] rounded-lg p-3 text-center">
                <p className="text-[10px] text-[#666666] uppercase">Visite</p>
                <p className="text-lg font-bold text-[#333333]">{matchedClient.visitCount}</p>
              </div>
              <div className="bg-[#f9f5f0] rounded-lg p-3 text-center">
                <p className="text-[10px] text-[#666666] uppercase">Totale Speso</p>
                <p className="text-lg font-bold text-[#c19a6b]">&euro;{matchedClient.totalSpent}</p>
              </div>
              <div className="bg-[#f9f5f0] rounded-lg p-3 text-center">
                <p className="text-[10px] text-[#666666] uppercase">Ultima Visita</p>
                <p className="text-lg font-bold text-[#333333]">
                  {matchedClient.lastVisit ? new Date(matchedClient.lastVisit + 'T00:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }) : '-'}
                </p>
              </div>
            </div>

            {matchedClient.preferences && (
              <div className="mt-4 bg-[#fef8f3] rounded-lg p-3">
                <p className="text-[11px] text-[#666666]"><strong className="text-[#333333]">Preferenze:</strong> {matchedClient.preferences}</p>
              </div>
            )}
          </div>

          {/* Upcoming Appointments */}
          {upcomingBookings.length > 0 && (
            <div className="bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm">
              <h3 className="font-bold text-[#333333] mb-3 flex items-center gap-2">
                <svg className="w-4 h-4 text-[#c19a6b]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Prossimi Appuntamenti
              </h3>
              <div className="space-y-2">
                {upcomingBookings.map(b => (
                  <div key={b.id} className="flex items-center justify-between p-3 bg-[#fef8f3] rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-[#333333]">{b.startTime} &mdash; {formatDateItalian(b.date)}</p>
                      <p className="text-xs text-[#666666]">{b.serviceId}</p>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(b.status)}
                      <p className="text-xs font-bold text-[#c19a6b] mt-0.5">&euro;{b.totalPrice}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Booking History */}
          {pastBookings.length > 0 && (
            <div className="bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm">
              <h3 className="font-bold text-[#333333] mb-3 flex items-center gap-2">
                <svg className="w-4 h-4 text-[#666666]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Storico Prenotazioni
              </h3>
              <div className="space-y-2">
                {pastBookings.map(b => (
                  <div key={b.id} className="flex items-center justify-between p-3 bg-[#f9f5f0] rounded-lg">
                    <div>
                      <p className="text-sm text-[#333333]">{b.startTime} &bull; {formatDateItalian(b.date)}</p>
                      <p className="text-xs text-[#666666]">{b.serviceId}</p>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(b.status)}
                      <p className="text-xs text-[#c19a6b] font-bold mt-0.5">&euro;{b.totalPrice}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {clientBookings.length === 0 && (
            <p className="text-center text-sm text-[#666666] py-6">Nessuna prenotazione trovata.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ClientProfile;
