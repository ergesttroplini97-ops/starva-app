// ============================================
// BOOKING FLOW - Client Booking (NO client list visible)
// ============================================

import React, { useState, useMemo, useCallback } from 'react';
import type { Booking, Client, Service, Operator } from '@/types';
import { CATEGORY_LABELS } from '@/lib/data';
import { getAvailableTimeSlots, calculateEndTime, formatDateItalian } from '@/lib/utils';
import { Avatar } from '@/components/Avatar';
import { StripeCheckout } from '@/components/StripeCheckout';

type Step = 1 | 2 | 3 | 4 | 5 | 6;

interface BookingFlowProps {
  salon: { services: Service[]; operators: Operator[] };
  clients: Client[];
  bookings: Booking[];
  operatorSchedules: Record<string, Record<string, { status: string; start?: string; end?: string; breaks?: { start: string; end: string }[] }>>;
  onBookingComplete: (booking: Omit<Booking, 'id' | 'createdAt'>) => Booking;
  onAddClient: (client: Omit<Client, 'id' | 'loyaltyPoints' | 'totalSpent' | 'lastVisit' | 'visitCount' | 'feedback'>) => Client;
}

const CATEGORIES = ['capelli', 'barba', 'viso', 'unghie', 'corpo', 'depilazione'];

export const BookingFlow: React.FC<BookingFlowProps> = ({
  salon,
  clients,
  bookings,
  operatorSchedules,
  onBookingComplete,
  onAddClient
}) => {
  const [step, setStep] = useState<Step>(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('capelli');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [selectedOperatorId, setSelectedOperatorId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  // Client personal info
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [notification, setNotification] = useState<string>('');

  const selectedService = salon.services.find(s => s.id === selectedServiceId);
  const selectedOperator = salon.operators.find(o => o.id === selectedOperatorId);

  const filteredServices = useMemo(
    () => salon.services.filter(s => s.category === selectedCategory),
    [salon.services, selectedCategory]
  );

  const filteredOperators = useMemo(() => {
    if (!selectedService) return [];
    return salon.operators.filter(o =>
      o.specialties.includes(selectedService.category) ||
      (selectedService.id === 'taglio_uomo' && o.specialties.includes('taglio_uomo')) ||
      (selectedService.id === 'taglio_donna' && o.specialties.includes('capelli'))
    );
  }, [salon.operators, selectedService]);

  const availableSlots = useMemo(() => {
    if (!selectedDate || !selectedOperatorId || !selectedService) return [];
    return getAvailableTimeSlots(selectedDate, selectedOperatorId, selectedService.duration, bookings, operatorSchedules);
  }, [selectedDate, selectedOperatorId, selectedService, bookings, operatorSchedules]);

  // Auto-find client by phone
  const findClientByPhone = (phone: string): Client | undefined => {
    return clients.find(c => c.phone.replace(/\s/g, '') === phone.replace(/\s/g, ''));
  };

  const handlePhoneBlur = () => {
    if (clientPhone.length >= 8) {
      const existing = findClientByPhone(clientPhone);
      if (existing) {
        setClientName(existing.name);
        setClientEmail(existing.email || '');
      }
    }
  };

  const dateOptions = useMemo(() => {
    const dates: { value: string; label: string; dayName: string }[] = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const dayOfWeek = d.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 1) {
        const iso = d.toISOString().split('T')[0];
        dates.push({
          value: iso,
          label: d.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }),
          dayName: d.toLocaleDateString('it-IT', { weekday: 'short' })
        });
      }
    }
    return dates;
  }, []);

  const resetForm = useCallback(() => {
    setStep(1);
    setSelectedServiceId('');
    setSelectedOperatorId('');
    setSelectedDate('');
    setSelectedTime('');
    setClientName('');
    setClientPhone('');
    setClientEmail('');
    setNotes('');
    setNotification('');
  }, []);

  const handlePaymentSuccess = () => {
    // After payment, create booking
    let clientId = '';
    const existing = findClientByPhone(clientPhone);
    if (existing) {
      clientId = existing.id;
    } else {
      const newClient = onAddClient({ name: clientName, phone: clientPhone, email: clientEmail, birthday: '', preferences: '' });
      clientId = newClient.id;
    }

    if (!selectedService || !selectedOperator || !selectedDate || !selectedTime) return;

    const endTime = calculateEndTime(selectedTime, selectedService.duration);

    const bookingData: Omit<Booking, 'id' | 'createdAt'> = {
      clientId,
      operatorId: selectedOperator.id,
      serviceId: selectedService.id,
      date: selectedDate,
      startTime: selectedTime,
      endTime,
      status: 'confirmed',
      clientName,
      clientPhone,
      clientEmail,
      totalPrice: selectedService.price,
      notes
    };

    onBookingComplete(bookingData);
    setStep(6); // Confirmation
    setNotification('Prenotazione confermata e pagata con successo!');
    setTimeout(() => setNotification(''), 4000);
  };

  const canProceedToPayment = clientName && clientPhone;

  return (
    <div className="max-w-2xl mx-auto py-6 px-4">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {[
            { n: 1 as Step, label: 'Servizio' },
            { n: 2 as Step, label: 'Operatore' },
            { n: 3 as Step, label: 'Data' },
            { n: 4 as Step, label: 'Dati' },
            { n: 5 as Step, label: 'Pagamento' },
            { n: 6 as Step, label: 'Conferma' }
          ].map((s, i) => (
            <React.Fragment key={s.n}>
              <div className="flex flex-col items-center">
                <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold transition-all
                  ${step >= s.n ? 'bg-[#c19a6b] text-white' : 'bg-[#ede0d0] text-[#999]'}`}>
                  {step > s.n && s.n < 6 ? (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : s.n}
                </div>
                <span className={`text-[9px] mt-1 font-medium ${step >= s.n ? 'text-[#c19a6b]' : 'text-[#999]'}`}>{s.label}</span>
              </div>
              {i < 5 && <div className={`flex-1 h-0.5 mx-1 sm:mx-2 ${step > s.n ? 'bg-[#c19a6b]' : 'bg-[#ede0d0]'}`} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* STEP 1: Service */}
      {step === 1 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <h2 className="text-2xl font-bold text-[#333333]">Seleziona il servizio</h2>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => { setSelectedCategory(cat); setSelectedServiceId(''); }}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all
                  ${selectedCategory === cat ? 'bg-[#c19a6b] text-white shadow-sm' : 'bg-white text-[#666666] border border-[#ede0d0] hover:border-[#c19a6b]'}`}>
                {CATEGORY_LABELS[cat] || cat}
              </button>
            ))}
          </div>
          <div className="grid gap-3">
            {filteredServices.map(service => (
              <button key={service.id} onClick={() => setSelectedServiceId(service.id)}
                className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all text-left
                  ${selectedServiceId === service.id ? 'border-[#c19a6b] bg-[#fef8f3] shadow-sm' : 'border-[#ede0d0] bg-white hover:border-[#c19a6b]/50'}`}>
                <div>
                  <h3 className="font-semibold text-[#333333]">{service.name}</h3>
                  <p className="text-xs text-[#666666] mt-0.5">{service.duration} min</p>
                </div>
                <span className="text-lg font-bold text-[#c19a6b]">&euro;{service.price}</span>
              </button>
            ))}
          </div>
          {selectedServiceId && <button onClick={() => setStep(2)} className="w-full py-3 rounded-xl bg-[#c19a6b] hover:bg-[#9d7e54] text-white font-semibold text-sm transition-all shadow-sm">Avanti &rarr;</button>}
        </div>
      )}

      {/* STEP 2: Operator */}
      {step === 2 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep(1)} className="text-[#666666] hover:text-[#c19a6b]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h2 className="text-2xl font-bold text-[#333333]">Scegli l&apos;operatore</h2>
          </div>
          {selectedService && <p className="text-sm text-[#666666]"><strong className="text-[#333333]">{selectedService.name}</strong> &bull; {selectedService.duration} min &bull; &euro;{selectedService.price}</p>}
          <div className="grid gap-3">
            {filteredOperators.map(op => (
              <button key={op.id} onClick={() => setSelectedOperatorId(op.id)}
                className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left
                  ${selectedOperatorId === op.id ? 'border-[#c19a6b] bg-[#fef8f3] shadow-sm' : 'border-[#ede0d0] bg-white hover:border-[#c19a6b]/50'}`}>
                <Avatar name={op.name} size={48} />
                <div className="flex-1">
                  <h3 className="font-semibold text-[#333333]">{op.name}</h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    <span className="text-xs text-[#666666]">{op.rating}</span>
                  </div>
                  <div className="flex gap-1 mt-1.5 flex-wrap">
                    {op.specialties.map(sp => <span key={sp} className="text-[10px] px-2 py-0.5 bg-[#f9f5f0] rounded-full text-[#666666]">{CATEGORY_LABELS[sp] || sp}</span>)}
                  </div>
                </div>
              </button>
            ))}
          </div>
          {selectedOperatorId && <button onClick={() => setStep(3)} className="w-full py-3 rounded-xl bg-[#c19a6b] hover:bg-[#9d7e54] text-white font-semibold text-sm transition-all shadow-sm">Avanti &rarr;</button>}
        </div>
      )}

      {/* STEP 3: Date & Time */}
      {step === 3 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep(2)} className="text-[#666666] hover:text-[#c19a6b]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h2 className="text-2xl font-bold text-[#333333]">Seleziona data e ora</h2>
          </div>
          {selectedOperator && selectedService && (
            <div className="flex items-center gap-3 text-sm text-[#666666]">
              <Avatar name={selectedOperator.name} size={28} />
              <span><strong className="text-[#333333]">{selectedOperator.name}</strong> &bull; {selectedService.name}</span>
            </div>
          )}
          <div>
            <label className="text-sm font-medium text-[#333333] mb-2 block">Data</label>
            <div className="flex gap-2 overflow-x-auto pb-2 snap-x">
              {dateOptions.map(d => (
                <button key={d.value} onClick={() => { setSelectedDate(d.value); setSelectedTime(''); }}
                  className={`flex-shrink-0 snap-start w-16 py-2 rounded-xl border-2 text-center transition-all
                    ${selectedDate === d.value ? 'border-[#c19a6b] bg-[#fef8f3]' : 'border-[#ede0d0] bg-white hover:border-[#c19a6b]/50'}`}>
                  <div className="text-[10px] uppercase text-[#666666]">{d.dayName}</div>
                  <div className={`text-sm font-bold ${selectedDate === d.value ? 'text-[#c19a6b]' : 'text-[#333333]'}`}>{d.label}</div>
                </button>
              ))}
            </div>
          </div>
          {selectedDate && (
            <div>
              <label className="text-sm font-medium text-[#333333] mb-2 block">Orari disponibili &mdash; {formatDateItalian(selectedDate)}</label>
              {availableSlots.length > 0 ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {availableSlots.map(slot => (
                    <button key={slot} onClick={() => setSelectedTime(slot)}
                      className={`py-2 rounded-xl border-2 text-sm font-medium transition-all
                        ${selectedTime === slot ? 'border-[#c19a6b] bg-[#fef8f3] text-[#c19a6b]' : 'border-[#ede0d0] bg-white text-[#333333] hover:border-[#c19a6b]/50'}`}>
                      {slot}
                    </button>
                  ))}
                </div>
              ) : <p className="text-sm text-[#666666] py-4 text-center bg-[#f9f5f0] rounded-xl">Nessun orario disponibile per questa data</p>}
            </div>
          )}
          {selectedTime && <button onClick={() => setStep(4)} className="w-full py-3 rounded-xl bg-[#c19a6b] hover:bg-[#9d7e54] text-white font-semibold text-sm transition-all shadow-sm">Avanti &rarr;</button>}
        </div>
      )}

      {/* STEP 4: Personal Data (NO client list!) */}
      {step === 4 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep(3)} className="text-[#666666] hover:text-[#c19a6b]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h2 className="text-2xl font-bold text-[#333333]">I tuoi dati</h2>
          </div>
          <p className="text-sm text-[#666666]">Inserisci i tuoi dati per la prenotazione. Se sei gi&agrave; cliente, inserisci il numero di telefono per recuperare i tuoi dati.</p>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[#333333] mb-1 block">Telefono *</label>
              <input type="tel" value={clientPhone} onChange={e => setClientPhone(e.target.value)} onBlur={handlePhoneBlur}
                className="w-full px-4 py-3 rounded-xl border border-[#ede0d0] bg-white text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#c19a6b] text-sm"
                placeholder="+39 333 123 4567" />
            </div>
            <div>
              <label className="text-sm font-medium text-[#333333] mb-1 block">Nome e Cognome *</label>
              <input type="text" value={clientName} onChange={e => setClientName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#ede0d0] bg-white text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#c19a6b] text-sm"
                placeholder="Mario Rossi" />
            </div>
            <div>
              <label className="text-sm font-medium text-[#333333] mb-1 block">Email (opzionale)</label>
              <input type="email" value={clientEmail} onChange={e => setClientEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#ede0d0] bg-white text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#c19a6b] text-sm"
                placeholder="email@esempio.it" />
            </div>
            <div>
              <label className="text-sm font-medium text-[#333333] mb-1 block">Note (opzionale)</label>
              <textarea value={notes} onChange={e => setNotes(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#ede0d0] bg-white text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#c19a6b] text-sm resize-none"
                rows={2} placeholder="Note speciali..." />
            </div>
          </div>

          {canProceedToPayment && (
            <button onClick={() => setStep(5)} className="w-full py-3 rounded-xl bg-[#c19a6b] hover:bg-[#9d7e54] text-white font-semibold text-sm transition-all shadow-sm">
              Avanti al pagamento &rarr;
            </button>
          )}
        </div>
      )}

      {/* STEP 5: Payment + Summary */}
      {step === 5 && selectedService && selectedOperator && selectedDate && selectedTime && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep(4)} className="text-[#666666] hover:text-[#c19a6b]">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h2 className="text-2xl font-bold text-[#333333]">Pagamento</h2>
          </div>

          {/* Summary */}
          <div className="bg-white rounded-2xl border border-[#ede0d0] overflow-hidden">
            <div className="bg-[#fef8f3] p-4 border-b border-[#ede0d0]">
              <h3 className="font-bold text-[#333333]">{selectedService.name}</h3>
              <p className="text-sm text-[#666666]">{selectedService.duration} min &bull; &euro;{selectedService.price}</p>
            </div>
            <div className="p-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-[#666666]">Operatore</span><span className="font-medium text-[#333333]">{selectedOperator.name}</span></div>
              <div className="flex justify-between"><span className="text-[#666666]">Data</span><span className="font-medium text-[#333333]">{formatDateItalian(selectedDate)}</span></div>
              <div className="flex justify-between"><span className="text-[#666666]">Orario</span><span className="font-medium text-[#333333]">{selectedTime} - {calculateEndTime(selectedTime, selectedService.duration)}</span></div>
              <div className="flex justify-between"><span className="text-[#666666]">Cliente</span><span className="font-medium text-[#333333]">{clientName}</span></div>
            </div>
            <div className="bg-[#fef8f3] p-4 border-t border-[#ede0d0] flex items-center justify-between">
              <span className="font-bold text-[#333333]">Totale</span>
              <span className="text-2xl font-bold text-[#c19a6b]">&euro;{selectedService.price}</span>
            </div>
          </div>

          {/* Stripe Checkout */}
          <StripeCheckout amount={selectedService.price} onSuccess={handlePaymentSuccess} />
        </div>
      )}

      {/* STEP 6: Confirmation */}
      {step === 6 && (
        <div className="space-y-6 text-center animate-in fade-in duration-300 py-8">
          <div className="w-20 h-20 rounded-full bg-[#8fc9a3] flex items-center justify-center mx-auto">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-[#333333]">Prenotazione Confermata!</h2>
          <p className="text-[#666666]">Grazie {clientName}, il tuo appuntamento &egrave; stato confermato e pagato.</p>

          <div className="bg-white rounded-xl border border-[#ede0d0] p-4 max-w-sm mx-auto text-left text-sm space-y-2">
            <div className="flex justify-between"><span className="text-[#666666]">Servizio</span><span className="font-medium">{selectedService?.name}</span></div>
            <div className="flex justify-between"><span className="text-[#666666]">Data</span><span className="font-medium">{selectedDate && formatDateItalian(selectedDate)}</span></div>
            <div className="flex justify-between"><span className="text-[#666666]">Ora</span><span className="font-medium">{selectedTime}</span></div>
            <div className="flex justify-between"><span className="text-[#666666]">Operatore</span><span className="font-medium">{selectedOperator?.name}</span></div>
            <div className="border-t border-[#ede0d0] pt-2 flex justify-between"><span className="text-[#666666]">Pagato</span><span className="font-bold text-[#c19a6b]">&euro;{selectedService?.price}</span></div>
          </div>

          <button onClick={resetForm} className="px-8 py-3 rounded-xl bg-[#c19a6b] hover:bg-[#9d7e54] text-white font-semibold text-sm transition-all shadow-sm">
            Nuova Prenotazione
          </button>
        </div>
      )}

      {/* Notification */}
      {notification && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#8fc9a3] text-white px-6 py-3 rounded-xl shadow-lg text-sm font-medium z-50">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            {notification}
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingFlow;
