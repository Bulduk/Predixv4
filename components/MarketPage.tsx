'use client';

import { useState } from 'react';
import { Search, Filter, Heart, Share2, Bookmark, Bot, Activity, Users, Clock, TrendingUp, Zap, Globe, Cpu, Bitcoin, Landmark, Vote, Trophy, Film, FlaskConical, Gavel } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import CloseMarketModal from './CloseMarketModal';

const CATEGORIES = [
  { id: 'ai', name: 'AI / Tech', icon: <Cpu size={16} /> },
  { id: 'crypto', name: 'Crypto', icon: <Bitcoin size={16} /> },
  { id: 'macro', name: 'Macro / Economy', icon: <Landmark size={16} /> },
  { id: 'politics', name: 'Politics', icon: <Vote size={16} /> },
  { id: 'sports', name: 'Sports', icon: <Trophy size={16} /> },
  { id: 'entertainment', name: 'Entertainment / Culture', icon: <Film size={16} /> },
  { id: 'world', name: 'World Events', icon: <Globe size={16} /> },
  { id: 'experimental', name: 'Experimental', icon: <FlaskConical size={16} /> },
];

const FILTER_CHIPS = ['All', 'YES trending', 'NO trending', 'High Volume', 'Ending Soon', 'New'];

// Mock Data Generator based on category
const getMockMarkets = (category: string) => {
  return [
    { id: `${category}-1`, title: `Will ${category} see a major breakthrough this month?`, yes: 65, no: 35, vol: '$1.2M', time: '2d 14h', img: `https://picsum.photos/seed/${category}1/400/200` },
    { id: `${category}-2`, title: `Is the current trend in ${category} sustainable?`, yes: 42, no: 58, vol: '$850K', time: '5h 30m', img: `https://picsum.photos/seed/${category}2/400/200` },
    { id: `${category}-3`, title: `New regulations affecting ${category} by EOY?`, yes: 88, no: 12, vol: '$3.4M', time: '14d 2h', img: `https://picsum.photos/seed/${category}3/400/200` },
    { id: `${category}-4`, title: `Top player in ${category} to announce acquisition?`, yes: 30, no: 70, vol: '$2.1M', time: '1d 8h', img: `https://picsum.photos/seed/${category}4/400/200` },
  ];
};

export default function MarketPage() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);
  const [activeFilter, setActiveFilter] = useState('All');
  const [resolvingMarket, setResolvingMarket] = useState<any>(null);

  const currentCategoryName = CATEGORIES.find(c => c.id === activeCategory)?.name || '';
  const markets = getMockMarkets(activeCategory);

  return (
    <div className="w-full h-full bg-bg-base overflow-y-auto pb-28 hide-scrollbar relative">
      
      {/* Sticky Header Area */}
      <div className="sticky top-0 z-30 bg-bg-base/80 backdrop-blur-2xl border-b border-border-color pt-[env(safe-area-inset-top,1rem)]">
        
        {/* Top Bar: Category Name & Icons */}
        <div className="flex items-center justify-between px-4 py-4">
          <h1 className="text-2xl font-bold text-text-primary">{currentCategoryName}</h1>
          <div className="flex items-center gap-3 text-text-primary">
            <button className="p-2 bg-bg-surface border border-border-color rounded-full hover:bg-bg-surface-solid transition-colors">
              <Search size={18} />
            </button>
            <button className="p-2 bg-bg-surface border border-border-color rounded-full hover:bg-bg-surface-solid transition-colors">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {/* Category Selector (Horizontal Scroll) */}
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto hide-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all text-sm font-medium border ${
                activeCategory === cat.id 
                  ? 'bg-accent-from text-white border-accent-from shadow-[0_0_15px_rgba(var(--color-accent-from),0.3)]' 
                  : 'bg-bg-surface text-text-secondary border-border-color hover:text-text-primary'
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 px-4 pb-4 overflow-x-auto hide-scrollbar">
          {FILTER_CHIPS.map(chip => (
            <button
              key={chip}
              onClick={() => setActiveFilter(chip)}
              className={`px-3 py-1.5 rounded-full whitespace-nowrap text-xs font-bold transition-colors border ${
                activeFilter === chip
                  ? 'bg-text-primary text-bg-base border-text-primary'
                  : 'bg-transparent text-text-secondary border-border-color hover:border-text-secondary'
              }`}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content (Vertical Scroll) */}
      <div className="px-4 py-6 space-y-8">
        
        {/* A. Featured (1 large card) */}
        <section>
          <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
            <Zap size={18} className="text-accent-from" /> Featured
          </h2>
          <FeaturedCard market={markets[0]} onResolve={setResolvingMarket} />
        </section>

        {/* Conditional Special Section */}
        {activeCategory === 'crypto' && <SpecialSection title="Whale Activity" icon={<Activity size={18} className="text-blue-500" />} desc="Large institutional inflows detected in ETH markets." />}
        {activeCategory === 'ai' && <SpecialSection title="AI Suggestions" icon={<Bot size={18} className="text-emerald-500" />} desc="Models predict a 78% chance of AGI breakthroughs by 2027." />}
        {activeCategory === 'macro' && <SpecialSection title="Economic Events" icon={<Landmark size={18} className="text-amber-500" />} desc="Fed rate decision expected tomorrow at 2:00 PM EST." />}
        {activeCategory === 'entertainment' && <SpecialSection title="Sentiment Signals" icon={<Heart size={18} className="text-rose-500" />} desc="Social sentiment for upcoming blockbuster is overwhelmingly positive." />}

        {/* B. Live Markets (Horizontal Scroll) */}
        <section>
          <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
            <Activity size={18} className="text-rose-500" /> Live Markets
          </h2>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4">
            {markets.slice(1).map(m => <StandardCard key={m.id} market={m} onResolve={setResolvingMarket} />)}
          </div>
        </section>

        {/* C. Trending (Horizontal Scroll) */}
        <section>
          <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-emerald-500" /> Trending
          </h2>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4">
            {markets.map(m => <StandardCard key={m.id + 'trend'} market={m} onResolve={setResolvingMarket} />)}
          </div>
        </section>

        {/* D. New Markets (Horizontal Scroll) */}
        <section>
          <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
            <SparklesIcon /> New Markets
          </h2>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4">
            {markets.slice(0, 2).map(m => <StandardCard key={m.id + 'new'} market={m} onResolve={setResolvingMarket} />)}
          </div>
        </section>

      </div>

      {/* Modals */}
      <AnimatePresence>
        {resolvingMarket && (
          <CloseMarketModal market={resolvingMarket} onClose={() => setResolvingMarket(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function SparklesIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>;
}

function FeaturedCard({ market, onResolve }: { market: any, onResolve: (m: any) => void }) {
  return (
    <div className="w-full bg-bg-surface border border-border-color rounded-3xl overflow-hidden shadow-lg relative">
      <div className="h-40 w-full relative">
        <Image src={market.img} alt={market.title} fill className="object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-surface to-transparent" />
        <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white border border-white/10 flex items-center gap-1">
          <Clock size={12} /> {market.time}
        </div>
      </div>
      
      <div className="p-5 pt-0 relative z-10">
        <h3 className="text-xl font-bold text-text-primary mb-4 leading-tight">{market.title}</h3>
        
        <div className="flex gap-3 mb-5">
          <button className="flex-1 py-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 rounded-xl font-bold flex justify-between px-4 hover:bg-emerald-500/20 transition-colors">
            <span>YES</span>
            <span>{market.yes}%</span>
          </button>
          <button className="flex-1 py-3 bg-rose-500/10 border border-rose-500/30 text-rose-500 rounded-xl font-bold flex justify-between px-4 hover:bg-rose-500/20 transition-colors">
            <span>NO</span>
            <span>{market.no}%</span>
          </button>
        </div>

        <div className="flex items-center justify-between border-t border-border-color pt-4">
          <div className="flex items-center gap-4 text-sm text-text-secondary font-medium">
            <span className="flex items-center gap-1"><Activity size={14} /> {market.vol}</span>
          </div>
          <div className="flex items-center gap-3 text-text-secondary">
            <button className="hover:text-rose-500 transition-colors"><Heart size={18} /></button>
            <button className="hover:text-amber-500 transition-colors"><Bookmark size={18} /></button>
            <button className="hover:text-emerald-500 transition-colors"><Share2 size={18} /></button>
            <button className="hover:text-accent-from transition-colors"><Bot size={18} /></button>
            <button onClick={() => onResolve(market)} className="hover:text-purple-500 transition-colors ml-2"><Gavel size={18} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StandardCard({ market, onResolve }: { market: any, onResolve: (m: any) => void }) {
  return (
    <div className="w-[280px] flex-shrink-0 bg-bg-surface border border-border-color rounded-3xl p-4 flex flex-col shadow-md">
      <div className="flex items-center justify-between mb-3 text-xs text-text-secondary font-medium">
        <span className="flex items-center gap-1"><Activity size={12} /> {market.vol}</span>
        <span className="flex items-center gap-1"><Clock size={12} /> {market.time}</span>
      </div>
      
      <h3 className="text-sm font-bold text-text-primary mb-4 leading-snug flex-1">{market.title}</h3>
      
      <div className="flex gap-2 mb-4">
        <button className="flex-1 py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 rounded-lg text-xs font-bold flex justify-between px-2 hover:bg-emerald-500/20 transition-colors">
          <span>YES</span>
          <span>{market.yes}%</span>
        </button>
        <button className="flex-1 py-2 bg-rose-500/10 border border-rose-500/30 text-rose-500 rounded-lg text-xs font-bold flex justify-between px-2 hover:bg-rose-500/20 transition-colors">
          <span>NO</span>
          <span>{market.no}%</span>
        </button>
      </div>

      <div className="flex items-center justify-between border-t border-border-color pt-3 text-text-secondary">
        <div className="flex items-center gap-3">
          <button className="hover:text-rose-500 transition-colors"><Heart size={16} /></button>
          <button className="hover:text-amber-500 transition-colors"><Bookmark size={16} /></button>
          <button className="hover:text-emerald-500 transition-colors"><Share2 size={16} /></button>
        </div>
        <div className="flex items-center gap-3">
          <button className="hover:text-accent-from transition-colors"><Bot size={16} /></button>
          <button onClick={() => onResolve(market)} className="hover:text-purple-500 transition-colors"><Gavel size={16} /></button>
        </div>
      </div>
    </div>
  );
}

function SpecialSection({ title, icon, desc }: { title: string, icon: React.ReactNode, desc: string }) {
  return (
    <div className="bg-gradient-to-r from-accent-from/10 to-accent-to/10 border border-accent-from/20 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
      <div className="mt-0.5 bg-bg-surface p-2 rounded-full border border-border-color shadow-sm">
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-bold text-text-primary mb-1">{title}</h3>
        <p className="text-xs text-text-secondary leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
