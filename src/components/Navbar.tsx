// ============================================
// NAVBAR - Role-aware with professional owner tabs
// ============================================

import React from 'react';
import type { AppTab } from '@/types';

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: AppTab) => void;
  isAdminLoggedIn: boolean;
  onLogout: () => void;
  availableTabs: string[];
}

const TAB_CONFIG: Record<string, { label: string; icon: string }> = {
  // Client tabs
  prenota: { label: 'Prenota', icon: 'M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z' },
  profilo: { label: 'Il Mio Profilo', icon: 'M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z' },
  promozioni: { label: 'Promozioni', icon: 'M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3zM6.375 7.5a1.125 1.125 0 100-2.25 1.125 1.125 0 000 2.25z' },
  // Owner tabs (professional)
  panoramica: { label: 'Panoramica', icon: 'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z' },
  clienti: { label: 'Clienti', icon: 'M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z' },
  calendario: { label: 'Calendario', icon: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5' },
  dipendenti: { label: 'Dipendenti', icon: 'M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z' },
};

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  isAdminLoggedIn,
  onLogout,
  availableTabs
}) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#ede0d0] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => onTabChange(availableTabs[0] as AppTab)} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-9 h-9 rounded-full bg-[#c19a6b] flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
            </div>
            <div className="text-left">
              <h1 className="text-[#333333] font-bold text-sm tracking-wide leading-tight">NEW BEAUTY CENTER</h1>
              <p className="text-[#c19a6b] text-[10px] font-semibold tracking-widest uppercase leading-tight">Barby</p>
            </div>
          </button>

          {/* Tabs */}
          <div className="flex items-center gap-1">
            {availableTabs.map(tabId => {
              const tab = TAB_CONFIG[tabId];
              if (!tab) return null;
              return (
                <button
                  key={tabId}
                  onClick={() => onTabChange(tabId as AppTab)}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5
                    ${activeTab === tabId
                      ? 'text-[#c19a6b] bg-[#fef8f3]'
                      : 'text-[#666666] hover:text-[#333333] hover:bg-[#f9f5f0]'
                    }`}
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={tab.icon} />
                  </svg>
                  <span className="hidden sm:inline">{tab.label}</span>
                  {activeTab === tabId && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-[#c19a6b] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Role badge + Logout */}
          <div className="flex items-center gap-2">
            <span className={`hidden sm:inline text-[10px] px-2 py-0.5 rounded-full font-medium
              ${isAdminLoggedIn ? 'bg-[#333333] text-white' : 'bg-[#f9f5f0] text-[#666666]'}`}
            >
              {isAdminLoggedIn ? 'Gestione' : 'Cliente'}
            </span>
            <button
              onClick={onLogout}
              className="text-xs text-[#666666] hover:text-[#c19a6b] transition-colors flex items-center gap-1.5 px-2 py-1.5 rounded-md hover:bg-[#fef8f3]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0110.5 3h6a2.25 2.25 0 012.25 2.25v13.5A2.25 2.25 0 0116.5 21h-6a2.25 2.25 0 01-2.25-2.25V15m-3 0l-3-3m0 0l3-3m-3 3H15" />
              </svg>
              <span className="hidden sm:inline">Esci</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
