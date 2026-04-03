'use client';

import { useState, useEffect, memo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TabType } from './AppContainer';
import { Bot, Activity, Clock, Heart, Bookmark, Search, Filter, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import TradeBottomSheet from './TradeBottomSheet';
import MarketDetailScreen from './MarketDetailScreen';

interface HomeFeedProps {
  onNavigate: (tab: TabType) => void;
}

const FEED_DATA = [
  {
    id: 1,
    title: 'Bitcoin will break $100k before EOY',
    category: 'Crypto',
    timeLeft: '45 Days',
    bgImage: 'https://picsum.photos/seed/btc/800/400',
    aiConfidence: '78% YES',
    aiReasoning: 'Strong on-chain accumulation and upcoming network upgrade support bullish momentum.',
    communitySentiment: '65% YES',
    yesProb: 65,
    noProb: 35,
    likes: 1240,
    comments: 342,
  },
  {
    id: 2,
    title: 'SpaceX Starship reaches orbit today?',
    category: 'Tech',
    timeLeft: 'Live',
    bgImage: 'https://picsum.photos/seed/spacex/800/400',
    aiConfidence: '92% YES',
    aiReasoning: 'Weather conditions are optimal and pre-flight checks passed without issues.',
    communitySentiment: '88% YES',
    yesProb: 88,
    noProb: 12,
    likes: 856,
    comments: 124,
  },
  {
    id: 3,
    title: 'Fed cuts rates by 50bps in next meeting',
    category: 'Macro',
    timeLeft: '5 Days',
    bgImage: 'https://picsum.photos/seed/fed/800/400',
    aiConfidence: '45% YES',
    aiReasoning: 'Inflation data remains sticky, making a 50bps cut less likely than 25bps.',
    communitySentiment: '30% YES',
    yesProb: 30,
    noProb: 70,
    likes: 432,
    comments: 89,
  },
  {
    id: 4,
    title: 'Lakers to win the NBA Championship 2026?',
    category: 'Sports',
    timeLeft: '3 Months',
    bgImage: 'https://picsum.photos/seed/lakers/800/400',
    aiConfidence: '35% YES',
    aiReasoning: 'Team chemistry is improving, but injury risks remain high for key players.',
    communitySentiment: '42% YES',
    yesProb: 42,
    noProb: 58,
    likes: 2100,
    comments: 534,
  },
  {
    id: 5,
    title: 'Taylor Swift announces new album this year?',
    category: 'Music',
    timeLeft: '2 Weeks',
    bgImage: 'https://picsum.photos/seed/music/800/400',
    aiConfidence: '85% YES',
    aiReasoning: 'Recent studio bookings and social media hints strongly suggest an upcoming release.',
    communitySentiment: '90% YES',
    yesProb: 90,
    noProb: 10,
    likes: 3400,
    comments: 890,
  }
];

export default function HomeFeed({ onNavigate }: HomeFeedProps) {
  const [tradeSide, setTradeSide] = useState<'YES' | 'NO' | string | null>(null);
  const [selectedMarket, setSelectedMarket] = useState<any>(null);
  const [detailMarket, setDetailMarket] = useState<any>(null);
  const [tradeAmount, setTradeAmount] = useState<number>(50);

  const handleTrade = useCallback((market: any, side: string, amount: number = 50) => {
    setSelectedMarket(market);
    setTradeSide(side);
    setTradeAmount(amount);
  }, []);

  const handleOpenDetail = useCallback((market: any) => {
    setDetailMarket(market);
  }, []);

  return (
    <div className="w-full h-full bg-bg-base overflow-y-auto pb-28 hide-scrollbar relative">
      {/* Sticky Header */}
      <div className="sticky top-0 z-30 bg-bg-base/80 backdrop-blur-2xl border-b border-border-color pt-[env(safe-area-inset-top,1rem)]">
        <div className="flex items-center justify-between px-4 py-4">
          <h1 className="text-2xl font-bold text-text-primary">Home</h1>
          <div className="flex items-center gap-3 text-text-primary">
            <button className="p-2 bg-bg-surface border border-border-color rounded-full hover:bg-bg-surface-solid transition-colors">
              <Search size={18} />
            </button>
            <button className="p-2 bg-bg-surface border border-border-color rounded-full hover:bg-bg-surface-solid transition-colors">
              <Filter size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Leaderboard (Horizontal Scroll) */}
      <div className="w-full overflow-x-auto hide-scrollbar py-4 px-4 border-b border-border-color/50">
        <div className="flex gap-4">
          {[
            { name: 'Whale_0x', pnl: '+$45.2K', rank: 1 },
            { name: 'CryptoKing', pnl: '+$32.1K', rank: 2 },
            { name: 'AlphaSeeker', pnl: '+$28.4K', rank: 3 },
            { name: 'MacroTrader', pnl: '+$15.9K', rank: 4 },
            { name: 'DataNerd', pnl: '+$12.3K', rank: 5 },
          ].map((user) => (
            <div key={user.rank} className="flex-shrink-0 bg-bg-surface border border-border-color rounded-2xl p-3 flex items-center gap-3 min-w-[160px]">
              <div className="w-8 h-8 rounded-full bg-accent-from/20 text-accent-from flex items-center justify-center font-bold text-xs">
                #{user.rank}
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-text-primary">{user.name}</span>
                <span className="text-[10px] font-bold text-emerald-500">{user.pnl}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feed Content */}
      <div className="px-4 py-6 flex flex-col gap-6">
        {FEED_DATA.map((item) => (
          <FeedCard key={item.id} data={item} onTrade={handleTrade} onOpenDetail={handleOpenDetail} />
        ))}
      </div>

      {/* Trade Bottom Sheet */}
      <AnimatePresence>
        {tradeSide && selectedMarket && (
          <TradeBottomSheet 
            market={selectedMarket} 
            side={tradeSide} 
            initialAmount={tradeAmount}
            onClose={() => {
              setTradeSide(null);
              setSelectedMarket(null);
            }} 
          />
        )}
      </AnimatePresence>

      {/* Market Detail Screen */}
      <AnimatePresence>
        {detailMarket && (
          <MarketDetailScreen 
            market={detailMarket} 
            onClose={() => setDetailMarket(null)} 
            onTrade={handleTrade}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

const FeedCard = memo(function FeedCard({ data, onTrade, onOpenDetail }: { data: typeof FEED_DATA[0], onTrade: (market: any, side: string, amount?: number) => void, onOpenDetail: (market: any) => void }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [hoverSide, setHoverSide] = useState<string | null>(null);
  const [flowAnimation, setFlowAnimation] = useState<'YES' | 'NO' | 'BOTH' | null>(null);

  // Simulate live money flow
  useEffect(() => {
    const interval = setInterval(() => {
      const rand = Math.random();
      if (rand > 0.8) {
        setFlowAnimation('YES');
      } else if (rand > 0.6) {
        setFlowAnimation('NO');
      } else if (rand > 0.5) {
        setFlowAnimation('BOTH');
      } else {
        setFlowAnimation(null);
      }
      setTimeout(() => setFlowAnimation(null), 1500);
    }, 3000 + Math.random() * 4000);
    return () => clearInterval(interval);
  }, []);

  const triggerHaptic = (type: 'light' | 'medium') => {
    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(type === 'light' ? 10 : 20);
    }
  };

  const handleTradeClick = (e: React.MouseEvent, side: string) => {
    e.stopPropagation();
    triggerHaptic('medium');
    onTrade(data, side);
  };

  const getRoi = (prob: number) => {
    return ((100 / prob - 1) * 100).toFixed(0);
  };

  return (
    <motion.div 
      whileTap={{ scale: 0.98 }}
      onClick={() => onOpenDetail(data)}
      className="w-full bg-bg-surface border border-border-color rounded-3xl overflow-hidden shadow-lg flex flex-col cursor-pointer transition-colors hover:border-border-color/80"
    >
      {/* Image Header */}
      <div className="h-40 w-full relative">
        <Image 
          src={data.bgImage} 
          alt={data.title} 
          fill 
          className="object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-surface via-bg-surface/40 to-transparent" />
        
        {/* Top Badges */}
        <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-white border border-white/10 uppercase tracking-wider">
          {data.category}
        </div>
        <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-white border border-white/10 flex items-center gap-1.5">
          <Clock size={12} /> {data.timeLeft}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 pt-0 flex flex-col gap-3 relative z-10">
        {/* Title */}
        <h2 className="text-lg font-bold text-text-primary leading-snug line-clamp-2">
          {data.title}
        </h2>

        {/* Signal Layer (Smart Data Stack) */}
        <div className="flex flex-wrap gap-2">
          <div className="bg-accent-from/10 border border-accent-from/20 px-2 py-1 rounded-md flex items-center gap-1">
            <Bot size={12} className="text-accent-from" />
            <span className="text-[10px] font-bold text-accent-from">AI {data.aiConfidence}</span>
          </div>
          <div className="bg-bg-surface-solid border border-border-color px-2 py-1 rounded-md flex items-center gap-1">
            <Activity size={12} className="text-text-secondary" />
            <span className="text-[10px] font-bold text-text-secondary">Crowd {data.communitySentiment}</span>
          </div>
          {flowAnimation && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded-md flex items-center gap-1"
            >
              <span className="text-[10px] font-bold text-emerald-500 animate-pulse">High momentum</span>
            </motion.div>
          )}
        </div>

        {/* Soft Trade Bar */}
        <div className="flex bg-bg-surface-solid/50 backdrop-blur-md rounded-2xl p-1 border border-border-color/50 relative mt-1" onClick={e => e.stopPropagation()}>
          {/* Live Money Flow Animations */}
          <AnimatePresence>
            {(flowAnimation === 'YES' || flowAnimation === 'BOTH') && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: -20 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute left-1/4 -top-4 text-xs font-bold text-emerald-400 z-20 pointer-events-none drop-shadow-md"
              >
                +${Math.floor(Math.random() * 500) + 50}
              </motion.div>
            )}
            {(flowAnimation === 'NO' || flowAnimation === 'BOTH') && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 20 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute right-1/4 -bottom-4 text-xs font-bold text-rose-400 z-20 pointer-events-none drop-shadow-md"
              >
                +${Math.floor(Math.random() * 500) + 50}
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            onMouseEnter={() => { setHoverSide('YES'); triggerHaptic('light'); }}
            onMouseLeave={() => setHoverSide(null)}
            onTouchStart={() => { setHoverSide('YES'); triggerHaptic('light'); }}
            onTouchEnd={() => setHoverSide(null)}
            onClick={(e) => handleTradeClick(e, 'YES')}
            className={`relative flex-1 py-2.5 rounded-xl flex flex-col justify-center px-4 transition-all duration-200 font-bold text-sm overflow-hidden ${
              hoverSide === 'YES' 
                ? 'bg-emerald-500/10 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)] border border-emerald-500/30 scale-[1.02] z-10' 
                : 'text-text-secondary hover:text-emerald-400/70 border border-transparent'
            }`}
          >
            <div className="flex justify-between items-center w-full">
              <span>YES</span>
              <span>{data.yesProb}%</span>
            </div>
            <AnimatePresence>
              {hoverSide === 'YES' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-[10px] text-emerald-500/80 text-left mt-0.5"
                >
                  +{getRoi(data.yesProb)}% potential
                </motion.div>
              )}
            </AnimatePresence>
          </button>
          
          <button 
            onMouseEnter={() => { setHoverSide('NO'); triggerHaptic('light'); }}
            onMouseLeave={() => setHoverSide(null)}
            onTouchStart={() => { setHoverSide('NO'); triggerHaptic('light'); }}
            onTouchEnd={() => setHoverSide(null)}
            onClick={(e) => handleTradeClick(e, 'NO')}
            className={`relative flex-1 py-2.5 rounded-xl flex flex-col justify-center px-4 transition-all duration-200 font-bold text-sm overflow-hidden ${
              hoverSide === 'NO' 
                ? 'bg-rose-500/10 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.1)] border border-rose-500/30 scale-[1.02] z-10' 
                : 'text-text-secondary hover:text-rose-400/70 border border-transparent'
            }`}
          >
            <div className="flex justify-between items-center w-full">
              <span>NO</span>
              <span>{data.noProb}%</span>
            </div>
            <AnimatePresence>
              {hoverSide === 'NO' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-[10px] text-rose-500/80 text-left mt-0.5"
                >
                  +{getRoi(data.noProb)}% potential
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Copy Trade Overlay */}
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-2 flex items-center justify-between mt-1" onClick={e => e.stopPropagation()}>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center text-[10px] font-bold">W</div>
            <span className="text-[11px] text-text-secondary">Whale_0x bought <span className="text-emerald-500 font-bold">$5k YES</span></span>
          </div>
          <button onClick={(e) => { e.stopPropagation(); onTrade(data, 'YES', 5000); }} className="text-[10px] font-bold bg-blue-500 text-white px-3 py-1 rounded-full hover:bg-blue-600 transition-colors">
            Copy
          </button>
        </div>

        {/* Inline Social Bar */}
        <div className="flex items-center justify-between pt-2 mt-1 text-text-secondary opacity-70" onClick={e => e.stopPropagation()}>
          <div className="flex items-center gap-5">
            <motion.button whileTap={{ scale: 0.8 }} onClick={() => { setLiked(!liked); triggerHaptic('light'); }} className={`flex items-center gap-1.5 transition-colors ${liked ? 'text-rose-500' : 'hover:text-rose-500'}`}>
              <Heart size={14} className={liked ? 'fill-current' : ''} />
              <span className="text-[11px] font-medium">{data.likes + (liked ? 1 : 0)}</span>
            </motion.button>
            <motion.button whileTap={{ scale: 0.8 }} onClick={() => onOpenDetail(data)} className="flex items-center gap-1.5 hover:text-text-primary transition-colors">
              <MessageCircle size={14} />
              <span className="text-[11px] font-medium">{data.comments}</span>
            </motion.button>
            <motion.button whileTap={{ scale: 0.8 }} onClick={() => { setSaved(!saved); triggerHaptic('light'); }} className={`transition-colors ${saved ? 'text-amber-500' : 'hover:text-amber-500'}`}>
              <Bookmark size={14} className={saved ? 'fill-current' : ''} />
            </motion.button>
          </div>
          <motion.button whileTap={{ scale: 0.8 }} onClick={() => onOpenDetail(data)} className="hover:text-accent-from transition-colors flex items-center gap-1">
            <Bot size={14} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
});
