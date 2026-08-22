import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Radio,
  Bell,
  AlertTriangle,
  CheckCircle2,
  Phone,
  CreditCard,
  MapPin,
  Clock,
  Send,
  Zap,
  Shield,
  Smartphone,
  Check,
  ChevronRight,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

export const AlertsPanel: React.FC = () => {
  const { alerts, acknowledgeAlert, triggerMockAlert, setActiveTab, setSelectedCaseId } = useStore();
  const [filterPriority, setFilterPriority] = useState<'ALL' | 'P1_CRITICAL' | 'P2_HIGH' | 'P3_TACTICAL'>('ALL');

  const filteredAlerts = alerts.filter((alt) => {
    if (filterPriority === 'ALL') return true;
    return alt.priority === filterPriority;
  });

  const criticalCount = alerts.filter((a) => a.priority === 'P1_CRITICAL').length;
  const highCount = alerts.filter((a) => a.priority === 'P2_HIGH').length;
  const tacticalCount = alerts.filter((a) => a.priority === 'P3_TACTICAL').length;
  const unacknowledgedCount = alerts.filter((a) => !a.acknowledged).length;

  const alertStatsData = [
    { name: 'P1 CRITICAL', count: criticalCount, color: '#C81E1E' },
    { name: 'P2 HIGH', count: highCount, color: '#FFD100' },
    { name: 'P3 TACTICAL', count: tacticalCount, color: '#888888' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner with Clean Spacing */}
      <div className="bg-[#111111] border-2 border-black p-6 sm:p-7 brutal-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 bg-[#FFD100] border-2 border-black flex items-center justify-center text-black brutal-shadow-sm shrink-0">
              <Radio className="w-6 h-6" />
            </div>
            <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] tracking-wide leading-none">
              TACTICAL FIELD ALERTS & DISPATCH FEED
            </h2>
          </div>
          <p className="text-xs text-[#888888] font-mono mt-2">
            Real-time push broadcasts dispatched to Field Intercept Units, PCR Vans & Cyber Narcotics QRT.
          </p>
        </div>

        {/* Simulate New Push Button */}
        <button
          onClick={() => triggerMockAlert('P1_CRITICAL', 'Real-time Darknet drop broadcast detected in Sector 35. High probability Meth consignment.')}
          className="px-4 py-2.5 bg-[#FFD100] hover:bg-[#ffe04d] text-black font-mono font-extrabold text-xs tracking-wider border-2 border-black brutal-shadow brutal-btn flex items-center space-x-2 cursor-pointer shrink-0"
        >
          <Zap className="w-4 h-4" />
          <span>+ SIMULATE LIVE BROADCAST</span>
        </button>
      </div>

      {/* Visual Telemetry Summary Strip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#141414] border-2 border-black p-5 brutal-shadow">
          <div className="text-xs font-mono text-[#888888] uppercase font-bold tracking-wider">TOTAL BROADCASTS</div>
          <div className="font-anton text-5xl sm:text-6xl text-white mt-1 leading-none">{alerts.length}</div>
        </div>

        <div className="bg-[#141414] border-2 border-[#C81E1E] p-5 brutal-shadow">
          <div className="text-xs font-mono text-[#C81E1E] uppercase font-bold tracking-wider">P1 CRITICAL ALERTS</div>
          <div className="font-anton text-5xl sm:text-6xl text-[#C81E1E] mt-1 leading-none">{criticalCount}</div>
        </div>

        <div className="bg-[#141414] border-2 border-[#FFD100] p-5 brutal-shadow">
          <div className="text-xs font-mono text-[#FFD100] uppercase font-bold tracking-wider">P2 HIGH PRIORITY</div>
          <div className="font-anton text-5xl sm:text-6xl text-[#FFD100] mt-1 leading-none">{highCount}</div>
        </div>

        <div className="bg-[#141414] border-2 border-black p-5 brutal-shadow">
          <div className="text-xs font-mono text-emerald-400 uppercase font-bold tracking-wider">PENDING OFFICER ACK</div>
          <div className="font-anton text-5xl sm:text-6xl text-emerald-400 mt-1 leading-none">{unacknowledgedCount}</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 font-mono text-xs">
        {(['ALL', 'P1_CRITICAL', 'P2_HIGH', 'P3_TACTICAL'] as const).map((pri) => (
          <button
            key={pri}
            onClick={() => setFilterPriority(pri)}
            className={`px-3.5 py-1.5 border-2 font-bold transition-all cursor-pointer ${
              filterPriority === pri
                ? 'bg-[#FFD100] text-black border-black brutal-shadow-sm'
                : 'bg-[#181818] text-[#888888] border-[#333333] hover:text-white'
            }`}
          >
            {pri.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Alert Feed List (Tactical Push Card Style) */}
      <div className="space-y-4">
        {filteredAlerts.map((alt) => {
          const isCritical = alt.priority === 'P1_CRITICAL';
          const isHigh = alt.priority === 'P2_HIGH';

          return (
            <div
              key={alt.id}
              className={`p-5 border-3 bg-[#131313] brutal-shadow transition-all ${
                !alt.acknowledged && isCritical
                  ? 'border-[#C81E1E] brutal-shadow-red animate-critical-pulse'
                  : !alt.acknowledged && isHigh
                  ? 'border-[#FFD100] brutal-shadow-yellow'
                  : 'border-[#262626]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                <div className="flex items-center space-x-2.5">
                  <div
                    className={`w-7 h-7 border-2 border-black flex items-center justify-center text-xs font-mono font-extrabold ${
                      isCritical
                        ? 'bg-[#C81E1E] text-white'
                        : isHigh
                        ? 'bg-[#FFD100] text-black'
                        : 'bg-[#333333] text-white'
                    }`}
                  >
                    {isCritical ? 'P1' : isHigh ? 'P2' : 'P3'}
                  </div>
                  <div>
                    <span className="font-mono font-extrabold text-sm text-[#F5F5F0]">
                      {alt.title}
                    </span>
                    <span className="text-[10px] font-mono text-[#888888] block">
                      {alt.timestamp} • DISPATCH RELAY ID: #{alt.id}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  {alt.acknowledged ? (
                    <span className="text-[10px] font-mono font-bold text-emerald-400 flex items-center space-x-1 bg-[#0D2413] px-2 py-0.5 border border-emerald-800">
                      <Check className="w-3 h-3" />
                      <span>OFFICER ACKNOWLEDGED</span>
                    </span>
                  ) : (
                    <button
                      onClick={() => acknowledgeAlert(alt.id)}
                      className="px-3 py-1 bg-[#1C1C1C] hover:bg-emerald-500 text-white hover:text-black font-mono font-bold text-xs border border-[#444444] transition-all cursor-pointer"
                    >
                      ACKNOWLEDGE
                    </button>
                  )}
                </div>
              </div>

              {/* Message Payload */}
              <p className="text-xs font-mono text-[#CCCCCC] leading-relaxed mb-3 bg-[#0A0A0A] p-3 border border-[#222222]">
                {alt.message}
              </p>

              {/* Actionable Intelligence Pill Row */}
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                {alt.suspectAlias && (
                  <span className="bg-[#1C1C1C] px-2 py-0.5 border border-[#333333] text-[#FFD100] font-bold">
                    Target: {alt.suspectAlias}
                  </span>
                )}
                {alt.extractedPhone && (
                  <span className="bg-[#1C1C1C] px-2 py-0.5 border border-[#333333] text-emerald-400 font-bold flex items-center space-x-1">
                    <Phone className="w-3 h-3" />
                    <span>{alt.extractedPhone}</span>
                  </span>
                )}
                {alt.extractedUPI && (
                  <span className="bg-[#1C1C1C] px-2 py-0.5 border border-[#333333] text-[#FFD100] font-bold flex items-center space-x-1">
                    <CreditCard className="w-3 h-3" />
                    <span>{alt.extractedUPI}</span>
                  </span>
                )}
                {alt.dropLocation && (
                  <span className="bg-[#1C1C1C] px-2 py-0.5 border border-[#333333] text-[#FF8080] font-bold flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{alt.dropLocation}</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
