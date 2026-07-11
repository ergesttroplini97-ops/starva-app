// ============================================
// LANDING PAGE - Choose Role
// ============================================

import React from 'react';
import { LoginModal } from '@/components/LoginModal';

interface LandingPageProps {
  onSelectRole: (role: 'client' | 'owner') => void;
  onOwnerLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onSelectRole, onOwnerLogin }) => {
  const [showLogin, setShowLogin] = React.useState(false);

  return (
    <div className="min-h-screen bg-[#f9f5f0] flex flex-col">
      {/* Hero */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-3xl">
          {/* Logo */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 rounded-full bg-[#c19a6b] flex items-center justify-center mx-auto mb-4 shadow-lg">
              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-[#333333] tracking-tight">NEW BEAUTY CENTER</h1>
            <p className="text-[#c19a6b] text-lg font-semibold tracking-[0.3em] uppercase mt-1">Barby</p>
            <p className="text-[#666666] mt-3 text-sm">
              Via Enrico dell&apos;Acqua, 10 &mdash; Busto Arsizio (VA)
            </p>
            <div className="flex items-center justify-center gap-1 mt-2">
              <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-sm font-medium text-[#333333]">4.9</span>
              <span className="text-sm text-[#666666]">(543 recensioni)</span>
            </div>
          </div>

          {/* Role Selection Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Client Card */}
            <button
              onClick={() => onSelectRole('client')}
              className="group bg-white rounded-2xl border-2 border-[#ede0d0] hover:border-[#c19a6b] p-8 text-center transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-16 h-16 rounded-full bg-[#fef8f3] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#c19a6b] transition-colors duration-300">
                <svg className="w-8 h-8 text-[#c19a6b] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-[#333333] mb-2">Sono un Cliente</h2>
              <p className="text-sm text-[#666666]">
                Prenota il tuo appuntamento scegliendo il servizio, l&apos;operatore e l&apos;orario preferito
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-[#c19a6b] text-sm font-semibold">
                Prenota ora
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>

            {/* Owner Card */}
            <button
              onClick={() => setShowLogin(true)}
              className="group bg-white rounded-2xl border-2 border-[#ede0d0] hover:border-[#333333] p-8 text-center transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-16 h-16 rounded-full bg-[#f5f5f5] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#333333] transition-colors duration-300">
                <svg className="w-8 h-8 text-[#333333] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-[#333333] mb-2">Sono il Proprietario</h2>
              <p className="text-sm text-[#666666]">
                Accedi alla Dashboard per gestire prenotazioni, clienti e visualizzare le statistiche
              </p>
              <div className="mt-4 inline-flex items-center gap-1 text-[#333333] text-sm font-semibold">
                Accedi
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
              </div>
            </button>
          </div>

          {/* Orari */}
          <div className="mt-10 bg-white rounded-xl border border-[#ede0d0] p-5 max-w-md mx-auto">
            <h3 className="text-sm font-bold text-[#333333] mb-3 text-center">Orari di Apertura</h3>
            <div className="space-y-1 text-sm">
              {[
                { day: 'Luned\u00ec', hours: 'Chiuso' },
                { day: 'Marted\u00ec', hours: '09:00 - 19:30' },
                { day: 'Mercoled\u00ec', hours: '09:00 - 22:00' },
                { day: 'Gioved\u00ec', hours: '09:00 - 19:30' },
                { day: 'Venerd\u00ec', hours: '09:00 - 19:30' },
                { day: 'Sabato', hours: '09:00 - 18:00' },
                { day: 'Domenica', hours: 'Chiuso' },
              ].map((item, i) => (
                <div key={i} className={`flex justify-between py-0.5 px-2 rounded ${i === 2 ? 'bg-[#fef8f3]' : ''}`}>
                  <span className="text-[#333333] font-medium">{item.day}</span>
                  <span className={item.hours === 'Chiuso' ? 'text-[#999]' : 'text-[#666666]'}>{item.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-6 text-center">
        <p className="text-xs text-[#999]">New Beauty Center Barby &copy; 2026</p>
      </footer>

      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onLogin={() => {
          onOwnerLogin();
          setShowLogin(false);
        }}
      />
    </div>
  );
};

export default LandingPage;
