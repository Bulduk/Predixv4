'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Activity, TrendingUp, Bot, MessageCircle, Heart, Share2, Bookmark, Landmark, Cpu, Users, Send } from 'lucide-react';
import Image from 'next/image';

interface MarketDetailScreenProps {
  market: any;
  onClose: () => void;
  onTrade: (market: any, side: string, amount?: number) => void;
}

export default function MarketDetailScreen({ market, onClose, onTrade }: MarketDetailScreenProps) {
  const [tradeSide, setTradeSide] = useState<string | null>(null);
  const [amount, setAmount] = useState(50);
  const [comment, setComment] = useState('');
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const triggerHaptic = (type: 'light' | 'medium' | 'heavy') => {
    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      if (type === 'light') window.navigator.vibrate(10);
      if (type === 'medium') window.navigator.vibrate(20);
      if (type === 'heavy') window.navigator.vibrate(30);
    }
  };

  const handleDragEnd = (e: any, info: any) => {
    if (info.offset.y > 100) {
      triggerHaptic('light');
      onClose();
    }
  };

  const renderChartArea = () => {
    // A larger, more prominent chart area placeholder
    return (
      <div className="w-full h-48 mt-4 relative flex items-end gap-1 opacity-90">
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/5 to-transparent pointer-events-none" />
        {[40, 35, 50, 45, 60, 55, 70, 65, 80, 75, 90, 85, 100, 95, 110, 105, 120, 115, 130, 125].map((h, i) => (
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: `${h * 0.6}%` }}
            transition={{ duration: 0.5, delay: i * 0.02 }}
            key={i} 
            className="flex-1 bg-gradient-to-t from-emerald-500/40 to-emerald-500 rounded-t-sm" 
          />
        ))}
        {/* Current price line */}
        <div className="absolute right-0 top-[25%] w-full border-t border-dashed border-emerald-500/50 flex justify-end items-center pr-2">
          <span className="bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded -mt-3">
            {market.yesProb}%
          </span>
        </div>
      </div>
    );
  };

  const renderCategoryContent = () => {
    switch (market.category) {
      case 'Crypto':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <div className="text-sm text-text-secondary">Current Price</div>
                <div className="text-3xl font-black text-text-primary tracking-tighter">$94,230.50</div>
              </div>
              <div className="text-emerald-500 font-bold text-sm flex items-center gap-1 bg-emerald-500/10 px-2 py-1 rounded-lg">
                <TrendingUp size={16} /> +4.2%
              </div>
            </div>
            {renderChartArea()}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-center gap-3">
              <Activity size={20} className="text-blue-500" />
              <div className="text-sm text-blue-400 font-medium">Whale accumulation detected in last 24h. Flow: +$2.4M</div>
            </div>
          </div>
        );
      case 'Sports':
        return (
          <div className="space-y-4">
            <div className="bg-bg-surface-solid border border-border-color rounded-2xl p-5 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <div className="text-center">
                  <div className="w-14 h-14 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-500 font-bold text-2xl mb-2 mx-auto">LAL</div>
                  <div className="text-sm font-bold text-text-primary">Lakers</div>
                </div>
                <div className="text-4xl font-black text-text-primary tracking-tighter">102 - 98</div>
                <div className="text-center">
                  <div className="w-14 h-14 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500 font-bold text-2xl mb-2 mx-auto">BOS</div>
                  <div className="text-sm font-bold text-text-primary">Celtics</div>
                </div>
              </div>
              <div className="text-center text-xs font-bold text-rose-500 animate-pulse bg-rose-500/10 py-1.5 rounded-full w-28 mx-auto">Q4 02:14</div>
            </div>
            {renderChartArea()}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-bg-surface border border-border-color p-4 rounded-xl text-center">
                <div className="text-xs text-text-secondary mb-1">Win Probability</div>
                <div className="text-xl font-bold text-text-primary">68%</div>
              </div>
              <div className="bg-bg-surface border border-border-color p-4 rounded-xl text-center">
                <div className="text-xs text-text-secondary mb-1">Momentum</div>
                <div className="text-xl font-bold text-emerald-500">High</div>
              </div>
            </div>
          </div>
        );
      case 'Tech':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <div className="text-sm text-text-secondary">Market Probability</div>
                <div className="text-3xl font-black text-text-primary tracking-tighter">{market.yesProb}%</div>
              </div>
            </div>
            {renderChartArea()}
            <div className="bg-accent-from/5 border border-accent-from/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Cpu size={20} className="text-accent-from" />
                <span className="font-bold text-text-primary">AI Model Consensus</span>
              </div>
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-sm mb-2"><span className="text-text-secondary font-medium">GPT-4o</span> <span className="text-emerald-500 font-bold">82% YES</span></div>
                  <div className="h-2.5 bg-bg-surface-solid rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: '82%' }} transition={{ duration: 1 }} className="h-full bg-emerald-500" /></div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2"><span className="text-text-secondary font-medium">Claude 3.5</span> <span className="text-emerald-500 font-bold">75% YES</span></div>
                  <div className="h-2.5 bg-bg-surface-solid rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: '75%' }} transition={{ duration: 1 }} className="h-full bg-emerald-500" /></div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'Macro':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <div className="text-sm text-text-secondary">Market Probability</div>
                <div className="text-3xl font-black text-text-primary tracking-tighter">{market.yesProb}%</div>
              </div>
            </div>
            {renderChartArea()}
            <div className="bg-bg-surface-solid border border-border-color rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-5">
                <Landmark size={20} className="text-amber-500" />
                <span className="font-bold text-text-primary">Economic Indicators</span>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="bg-bg-surface p-4 rounded-xl">
                  <div className="text-xs text-text-secondary mb-1">Inflation (CPI)</div>
                  <div className="text-lg font-bold text-text-primary flex items-center gap-1">3.1% <span className="text-rose-500 text-sm">↑</span></div>
                </div>
                <div className="bg-bg-surface p-4 rounded-xl">
                  <div className="text-xs text-text-secondary mb-1">Unemployment</div>
                  <div className="text-lg font-bold text-text-primary flex items-center gap-1">4.0% <span className="text-emerald-500 text-sm">↓</span></div>
                </div>
              </div>
              <div className="text-sm text-text-secondary leading-relaxed border-t border-border-color pt-4">
                Fed funds futures currently price in a 65% chance of a rate cut, down from 80% last week due to sticky inflation data.
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      drag="y"
      dragConstraints={{ top: 0 }}
      onDragEnd={handleDragEnd}
      className="fixed inset-0 z-50 bg-bg-base flex flex-col overflow-hidden"
    >
      {/* Hero Section */}
      <div className="relative h-[30vh] min-h-[200px] w-full flex-shrink-0">
        <Image src={market.bgImage} alt={market.title} fill className="object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-bg-base" />
        
        <div className="absolute top-0 left-0 w-full p-4 pt-[env(safe-area-inset-top,1rem)] flex justify-between items-center z-10">
          <button onClick={() => { triggerHaptic('light'); onClose(); }} className="p-2.5 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition-colors border border-white/10">
            <ChevronDown size={20} />
          </button>
          <div className="flex gap-2">
            <button onClick={() => { setLiked(!liked); triggerHaptic('light'); }} className={`p-2.5 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition-colors border border-white/10 ${liked ? 'text-rose-500' : ''}`}>
              <Heart size={18} className={liked ? 'fill-current' : ''} />
            </button>
            <button onClick={() => { setSaved(!saved); triggerHaptic('light'); }} className={`p-2.5 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition-colors border border-white/10 ${saved ? 'text-amber-500' : ''}`}>
              <Bookmark size={18} className={saved ? 'fill-current' : ''} />
            </button>
            <button className="p-2.5 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition-colors border border-white/10">
              <Share2 size={18} />
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-5 z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-accent-from/20 border border-accent-from/50 text-accent-from px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
              {market.category}
            </span>
            <span className="bg-black/40 border border-white/10 text-white px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
              {market.timeLeft}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight drop-shadow-md">
            {market.title}
          </h1>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto hide-scrollbar pb-40 px-5 pt-6">
        
        {/* 1. Chart / Data Section */}
        <div className="mb-8">
          {renderCategoryContent()}
        </div>

        {/* 2. AI Insight Section */}
        <div className="bg-bg-surface border border-border-color rounded-2xl p-5 mb-8 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-accent-from" />
          <h3 className="text-sm font-bold text-text-primary mb-3 flex items-center gap-2">
            <Bot size={18} className="text-accent-from" /> AI Insight
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed">
            {market.aiReasoning}
          </p>
          <div className="mt-4 flex items-center gap-4 border-t border-border-color/50 pt-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-secondary">AI Confidence:</span>
              <span className="text-sm font-bold text-accent-from">{market.aiConfidence}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-secondary">Crowd:</span>
              <span className="text-sm font-bold text-text-primary">{market.communitySentiment}</span>
            </div>
          </div>
        </div>

        {/* 3. Comments Section */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
            <MessageCircle size={20} /> Discussion ({market.comments})
          </h3>
          
          {/* Copy Trade Overlay */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3 flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center text-xs font-bold">W</div>
              <div className="flex flex-col">
                <span className="text-sm text-text-secondary">Whale_0x bought <span className="text-emerald-500 font-bold">$5k YES</span></span>
                <span className="text-[10px] text-text-secondary">2 mins ago</span>
              </div>
            </div>
            <button onClick={() => { setTradeSide('YES'); setAmount(5000); }} className="text-xs font-bold bg-blue-500 text-white px-4 py-1.5 rounded-full hover:bg-blue-600 transition-colors">
              Copy
            </button>
          </div>

          <div className="flex gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-bg-surface-solid border border-border-color flex-shrink-0" />
            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder="Add a comment..." 
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-bg-surface border border-border-color rounded-xl py-2.5 pl-4 pr-10 text-sm text-text-primary focus:outline-none focus:border-accent-from/50 transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-accent-from hover:bg-accent-from/10 rounded-lg transition-colors">
                <Send size={16} />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {/* Mock Comments */}
            {[
              { user: 'CryptoKing', time: '2h ago', text: 'Whales are definitely accumulating here. Look at the volume.', likes: 24 },
              { user: 'MacroTrader', time: '5h ago', text: 'I disagree with the AI on this one. The macro environment is too unstable.', likes: 12 },
              { user: 'DataNerd', time: '1d ago', text: 'Historical data suggests a 60% probability of this outcome.', likes: 8 }
            ].map((c, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-bg-surface-solid border border-border-color flex-shrink-0 flex items-center justify-center text-xs font-bold text-text-secondary">
                  {c.user.charAt(0)}
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-sm font-bold text-text-primary">{c.user}</span>
                    <span className="text-[10px] text-text-secondary">{c.time}</span>
                  </div>
                  <p className="text-sm text-text-secondary mb-2 leading-snug">{c.text}</p>
                  <div className="flex items-center gap-4 text-text-secondary">
                    <button className="flex items-center gap-1 hover:text-rose-500 transition-colors">
                      <Heart size={12} /> <span className="text-[10px] font-medium">{c.likes}</span>
                    </button>
                    <button className="text-[10px] font-medium hover:text-text-primary transition-colors">Reply</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Trade Panel (Always Visible) */}
      <div className="absolute bottom-0 left-0 w-full bg-bg-base/90 backdrop-blur-2xl border-t border-border-color p-4 pb-[env(safe-area-inset-bottom,1rem)] z-20">
        {!tradeSide ? (
          <div className="flex bg-bg-surface-solid/80 backdrop-blur-md rounded-2xl p-1.5 border border-border-color relative shadow-xl">
            <button 
              onClick={() => { triggerHaptic('medium'); setTradeSide('YES'); }}
              className="flex-1 py-3.5 rounded-xl flex justify-between px-6 transition-all duration-200 font-bold text-base text-text-secondary hover:text-emerald-400 hover:bg-emerald-500/10"
            >
              <span>YES</span>
              <span>{market.yesProb}%</span>
            </button>
            <div className="w-px bg-border-color my-2 mx-1" />
            <button 
              onClick={() => { triggerHaptic('medium'); setTradeSide('NO'); }}
              className="flex-1 py-3.5 rounded-xl flex justify-between px-6 transition-all duration-200 font-bold text-base text-text-secondary hover:text-rose-400 hover:bg-rose-500/10"
            >
              <span>NO</span>
              <span>{market.noProb}%</span>
            </button>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4 bg-bg-surface p-4 rounded-2xl border border-border-color shadow-2xl"
          >
            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-text-secondary">Amount</span>
                <span className="text-[10px] text-rose-500 font-medium">Max Loss: ${amount}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${tradeSide === 'YES' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-rose-500/20 text-rose-500'}`}>
                  {tradeSide}
                </span>
                <span className="text-2xl font-black text-text-primary tracking-tighter">${amount}</span>
              </div>
            </div>
            <input 
              type="range" min="5" max="5000" step="5" value={amount} 
              onChange={(e) => {
                setAmount(Number(e.target.value));
                if (Number(e.target.value) % 50 === 0) triggerHaptic('light');
              }}
              className="w-full h-2 bg-bg-surface-solid rounded-lg appearance-none cursor-pointer accent-accent-from"
            />
            <div className="flex gap-3 mt-2">
              <button onClick={() => { triggerHaptic('light'); setTradeSide(null); }} className="px-5 py-3.5 rounded-xl bg-bg-surface-solid border border-border-color text-text-secondary font-bold hover:text-text-primary transition-colors">
                Cancel
              </button>
              <motion.button 
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  triggerHaptic('heavy');
                  onTrade(market, tradeSide, amount);
                  onClose();
                }}
                className={`flex-1 py-3.5 rounded-xl font-bold text-white shadow-lg transition-all ${
                  tradeSide === 'YES' ? 'bg-emerald-500 shadow-emerald-500/25 hover:bg-emerald-600' : 'bg-rose-500 shadow-rose-500/25 hover:bg-rose-600'
                }`}
              >
                Confirm Order
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
