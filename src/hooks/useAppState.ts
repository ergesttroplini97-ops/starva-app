// ============================================
// APP STATE HOOK - Centralized State with localStorage
// ============================================

import { useState, useEffect, useCallback } from 'react';
import type { AppState, AppTab, Booking, Client } from '@/types';
import { INITIAL_SALON, INITIAL_CLIENTS, INITIAL_BOOKINGS, INITIAL_SCHEDULES } from '@/lib/data';
import { generateBookingId, generateClientId } from '@/lib/utils';

const STORAGE_KEY = 'barby_app_state';

const getInitialState = (): AppState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // ignore parse errors
  }

  // First load - inject mock data
  const initialState: AppState = {
    salon: INITIAL_SALON,
    clients: INITIAL_CLIENTS,
    bookings: INITIAL_BOOKINGS,
    operatorSchedules: INITIAL_SCHEDULES,
    activeTab: 'prenota',
    isAdminLoggedIn: false
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
  return initialState;
};

export const useAppState = () => {
  const [state, setState] = useState<AppState>(getInitialState);

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const setActiveTab = useCallback((tab: AppTab) => {
    setState(prev => ({ ...prev, activeTab: tab }));
  }, []);

  const loginAdmin = useCallback(() => {
    setState(prev => ({ ...prev, isAdminLoggedIn: true }));
  }, []);

  const logoutAdmin = useCallback(() => {
    setState(prev => ({ ...prev, isAdminLoggedIn: false, activeTab: 'prenota' }));
  }, []);

  const addBooking = useCallback((bookingData: Omit<Booking, 'id' | 'createdAt'>): Booking => {
    const newBooking: Booking = {
      ...bookingData,
      id: generateBookingId(),
      createdAt: new Date().toISOString()
    };

    setState(prev => {
      // Update client info
      const updatedClients = prev.clients.map(c => {
        if (c.id === bookingData.clientId) {
          return {
            ...c,
            lastVisit: bookingData.date,
            visitCount: c.visitCount + 1,
            totalSpent: c.totalSpent + bookingData.totalPrice,
            loyaltyPoints: c.loyaltyPoints + Math.floor(bookingData.totalPrice / 10)
          };
        }
        return c;
      });

      return {
        ...prev,
        bookings: [...prev.bookings, newBooking],
        clients: updatedClients
      };
    });

    return newBooking;
  }, []);

  const addClient = useCallback((clientData: Omit<Client, 'id' | 'loyaltyPoints' | 'totalSpent' | 'lastVisit' | 'visitCount' | 'feedback'>): Client => {
    const newClient: Client = {
      ...clientData,
      id: generateClientId(),
      loyaltyPoints: 0,
      totalSpent: 0,
      lastVisit: '',
      visitCount: 0,
      feedback: []
    };

    setState(prev => ({
      ...prev,
      clients: [...prev.clients, newClient]
    }));

    return newClient;
  }, []);

  const updateBookingStatus = useCallback((bookingId: string, status: Booking['status']) => {
    setState(prev => ({
      ...prev,
      bookings: prev.bookings.map(b => b.id === bookingId ? { ...b, status } : b)
    }));
  }, []);

  const deleteBooking = useCallback((bookingId: string) => {
    setState(prev => ({
      ...prev,
      bookings: prev.bookings.filter(b => b.id !== bookingId)
    }));
  }, []);

  const updateClient = useCallback((clientId: string, updates: Partial<Client>) => {
    setState(prev => ({
      ...prev,
      clients: prev.clients.map(c => c.id === clientId ? { ...c, ...updates } : c)
    }));
  }, []);

  return {
    state,
    setActiveTab,
    loginAdmin,
    logoutAdmin,
    addBooking,
    addClient,
    updateBookingStatus,
    deleteBooking,
    updateClient
  };
};
