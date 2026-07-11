// ============================================
// STRIPE CHECKOUT - Payment Form (Ready for real Stripe integration)
// ============================================

import React, { useState } from 'react';

interface StripeCheckoutProps {
  amount: number;
  onSuccess: () => void;
}

// MOCK: Replace with real Stripe integration
// Steps for real Stripe:
// 1. npm install @stripe/stripe-js @stripe/react-stripe-js
// 2. Get Publishable Key from Stripe Dashboard
// 3. Create PaymentIntent on your backend
// 4. Use Elements provider and CardElement

export const StripeCheckout: React.FC<StripeCheckoutProps> = ({ amount, onSuccess }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardholder, setCardholder] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s/g, '').replace(/\D/g, '');
    const parts = v.match(/.{1,4}/g);
    return parts ? parts.join(' ').substring(0, 19) : '';
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\D/g, '');
    if (v.length >= 2) return v.substring(0, 2) + ' / ' + v.substring(2, 4);
    return v;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (cardNumber.replace(/\s/g, '').length < 16) { setError('Numero carta non valido'); return; }
    if (expiry.length < 7) { setError('Data scadenza non valida'); return; }
    if (cvc.length < 3) { setError('CVC non valido'); return; }

    setIsProcessing(true);

    // MOCK: Simulate Stripe payment processing
    // In real implementation, this would:
    // 1. Call your backend to create a PaymentIntent
    // 2. Use @stripe/stripe-js to confirm the payment
    // 3. Handle the result
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#ede0d0] p-5 shadow-sm space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-lg bg-[#635bff] flex items-center justify-center">
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z"/>
          </svg>
        </div>
        <h3 className="font-bold text-[#333333]">Pagamento Sicuro</h3>
        <span className="text-[10px] text-[#999] ml-auto">Powered by Stripe</span>
      </div>

      {/* Card Number */}
      <div>
        <label className="text-xs font-medium text-[#666666] mb-1 block">Numero Carta</label>
        <div className="relative">
          <input
            type="text"
            value={cardNumber}
            onChange={e => setCardNumber(formatCardNumber(e.target.value))}
            placeholder="4242 4242 4242 4242"
            maxLength={19}
            className="w-full px-4 py-3 rounded-xl border border-[#ede0d0] bg-[#f9f5f0] text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#c19a6b] text-sm font-mono"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
            <svg className="w-6 h-4 opacity-40" viewBox="0 0 48 16"><rect fill="#1a1f71" rx="2" width="48" height="16"/><path fill="#fff" d="M17.6 11.5l1.7-10h2.6l-1.7 10H17.6zM28.4 1.6c-.6-.2-1.1-.3-1.7-.3-1.9 0-3.2.9-3.2 2.3 0 1 .9 1.6 1.6 1.9.7.3 1 .5 1 .8 0 .4-.6.6-1.1.6-1 0-1.9-.3-2.6-.5l-.4 2.4c.7.3 1.7.5 2.7.5 2 0 3.3-.9 3.3-2.3 0-.8-.5-1.4-1.6-1.9-.7-.3-1-.5-1-.8 0-.3.4-.5.9-.5.6 0 1.2.1 1.8.4l.5-2.4c-.6-.2-1.2-.2-1.7-.2zM35.5 1.5h-2l-1.7 10h2.5l.6-3.4h1.6c2.1 0 3.5-1.1 3.5-3.1 0-1.8-1.2-3.5-4.5-3.5zm-.5 5.3h-1l.5-3.1h1c1 0 1.6.5 1.6 1.3 0 .9-.7 1.8-2.1 1.8zM43.5 1.5l-2.4 10h2.5l2.4-10H43.5zM12.5 1.5L10 8.1 9.3 4.8C9 3.3 7.6 2 6 1.5H2L1.9 1.6c2.2.5 3.8 1.8 4.2 3.3l1.4 6.6h2.9l4.4-10h-2.9z"/></svg>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-[#666666] mb-1 block">Scadenza (MM / AA)</label>
          <input
            type="text"
            value={expiry}
            onChange={e => setExpiry(formatExpiry(e.target.value))}
            placeholder="12 / 28"
            maxLength={7}
            className="w-full px-4 py-3 rounded-xl border border-[#ede0d0] bg-[#f9f5f0] text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#c19a6b] text-sm font-mono"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-[#666666] mb-1 block">CVC</label>
          <input
            type="text"
            value={cvc}
            onChange={e => setCvc(e.target.value.replace(/\D/g, '').substring(0, 4))}
            placeholder="123"
            maxLength={4}
            className="w-full px-4 py-3 rounded-xl border border-[#ede0d0] bg-[#f9f5f0] text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#c19a6b] text-sm font-mono"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-[#666666] mb-1 block">Intestatario Carta</label>
        <input
          type="text"
          value={cardholder}
          onChange={e => setCardholder(e.target.value)}
          placeholder="MARIO ROSSI"
          className="w-full px-4 py-3 rounded-xl border border-[#ede0d0] bg-[#f9f5f0] text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#c19a6b] text-sm uppercase"
        />
      </div>

      {error && <p className="text-red-500 text-xs">{error}</p>}

      <button
        type="submit"
        disabled={isProcessing}
        className="w-full py-3.5 rounded-xl bg-[#635bff] hover:bg-[#4f49cc] disabled:opacity-50 text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
      >
        {isProcessing ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
            Elaborazione...
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            Paga &euro;{amount}
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-1 text-[10px] text-[#999]">
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
        Pagamento sicuro con crittografia SSL
      </div>
    </form>
  );
};

export default StripeCheckout;
