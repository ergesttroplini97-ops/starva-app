// ============================================
// OWNER CLIENTS - Complete CRM with history
// ============================================

import React, { useState, useMemo } from 'react';
import type { Booking, Client, Service } from '@/types';
import { formatDateItalian } from '@/lib/utils';
import { Avatar } from '@/components/Avatar';

interface OwnerClientsProps {
  clients: Client[];
  bookings: Booking[];
  services: Service[];
}

export const OwnerClients: React.FC<OwnerClientsProps> = ({ clients, bookings, services }) => {
  const [search, setSearch] = useState('');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const filteredClients = useMemo(() => {
    if (!search) return [...clients].sort((a, b) => b.totalSpent - a.totalSpent);
    const q = search.toLowerCase();
    return clients.filter(c =>
      c.name.toLowerCase().includes(q) || c.phone.includes(q) || c.email.toLowerCase().includes(q)
    );
  }, [clients, search]);

  const getClientBookings = (clientId: string) => {
    return bookings
      .filter(b => b.clientId === clientId)
      .sort((a, b) => b.date.localeCompare(a.date) || b.startTime.localeCompare(a.startTime));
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
      {!selectedClient ? (
        <div className="space-y-4">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-[#333333]">Clienti</h2>
              <p className="text-sm text-[#666666]">{clients.length} clienti registrati</p>
            </div>
            <div className="relative max-w-xs w-full">
              <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Cerca cliente..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#ede0d0] bg-white text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#c19a6b] text-sm"
              />
            </div>
          </div>

          {/* Client Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredClients.map(client => {
              const clientBookings = getClientBookings(client.id);
              const lastBooking = clientBookings[0];
              return (
                <div
                  key={client.id}
                  onClick={() => setSelectedClient(client)}
                  className="bg-white rounded-xl border border-[#ede0d0] p-4 shadow-sm hover:border-[#c19a6b] hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <Avatar name={client.name} size={44} />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-[#333333] text-sm truncate">{client.name}</h3>
                      <p className="text-xs text-[#666666]">{client.phone}</p>
                      {client.email && <p className="text-xs text-[#666666] truncate">{client.email}</p>}
                    </div>
                    <span className="text-xs px-2 py-0.5 bg-[#c19a6b]/10 text-[#c19a6b] rounded-full font-bold">{client.loyaltyPoints} pts</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-[#ede0d0]">
                    <div className="text-center">
                      <p className="text-[10px] text-[#666666]">Visite</p>
                      <p className="text-sm font-bold text-[#333333]">{client.visitCount}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] text-[#666666]">Speso</p>
                      <p className="text-sm font-bold text-[#c19a6b]">&euro;{client.totalSpent}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] text-[#666666]">Prenotazioni</p>
                      <p className="text-sm font-bold text-[#333333]">{clientBookings.length}</p>
                    </div>
                  </div>
                  {lastBooking && (
                    <div className="mt-2 text-[10px] text-[#999]">
                      Ultima: {formatDateItalian(lastBooking.date)} &bull; {services.find(s => s.id === lastBooking.serviceId)?.name}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filteredClients.length === 0 && (
            <div className="text-center py-12 text-[#666666]">Nessun cliente trovato</div>
          )}
        </div>
      ) : (
        /* Client Detail */
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setSelectedClient(null)} className="text-[#666666] hover:text-[#c19a6b]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h2 className="text-2xl font-bold text-[#333333]">Profilo Cliente</h2>
          </div>

          <div className="bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm">
            <div className="flex items-start gap-4">
              <Avatar name={selectedClient.name} size={60} />
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#333333]">{selectedClient.name}</h3>
                <p className="text-sm text-[#666666]">{selectedClient.phone}</p>
                {selectedClient.email && <p className="text-sm text-[#666666]">{selectedClient.email}</p>}
                {selectedClient.birthday && <p className="text-sm text-[#666666]">Nato: {formatDateItalian(selectedClient.birthday)}</p>}
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-[#c19a6b]">{selectedClient.loyaltyPoints} pts</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-[#f9f5f0] rounded-lg p-3 text-center">
                <p className="text-[10px] text-[#666666]">Visite Totali</p>
                <p className="text-xl font-bold text-[#333333]">{selectedClient.visitCount}</p>
              </div>
              <div className="bg-[#f9f5f0] rounded-lg p-3 text-center">
                <p className="text-[10px] text-[#666666]">Totale Speso</p>
                <p className="text-xl font-bold text-[#c19a6b]">&euro;{selectedClient.totalSpent}</p>
              </div>
              <div className="bg-[#f9f5f0] rounded-lg p-3 text-center">
                <p className="text-[10px] text-[#666666]">Prenotazioni</p>
                <p className="text-xl font-bold text-[#333333]">{getClientBookings(selectedClient.id).length}</p>
              </div>
            </div>
            {selectedClient.preferences && (
              <div className="mt-4 bg-[#fef8f3] rounded-lg p-3">
                <p className="text-xs"><strong className="text-[#333333]">Preferenze:</strong> <span className="text-[#666666]">{selectedClient.preferences}</span></p>
              </div>
            )}
          </div>

          {/* Service History */}
          <div className="bg-white rounded-xl border border-[#ede0d0] p-5 shadow-sm">
            <h3 className="font-bold text-[#333333] mb-3">Storico Servizi</h3>
            {getClientBookings(selectedClient.id).length > 0 ? (
              <div className="space-y-2">
                {getClientBookings(selectedClient.id).map(b => {
                  const svc = services.find(s => s.id === b.serviceId);
                  return (
                    <div key={b.id} className="flex items-center justify-between p-3 bg-[#f9f5f0] rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="text-sm font-bold text-[#333333]">{b.startTime}</div>
                        <div>
                          <p className="text-sm text-[#333333]">{svc?.name || b.serviceId}</p>
                          <p className="text-[10px] text-[#666666]">{formatDateItalian(b.date)}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(b.status)}
                        <p className="text-sm font-bold text-[#c19a6b] mt-0.5">&euro;{b.totalPrice}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-[#666666] text-center py-6">Nessuno storico</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default OwnerClients;
