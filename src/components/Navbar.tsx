import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Shield,
  Radio,
  Volume2,
  VolumeX,
  FileText,
  AlertTriangle,
  MapPin,
  Fingerprint,
  MessageSquare,
  LayoutDashboard,
  LogOut,
  RefreshCw,
  Clock,
  Terminal,
  ChevronRight
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    officer,
    activeTab,
    setActiveTab,
    soundEnabled,
    toggleSound,
    logout,
    resetToDefaultSeed,
    alerts,
    conversations
  } = useStore();

  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) +
        ' IST'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const unreadAlertsCount = alerts.filter((a) => !a.acknowledged).length;
  const pendingApprovalsCount = conversations.filter((c) => !!c.pendingAiSuggestion).length;

  return (
    <header className="bg-[#0A0A0A]/95 backdrop-blur-md border-b-2 border-black sticky top-0 z-50 select-none shadow-xl">
      {/* Primary Clean Navigation Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        
        {/* Left: Brand Identity with breathing room */}
        <div
          className="flex items-center space-x-3 cursor-pointer group shrink-0"
          onClick={() => setActiveTab('dashboard')}
        >
          <div className="w-11 h-11 bg-[#FFD100] border-2 border-black flex items-center justify-center brutal-shadow-sm group-hover:scale-105 transition-transform">
            <Terminal className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center space-x-2.5">
              <span className="font-anton text-3xl sm:text-4xl tracking-wider text-[#F5F5F0]">
                PROJECT <span className="text-[#FFD100]">TRISHUL</span>
              </span>
              <span className="bg-[#8B0000] text-white text-xs font-mono font-extrabold px-2 py-0.5 uppercase border border-black brutal-shadow-sm">
                POLICE DEMO
              </span>
            </div>
            <span className="text-xs text-[#888888] font-mono block">
              CHANDIGARH CYBER NARCOTICS CELL
            </span>
          </div>
        </div>

        {/* Center: Main Navigation Tabs with Clear Active Indicators */}
        <nav className="hidden lg:flex items-center space-x-1.5 bg-[#121212] p-1.5 border-2 border-[#262626]">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-3.5 py-1.5 text-xs font-mono font-bold flex items-center space-x-1.5 transition-all ${
              activeTab === 'dashboard'
                ? 'bg-[#FFD100] text-black border border-black brutal-shadow-sm'
                : 'text-[#AAAAAA] hover:text-white hover:bg-[#1C1C1C]'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>COMMAND</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`px-3.5 py-1.5 text-xs font-mono font-bold flex items-center space-x-1.5 transition-all relative ${
              activeTab === 'chat'
                ? 'bg-[#FFD100] text-black border border-black brutal-shadow-sm'
                : 'text-[#AAAAAA] hover:text-white hover:bg-[#1C1C1C]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>CHATS</span>
            {pendingApprovalsCount > 0 && (
              <span className="bg-[#C81E1E] text-white text-[10px] px-1.5 font-extrabold animate-pulse">
                {pendingApprovalsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('unmasker')}
            className={`px-3.5 py-1.5 text-xs font-mono font-bold flex items-center space-x-1.5 transition-all ${
              activeTab === 'unmasker'
                ? 'bg-[#FFD100] text-black border border-black brutal-shadow-sm'
                : 'text-[#AAAAAA] hover:text-white hover:bg-[#1C1C1C]'
            }`}
          >
            <Fingerprint className="w-3.5 h-3.5" />
            <span>UNMASKER</span>
          </button>

          <button
            onClick={() => setActiveTab('heatmap')}
            className={`px-3.5 py-1.5 text-xs font-mono font-bold flex items-center space-x-1.5 transition-all ${
              activeTab === 'heatmap'
                ? 'bg-[#FFD100] text-black border border-black brutal-shadow-sm'
                : 'text-[#AAAAAA] hover:text-white hover:bg-[#1C1C1C]'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-[#C81E1E]" />
            <span>REAL MAP</span>
          </button>

          <button
            onClick={() => setActiveTab('alerts')}
            className={`px-3.5 py-1.5 text-xs font-mono font-bold flex items-center space-x-1.5 transition-all relative ${
              activeTab === 'alerts'
                ? 'bg-[#FFD100] text-black border border-black brutal-shadow-sm'
                : 'text-[#AAAAAA] hover:text-white hover:bg-[#1C1C1C]'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>ALERTS</span>
            {unreadAlertsCount > 0 && (
              <span className="bg-[#C81E1E] text-white text-[10px] px-1.5 font-bold">
                {unreadAlertsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('dossier')}
            className={`px-3.5 py-1.5 text-xs font-mono font-bold flex items-center space-x-1.5 transition-all ${
              activeTab === 'dossier'
                ? 'bg-[#FFD100] text-black border border-black brutal-shadow-sm'
                : 'text-[#AAAAAA] hover:text-white hover:bg-[#1C1C1C]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>DOSSIER 65B</span>
          </button>
        </nav>

        {/* Right: Officer Profile, Clock & Controls */}
        <div className="flex items-center space-x-3">
          {/* Live Clock Strip */}
          <div className="hidden sm:flex items-center space-x-1.5 bg-[#141414] border border-[#2A2A2A] px-2.5 py-1.5 text-xs font-mono text-[#EAEAE5]">
            <Clock className="w-3.5 h-3.5 text-[#FFD100]" />
            <span className="font-semibold">{currentTime || '03:18:00 IST'}</span>
          </div>

          {/* Officer Profile Card */}
          <div className="hidden md:flex items-center space-x-2 bg-[#161616] border-2 border-black px-3 py-1 text-left brutal-shadow-sm">
            <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
            <div>
              <div className="text-xs font-bold font-mono text-[#F5F5F0]">
                {officer.name}
              </div>
              <div className="text-[10px] font-mono text-[#FFD100]">
                {officer.badgeNumber}
              </div>
            </div>
          </div>

          {/* Sound FX Toggle */}
          <button
            onClick={toggleSound}
            title={soundEnabled ? 'Mute Tactical Audio' : 'Unmute Tactical Audio'}
            className="p-2 bg-[#161616] border-2 border-black hover:border-[#FFD100] text-[#EAEAE5] transition-all brutal-shadow-sm cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#FFD100]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#666666]" />
            )}
          </button>

          {/* Reset Demo Data */}
          <button
            onClick={() => {
              if (window.confirm('Reset all demo cases, chats, and extractions to original state?')) {
                resetToDefaultSeed();
              }
            }}
            title="Reset Demo Data"
            className="p-2 bg-[#161616] border-2 border-black hover:border-[#FFD100] text-[#888888] hover:text-[#FFD100] transition-all brutal-shadow-sm cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* Logout */}
          <button
            onClick={logout}
            title="Exit Session"
            className="p-2 bg-[#161616] border-2 border-black hover:border-[#C81E1E] text-[#888888] hover:text-[#C81E1E] transition-all brutal-shadow-sm cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Horizontal Navigation Tabs */}
      <div className="lg:hidden flex items-center overflow-x-auto space-x-1 px-4 py-2 bg-[#111111] border-t border-[#222222]">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`px-3 py-1 text-xs font-mono font-bold whitespace-nowrap ${
            activeTab === 'dashboard' ? 'bg-[#FFD100] text-black font-extrabold' : 'text-[#888888]'
          }`}
        >
          COMMAND
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`px-3 py-1 text-xs font-mono font-bold whitespace-nowrap ${
            activeTab === 'chat' ? 'bg-[#FFD100] text-black font-extrabold' : 'text-[#888888]'
          }`}
        >
          CHATS ({pendingApprovalsCount})
        </button>
        <button
          onClick={() => setActiveTab('unmasker')}
          className={`px-3 py-1 text-xs font-mono font-bold whitespace-nowrap ${
            activeTab === 'unmasker' ? 'bg-[#FFD100] text-black font-extrabold' : 'text-[#888888]'
          }`}
        >
          UNMASKER
        </button>
        <button
          onClick={() => setActiveTab('heatmap')}
          className={`px-3 py-1 text-xs font-mono font-bold whitespace-nowrap ${
            activeTab === 'heatmap' ? 'bg-[#FFD100] text-black font-extrabold' : 'text-[#888888]'
          }`}
        >
          REAL MAP
        </button>
        <button
          onClick={() => setActiveTab('alerts')}
          className={`px-3 py-1 text-xs font-mono font-bold whitespace-nowrap ${
            activeTab === 'alerts' ? 'bg-[#FFD100] text-black font-extrabold' : 'text-[#888888]'
          }`}
        >
          ALERTS ({unreadAlertsCount})
        </button>
        <button
          onClick={() => setActiveTab('dossier')}
          className={`px-3 py-1 text-xs font-mono font-bold whitespace-nowrap ${
            activeTab === 'dossier' ? 'bg-[#FFD100] text-black font-extrabold' : 'text-[#888888]'
          }`}
        >
          DOSSIER 65B
        </button>
      </div>
    </header>
  );
};
