'use client';

import { useState } from 'react';
import { ShieldCheck, TrendingUp, Settings, BarChart2, Target, Briefcase, Users, Bot, Palette, Copy, MessageCircle, UserPlus, Wallet, ArrowUpRight, ArrowDownRight, History } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeType } from './AppContainer';

interface ProfilePageProps {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

type ProfileTab = 'predictions' | 'performance' | 'portfolio' | 'activity';
type WalletType = 'system' | 'connected';

export default function ProfilePage({ theme, setTheme }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>('portfolio');
  const [activeWallet, setActiveWallet] = useState<WalletType>('system');
  const [isFollowing, setIsFollowing] = useState(false);
  const [isCopying, setIsCopying] = useState(false);

  const cycleTheme = () => {
    if (theme === 'theme-dark') setTheme('theme-green');
    else if (theme === 'theme-green') setTheme('theme-orange');
    else setTheme('theme-dark');
  };

  return (
    <div className="w-full h-full bg-bg-base overflow-y-auto hide-scrollbar pb-28 relative">
      {/* Cover Background */}
      <div className="absolute top-0 left-0 w-full h-48 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-from/40 to-accent-to/20" />
        <div className="absolute inset-0 backdrop-blur-3xl" />
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-bg-base to-transparent" />
      </div>

      {/* Header Info */}
      <div className="relative z-10 px-4 pt-[calc(env(safe-area-inset-top,1rem)+3rem)] flex flex-col items-center text-center">
        <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-bg-base mb-3 shadow-xl">
          <Image src="https://picsum.photos/id/1025/200/200" alt="Profile" fill className="object-cover" referrerPolicy="no-referrer" />
        </div>
        <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2 justify-center">
          Jordan Lee <ShieldCheck size={20} className="text-accent-from" />
        </h1>
        <p className="text-text-secondary text-sm mb-4">@jordan_trades</p>
        
        {/* Top Stats */}
        <div className="flex items-center justify-center gap-6 mb-6 w-full max-w-xs">
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-text-primary">{isFollowing ? '12.4k' : '12.4k'}</span>
            <span className="text-[10px] text-text-secondary uppercase tracking-wider">Followers</span>
          </div>
          <div className="w-px h-8 bg-border-color" />
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-text-primary">68%</span>
            <span className="text-[10px] text-text-secondary uppercase tracking-wider">Winrate</span>
          </div>
          <div className="w-px h-8 bg-border-color" />
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-text-primary">342</span>
            <span className="text-[10px] text-text-secondary uppercase tracking-wider">Trades</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 mb-6 w-full overflow-x-auto hide-scrollbar justify-center">
          <button 
            onClick={() => setIsFollowing(!isFollowing)}
            className={`flex items-center gap-2 px-5 py-2.5 font-bold rounded-full text-sm transition-all ${isFollowing ? 'bg-bg-surface border border-border-color text-text-primary' : 'bg-text-primary text-bg-base hover:opacity-90'}`}
          >
            <UserPlus size={16} /> {isFollowing ? 'Following' : 'Follow'}
          </button>
          <button 
            onClick={() => setIsCopying(!isCopying)}
            className={`flex items-center gap-2 px-5 py-2.5 font-bold rounded-full text-sm transition-all ${isCopying ? 'bg-accent-from text-white' : 'bg-accent-from/10 text-accent-from border border-accent-from/20 hover:bg-accent-from/20'}`}
          >
            <Copy size={16} /> {isCopying ? 'Copying' : 'Copy Trade'}
          </button>
          <button className="p-2.5 bg-bg-surface border border-border-color text-text-primary rounded-full flex items-center justify-center hover:bg-bg-surface-solid transition-colors">
            <MessageCircle size={18} />
          </button>
          <button onClick={cycleTheme} className="p-2.5 bg-bg-surface border border-border-color text-text-primary rounded-full flex items-center justify-center hover:bg-bg-surface-solid transition-colors">
            <Palette size={18} />
          </button>
        </div>

        {/* AI Analysis Card */}
        <div className="w-full bg-gradient-to-r from-accent-from/10 to-accent-to/10 border border-accent-from/20 rounded-2xl p-4 mb-6 text-left flex items-start gap-3">
          <Bot size={20} className="text-accent-from flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-xs font-bold text-accent-from uppercase tracking-wider mb-1">AI Profile Analysis</h3>
            <ul className="text-sm text-text-primary space-y-1">
              <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-text-primary" /> Strong momentum trader</li>
              <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-text-primary" /> High risk appetite in crypto</li>
              <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-text-primary" /> Consistent macro wins</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tab System */}
      <div className="sticky top-0 z-20 bg-bg-base/80 backdrop-blur-xl border-b border-border-color px-4 flex gap-6 overflow-x-auto hide-scrollbar pt-2">
        <TabButton active={activeTab === 'portfolio'} onClick={() => setActiveTab('portfolio')} label="Portfolio" />
        <TabButton active={activeTab === 'performance'} onClick={() => setActiveTab('performance')} label="Performance" />
        <TabButton active={activeTab === 'predictions'} onClick={() => setActiveTab('predictions')} label="Predictions" />
        <TabButton active={activeTab === 'activity'} onClick={() => setActiveTab('activity')} label="Activity" />
      </div>

      {/* Tab Content */}
      <div className="p-4">
        <AnimatePresence mode="wait">
          {activeTab === 'portfolio' && (
            <motion.div key="portfolio" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <PortfolioSection activeWallet={activeWallet} setActiveWallet={setActiveWallet} />
            </motion.div>
          )}
          {activeTab === 'performance' && (
            <motion.div key="performance" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <PerformanceSection />
            </motion.div>
          )}
          {activeTab === 'predictions' && (
            <motion.div key="predictions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-center text-text-secondary py-8">
              Recent predictions will appear here.
            </motion.div>
          )}
          {activeTab === 'activity' && (
            <motion.div key="activity" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-center text-text-secondary py-8">
              Social activity will appear here.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`pb-3 text-sm font-bold whitespace-nowrap relative transition-colors ${active ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
    >
      {label}
      {active && (
        <motion.div layoutId="profile-tab" className="absolute bottom-0 left-0 w-full h-0.5 bg-text-primary rounded-t-full" />
      )}
    </button>
  );
}

function PerformanceSection() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Trust Score" value="92" highlight />
        <StatCard label="Total ROI" value="+156%" color="text-emerald-500" />
        <StatCard label="Winrate" value="68%" />
        <StatCard label="Avg Return" value="+12.4%" />
        <StatCard label="Total Trades" value="342" />
        <StatCard label="Risk Level" value="High" color="text-rose-500" />
      </div>
    </div>
  );
}

function StatCard({ label, value, highlight, color }: { label: string, value: string, highlight?: boolean, color?: string }) {
  return (
    <div className={`bg-bg-surface border border-border-color rounded-2xl p-4 flex flex-col ${highlight ? 'bg-accent-from/5 border-accent-from/20' : ''}`}>
      <span className="text-[10px] text-text-secondary uppercase tracking-wider mb-1">{label}</span>
      <span className={`text-xl font-bold ${highlight ? 'text-accent-from' : color || 'text-text-primary'}`}>{value}</span>
    </div>
  );
}

function PortfolioSection({ activeWallet, setActiveWallet }: { activeWallet: WalletType, setActiveWallet: (w: WalletType) => void }) {
  return (
    <div className="space-y-6">
      {/* Wallet Selector */}
      <div className="flex bg-bg-surface border border-border-color rounded-xl p-1">
        <button 
          onClick={() => setActiveWallet('system')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${activeWallet === 'system' ? 'bg-bg-surface-solid text-text-primary shadow-sm' : 'text-text-secondary hover:text-text-primary'}`}
        >
          System Wallet
        </button>
        <button 
          onClick={() => setActiveWallet('connected')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${activeWallet === 'connected' ? 'bg-bg-surface-solid text-text-primary shadow-sm' : 'text-text-secondary hover:text-text-primary'}`}
        >
          Connected Wallet
        </button>
      </div>

      {/* Total Balance */}
      <div className="flex flex-col items-center py-4">
        <span className="text-sm text-text-secondary mb-1">Total Balance</span>
        <h2 className="text-4xl font-bold text-text-primary mb-2">$24,592.45</h2>
        <div className="flex items-center gap-1 text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
          <ArrowUpRight size={16} />
          <span className="text-sm font-bold">+5.2% ($1,240)</span>
        </div>
      </div>

      {/* AI Portfolio Insight */}
      <div className="bg-bg-surface border border-border-color rounded-2xl p-4 flex items-start gap-3">
        <Bot size={18} className="text-accent-from flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold text-text-primary mb-1">AI Portfolio Insight</h4>
          <p className="text-xs text-text-secondary">Portfolio is high risk. Overexposed to crypto markets (72%). Consider diversifying into macro predictions.</p>
        </div>
      </div>

      {/* Assets List */}
      <div>
        <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-3">Assets</h3>
        <div className="space-y-2">
          <AssetRow icon="USDC" name="USD Coin" amount="12,450.00" value="$12,450.00" />
          <AssetRow icon="ETH" name="Ethereum" amount="3.45" value="$10,842.45" />
          <AssetRow icon="SOL" name="Solana" amount="45.2" value="$1,300.00" />
        </div>
      </div>

      {/* Active Positions */}
      <div>
        <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-3">Active Positions</h3>
        <div className="space-y-3">
          <PositionCard title="BTC > $100k EOY" side="YES" amount="$500" pnl="+$120" pnlColor="text-emerald-500" />
          <PositionCard title="Fed cuts rates May" side="NO" amount="$250" pnl="-$45" pnlColor="text-rose-500" />
        </div>
      </div>
    </div>
  );
}

function AssetRow({ icon, name, amount, value }: { icon: string, name: string, amount: string, value: string }) {
  return (
    <div className="flex items-center justify-between bg-bg-surface border border-border-color p-3 rounded-xl">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-bg-surface-solid flex items-center justify-center text-xs font-bold text-text-primary border border-border-color">
          {icon}
        </div>
        <div>
          <div className="text-sm font-bold text-text-primary">{name}</div>
          <div className="text-xs text-text-secondary">{amount}</div>
        </div>
      </div>
      <div className="text-sm font-bold text-text-primary">{value}</div>
    </div>
  );
}

function PositionCard({ title, side, amount, pnl, pnlColor }: { title: string, side: string, amount: string, pnl: string, pnlColor: string }) {
  return (
    <div className="bg-bg-surface border border-border-color p-4 rounded-xl flex flex-col gap-2 cursor-pointer hover:border-accent-from transition-colors">
      <div className="flex justify-between items-start">
        <span className="text-sm font-medium text-text-primary">{title}</span>
        <span className={`text-xs font-bold px-2 py-1 rounded ${side === 'YES' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-rose-500/20 text-rose-500'}`}>
          {side}
        </span>
      </div>
      <div className="flex justify-between items-end mt-2">
        <div className="flex flex-col">
          <span className="text-[10px] text-text-secondary uppercase">Position</span>
          <span className="text-sm font-bold text-text-primary">{amount}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-text-secondary uppercase">P&L</span>
          <span className={`text-sm font-bold ${pnlColor}`}>{pnl}</span>
        </div>
      </div>
    </div>
  );
}
