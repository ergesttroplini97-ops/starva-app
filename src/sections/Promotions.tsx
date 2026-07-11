// ============================================
// PROMOTIONS - Offers & Packages
// ============================================

import React from 'react';
import { INITIAL_SALON } from '@/lib/data';

interface PromotionsProps {
  onBookPackage: (serviceIds: string[]) => void;
}

const PROMOTIONS = [
  {
    id: 'promo_estate',
    title: 'Pacchetto Estate 2026',
    description: 'Taglio + Colore + Piega + Trattamento viso idratante',
    services: ['taglio_donna', 'colore_piega_corta', 'trattamenti_viso'],
    originalPrice: 138,
    promoPrice: 99,
    badge: '-28%',
    badgeColor: 'bg-red-500',
    validUntil: '31 Agosto 2026'
  },
  {
    id: 'promo_uomo',
    title: 'Pacchetto Gentleman',
    description: 'Taglio uomo + Regolazione barba + Shampoo trattante',
    services: ['taglio_uomo', 'taglio_barba'],
    originalPrice: 28,
    promoPrice: 22,
    badge: '-21%',
    badgeColor: 'bg-[#7cafc4]',
    validUntil: '31 Luglio 2026'
  },
  {
    id: 'promo_relax',
    title: 'Pacchetto Benessere',
    description: 'Massaggio rilassante 60min + Pulizia viso profonda + Manicure',
    services: ['massaggio', 'trattamenti_viso', 'manicure'],
    originalPrice: 120,
    promoPrice: 89,
    badge: '-26%',
    badgeColor: 'bg-[#8fc9a3]',
    validUntil: '15 Settembre 2026'
  }
];

export const Promotions: React.FC<PromotionsProps> = ({ onBookPackage }) => {
  const serviceMap = new Map(INITIAL_SALON.services.map(s => [s.id, s]));

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      {/* Header */}
      <div className="text-center mb-8">
        <span className="inline-block px-3 py-1 bg-[#c19a6b]/10 text-[#c19a6b] rounded-full text-xs font-bold uppercase tracking-wide mb-2">Offerte Speciali</span>
        <h2 className="text-3xl font-bold text-[#333333]">Promozioni</h2>
        <p className="text-sm text-[#666666] mt-2">Pacchetti esclusivi per i nostri clienti pi&ugrave; fedeli</p>
      </div>

      {/* Featured Promotion Cards */}
      <div className="grid md:grid-cols-3 gap-5 mb-10">
        {PROMOTIONS.map(promo => (
          <div key={promo.id} className="bg-white rounded-2xl border border-[#ede0d0] overflow-hidden shadow-sm hover:shadow-md transition-all group">
            {/* Badge */}
            <div className="relative">
              <div className={`${promo.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-br-xl absolute top-0 left-0 z-10`}>
                {promo.badge}
              </div>
              <div className="h-24 bg-[#fef8f3] flex items-center justify-center">
                <svg className="w-12 h-12 text-[#c19a6b] opacity-50 group-hover:opacity-80 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                </svg>
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-bold text-[#333333] mb-1">{promo.title}</h3>
              <p className="text-xs text-[#666666] mb-3">{promo.description}</p>

              {/* Included services */}
              <div className="space-y-1 mb-4">
                {promo.services.map(sid => {
                  const svc = serviceMap.get(sid);
                  return svc ? (
                    <div key={sid} className="flex items-center gap-2 text-xs">
                      <svg className="w-3.5 h-3.5 text-[#8fc9a3] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-[#333333]">{svc.name}</span>
                      <span className="text-[#999] ml-auto">{svc.duration}min</span>
                    </div>
                  ) : null;
                })}
              </div>

              {/* Prices */}
              <div className="flex items-end gap-2 mb-1">
                <span className="text-2xl font-bold text-[#c19a6b]">&euro;{promo.promoPrice}</span>
                <span className="text-sm text-[#999] line-through mb-0.5">&euro;{promo.originalPrice}</span>
              </div>
              <p className="text-[10px] text-[#999]">Valido fino al {promo.validUntil}</p>

              <button
                onClick={() => onBookPackage(promo.services)}
                className="w-full mt-4 py-2.5 rounded-xl bg-[#c19a6b] hover:bg-[#9d7e54] text-white font-semibold text-sm transition-all"
              >
                Prenota Ora
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Fixed Packages */}
      <div className="bg-white rounded-2xl border border-[#ede0d0] p-6 shadow-sm">
        <h3 className="text-lg font-bold text-[#333333] mb-4">Pacchetti Fissi</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {INITIAL_SALON.packages.map(pkg => {
            const services = pkg.services.map(sid => serviceMap.get(sid)).filter(Boolean);
            return (
              <div key={pkg.id} className="flex items-start gap-4 p-4 border border-[#ede0d0] rounded-xl hover:border-[#c19a6b]/50 transition-all">
                <div className="w-12 h-12 rounded-xl bg-[#f9f5f0] flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#c19a6b]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-[#333333] text-sm">{pkg.name}</h4>
                  <div className="space-y-0.5 mt-1">
                    {services.map(s => s && (
                      <p key={s.id} className="text-xs text-[#666666]">&bull; {s.name} ({s.duration}min)</p>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="font-bold text-[#c19a6b]">&euro;{pkg.total_price}</span>
                    <span className="text-[10px] px-1.5 py-0.5 bg-[#8fc9a3]/10 text-[#8fc9a3] rounded-full font-medium">Risparmi &euro;{pkg.discount}</span>
                  </div>
                  <button
                    onClick={() => onBookPackage(pkg.services)}
                    className="mt-2 text-xs text-[#c19a6b] font-semibold hover:underline"
                  >
                    Prenota questo pacchetto &rarr;
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Loyalty Banner */}
      <div className="mt-6 bg-[#333333] rounded-2xl p-6 text-center text-white">
        <h3 className="text-lg font-bold mb-1">Programma Fedelt&agrave;</h3>
        <p className="text-sm text-white/70 mb-3">Ogni &euro;10 spesi = 1 punto. Accumula punti per sconti esclusivi!</p>
        <div className="flex items-center justify-center gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-[#c19a6b]">10 pts</p>
            <p className="text-[10px] text-white/50">=&euro;5 sconto</p>
          </div>
          <div className="w-px h-8 bg-white/20" />
          <div className="text-center">
            <p className="text-2xl font-bold text-[#c19a6b]">25 pts</p>
            <p className="text-[10px] text-white/50">=&euro;15 sconto</p>
          </div>
          <div className="w-px h-8 bg-white/20" />
          <div className="text-center">
            <p className="text-2xl font-bold text-[#c19a6b]">50 pts</p>
            <p className="text-[10px] text-white/50">=&euro;35 sconto</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Promotions;
