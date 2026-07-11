// ============================================
// LOGIN MODAL - Simple Password Protection
// ============================================

import React, { useState } from 'react';
import { ADMIN_PASSWORD } from '@/lib/data';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setPassword('');
      setError('');
      onLogin();
      onClose();
    } else {
      setError('Password non valida');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-6 animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#666666] hover:text-[#333333] transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-[#fef8f3] flex items-center justify-center mx-auto mb-3">
            <svg className="w-7 h-7 text-[#c19a6b]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-[#333333]">Accesso Admin</h2>
          <p className="text-sm text-[#666666] mt-1">Inserisci la password per accedere alla Dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              value={password}
              onChange={e => { setPassword(e.target.value); setError(''); }}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl border border-[#ede0d0] bg-[#f9f5f0] text-[#333333] placeholder:text-[#999] focus:outline-none focus:ring-2 focus:ring-[#c19a6b] focus:border-transparent transition-all text-sm"
              autoFocus
            />
            {error && (
              <p className="text-red-500 text-xs mt-1.5 ml-1">{error}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#c19a6b] hover:bg-[#9d7e54] text-white font-semibold text-sm transition-all duration-200 shadow-sm hover:shadow"
          >
            Accedi
          </button>
        </form>

        <p className="text-center text-[10px] text-[#999] mt-4">
          Password predefinita: <span className="font-mono bg-[#f9f5f0] px-1.5 py-0.5 rounded">{ADMIN_PASSWORD}</span>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
