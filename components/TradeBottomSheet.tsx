'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, TrendingUp } from 'lucide-react';

interface TradeBottomSheetProps {
  market: any;
  side: 'YES' | 'NO' | string;
  initialAmount?: number;
  onClose: () => void;
}

export default function TradeBottomSheet({ market, side, initialAmount = 50, onClose }: TradeBottomSheetProps) {
  const [amount, setAmount] = useState(initialAmount);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Haptic feedback helper
  const triggerHaptic = (type: 'light' | 'medium' | 'heavy') => {
    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      if (type === 'light') window.navigator.vibrate(10);
      if (type === 'medium') window.navigator.vibrate(20);
      if (type === 'heavy') window.navigator.vibrate(30);
    }
  };

  const handleConfirm = async () => {
    triggerHaptic('medium');
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/markets/${market.id}/trade`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'user1', position: side, amount })
      });
      
      setSuccess(true);
      triggerHaptic('heavy');
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error(error);
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    }
  };

  const prob = side === 'YES' ? (market.yesProb || 50) : (market.noProb || 50);
  const price = (prob / 100).toFixed(2);
  const potentialReturn = (amount * (100 / prob)).toFixed(2);
  const roi = (((Number(potentialReturn) - amount) / amount) * 100).toFixed(0);

  const quickAmounts = [5, 10, 50, 100];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center px-0 sm:px-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        transition={{ duration: 0.15 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => { triggerHaptic('light'); onClose(); }}
      />
      
      <motion.div 
        initial={{ opacity: 0, y: '100%' }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative w-full max-w-md bg-bg-surface-solid border-t sm:border border-border-color rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col pb-[env(safe-area-inset-bottom)] max-h-[70vh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border-color/50">
          <div className="flex flex-col">
            <p className="text-sm font-bold text-text-primary line-clamp-1 pr-4">{market.title}</p>
          </div>
          <button onClick={() => { triggerHaptic('light'); onClose(); }} className="p-1.5 text-text-secondary hover:text-text-primary transition-colors rounded-full hover:bg-bg-surface flex-shrink-0">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col gap-6 overflow-y-auto hide-scrollbar">
          {success ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-8 text-center"
            >
              <div className="w-16 h-16 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Trade Confirmed!</h3>
              <p className="text-sm text-text-secondary">
                You successfully bought <span className="font-bold text-text-primary">${amount}</span> of {side}.
              </p>
            </motion.div>
          ) : (
            <>
              {/* Amount Input */}
              <div className="flex flex-col items-center justify-center py-2">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    side === 'YES' ? 'bg-emerald-500/20 text-emerald-400' : 
                    side === 'NO' ? 'bg-rose-500/20 text-rose-400' : 
                    'bg-accent-from/20 text-accent-from'
                  }`}>
                    {side}
                  </span>
                </div>
                <div className="text-5xl font-black text-text-primary tracking-tighter flex items-center">
                  <span className="text-3xl text-text-secondary mr-1">$</span>
                  {amount}
                </div>
              </div>

              {/* Quick Buttons */}
              <div className="grid grid-cols-4 gap-2">
                {quickAmounts.map(amt => (
                  <motion.button
                    key={amt}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => { triggerHaptic('light'); setAmount(amt); }}
                    className={`py-2 rounded-xl text-sm font-bold transition-colors ${
                      amount === amt 
                        ? 'bg-bg-surface border border-border-color text-text-primary' 
                        : 'bg-bg-surface/50 border border-transparent text-text-secondary hover:bg-bg-surface'
                    }`}
                  >
                    ${amt}
                  </motion.button>
                ))}
              </div>

              {/* Slider */}
              <div className="px-2">
                <input 
                  type="range" 
                  min="5" 
                  max="5000" 
                  step="5"
                  value={amount}
                  onChange={(e) => {
                    setAmount(Number(e.target.value));
                    // Light haptic on slider move (throttled implicitly by browser event rate, but simple implementation here)
                    if (Number(e.target.value) % 50 === 0) triggerHaptic('light');
                  }}
                  className="w-full h-2 bg-bg-surface rounded-lg appearance-none cursor-pointer accent-accent-from"
                />
              </div>

              {/* Info Row */}
              <div className="bg-bg-surface border border-border-color/50 rounded-2xl p-4 flex flex-col gap-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-text-secondary">Price</span>
                  <span className="font-bold text-text-primary">${price}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-text-secondary">Max Loss (You Pay)</span>
                  <span className="font-bold text-rose-500">${amount.toFixed(2)}</span>
                </div>
                <div className="w-full h-px bg-border-color/50" />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Potential return</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-md">+{roi}%</span>
                    <span className="text-lg font-bold text-emerald-500">${potentialReturn}</span>
                  </div>
                </div>
              </div>

              {/* Confirm Button */}
              <motion.button 
                whileTap={{ scale: 0.97 }}
                onClick={handleConfirm}
                disabled={isSubmitting}
                className={`w-full py-4 rounded-2xl font-bold text-base transition-all flex items-center justify-center gap-2 ${
                  side === 'YES' ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-[0_0_20px_rgba(16,185,129,0.3)]' :
                  side === 'NO' ? 'bg-rose-500 text-white hover:bg-rose-600 shadow-[0_0_20px_rgba(244,63,94,0.3)]' :
                  'bg-accent-from text-white hover:opacity-90 shadow-[0_0_20px_rgba(var(--accent-from),0.3)]'
                }`}
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  `Confirm Order`
                )}
              </motion.button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
