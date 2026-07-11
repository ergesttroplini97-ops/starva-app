// ============================================
// APP - New Beauty Center Barby
// Client & Owner Professional Separation
// ============================================

import { useState, useCallback } from 'react';
import { useAppState } from '@/hooks/useAppState';
import { LandingPage } from '@/sections/LandingPage';
import { Navbar } from '@/components/Navbar';
import { LoginModal } from '@/components/LoginModal';
import { BookingFlow } from '@/sections/BookingFlow';
import { ClientProfile } from '@/sections/ClientProfile';
import { Promotions } from '@/sections/Promotions';
import { OwnerDashboard } from '@/sections/OwnerDashboard';
import { OwnerClients } from '@/sections/OwnerClients';
import { OwnerCalendar } from '@/sections/OwnerCalendar';
import { OwnerStaff } from '@/sections/OwnerStaff';
import './App.css';

type UserRole = null | 'client' | 'owner';

// Client tabs
type ClientTab = 'prenota' | 'profilo' | 'promozioni';
// Owner tabs (professional)
type OwnerTab = 'panoramica' | 'clienti' | 'calendario' | 'dipendenti';
type AppTab = ClientTab | OwnerTab;

function App() {
  const {
    state,
    setActiveTab,
    loginAdmin,
    logoutAdmin,
    addBooking,
    addClient,
    updateBookingStatus,
    deleteBooking
  } = useAppState();

  const [userRole, setUserRole] = useState<UserRole>(null);
  const [showLogin, setShowLogin] = useState(false);

  const clientTabs: ClientTab[] = ['prenota', 'profilo', 'promozioni'];
  const ownerTabs: OwnerTab[] = ['panoramica', 'clienti', 'calendario', 'dipendenti'];
  const availableTabs: AppTab[] = userRole === 'owner' ? ownerTabs : clientTabs;

  // Safe active tab
  const safeActiveTab = availableTabs.includes(state.activeTab as AppTab)
    ? state.activeTab
    : availableTabs[0];

  const handleSelectRole = useCallback((role: 'client' | 'owner') => {
    if (role === 'owner') {
      setShowLogin(true);
      return;
    }
    setUserRole('client');
    setActiveTab('prenota');
  }, [setActiveTab]);

  const handleOwnerLogin = useCallback(() => {
    loginAdmin();
    setUserRole('owner');
    setActiveTab('panoramica');
    setShowLogin(false);
  }, [loginAdmin, setActiveTab]);

  const handleTabChange = useCallback((tab: AppTab) => {
    setActiveTab(tab);
  }, [setActiveTab]);

  const handleLogout = useCallback(() => {
    logoutAdmin();
    setUserRole(null);
  }, [logoutAdmin]);

  // Landing page
  if (userRole === null) {
    return (
      <LandingPage
        onSelectRole={handleSelectRole}
        onOwnerLogin={handleOwnerLogin}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f9f5f0]">
      <Navbar
        activeTab={safeActiveTab}
        onTabChange={handleTabChange}
        isAdminLoggedIn={userRole === 'owner'}
        onLogout={handleLogout}
        availableTabs={availableTabs}
      />

      <main className="pb-12">
        {/* ===== CLIENT ===== */}
        {userRole === 'client' && (
          <>
            {safeActiveTab === 'prenota' && (
              <BookingFlow
                salon={state.salon}
                clients={state.clients}
                bookings={state.bookings}
                operatorSchedules={state.operatorSchedules}
                onBookingComplete={addBooking}
                onAddClient={addClient}
              />
            )}
            {safeActiveTab === 'profilo' && (
              <ClientProfile clients={state.clients} bookings={state.bookings} />
            )}
            {safeActiveTab === 'promozioni' && (
              <Promotions onBookPackage={() => setActiveTab('prenota')} />
            )}
          </>
        )}

        {/* ===== OWNER (Professional) ===== */}
        {userRole === 'owner' && (
          <>
            {safeActiveTab === 'panoramica' && (
              <OwnerDashboard
                salon={state.salon}
                bookings={state.bookings}
                clients={state.clients}
                onViewBooking={() => setActiveTab('calendario')}
                onViewClient={() => setActiveTab('clienti')}
              />
            )}
            {safeActiveTab === 'clienti' && (
              <OwnerClients
                clients={state.clients}
                bookings={state.bookings}
                services={state.salon.services}
              />
            )}
            {safeActiveTab === 'calendario' && (
              <OwnerCalendar
                salon={state.salon}
                bookings={state.bookings}
                operatorSchedules={state.operatorSchedules}
                onUpdateBookingStatus={updateBookingStatus}
                onDeleteBooking={deleteBooking}
              />
            )}
            {safeActiveTab === 'dipendenti' && (
              <OwnerStaff
                operators={state.salon.operators}
                bookings={state.bookings}
                operatorSchedules={state.operatorSchedules}
              />
            )}
          </>
        )}
      </main>

      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onLogin={() => {
          if (userRole !== 'owner') {
            handleOwnerLogin();
          } else {
            loginAdmin();
            setShowLogin(false);
          }
        }}
      />

      {/* Footer */}
      <footer className="border-t border-[#ede0d0] bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-[#666666]">{state.salon.name} &bull; {state.salon.location}</p>
          <p className="text-[10px] text-[#999] mt-1">
            {userRole === 'owner' ? 'Modalit\u00e0 Gestione Salone' : 'Modalit\u00e0 Cliente'}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
