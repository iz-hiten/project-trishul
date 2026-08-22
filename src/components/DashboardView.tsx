import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Shield,
  Radio,
  AlertTriangle,
  MessageSquare,
  Fingerprint,
  MapPin,
  FileText,
  Activity,
  Zap,
  TrendingUp,
  ArrowUpRight,
  Send,
  Eye,
  CheckCircle2,
  Lock,
  ChevronRight,
  Crosshair,
  BadgeAlert,
  ArrowRight,
  Skull,
  BarChart3,
  Layers,
  HelpCircle
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { ThreatLevel } from '../types';

// Chart data for high-impact forensic visualizations
const HOURLY_INTERCEPT_DATA = [
  { hour: '20:00', intercepts: 4, dangerLevel: 25 },
  { hour: '22:00', intercepts: 9, dangerLevel: 45 },
  { hour: '00:00', intercepts: 18, dangerLevel: 70 },
  { hour: '01:30', intercepts: 34, dangerLevel: 95 },
  { hour: '03:00', intercepts: 29, dangerLevel: 88 },
  { hour: '04:30', intercepts: 12, dangerLevel: 50 },
  { hour: '06:00', intercepts: 3, dangerLevel: 15 },
];

const SUBSTANCE_SECTOR_BREAKDOWN = [
  { substance: 'Crystal Meth', count: 18, fill: '#C81E1E' },
  { substance: 'Dutch MDMA', count: 14, fill: '#FFD100' },
  { substance: 'Hydro Cannabis', count: 9, fill: '#22C55E' },
  { substance: 'Pharma Tramadol', count: 7, fill: '#EAEAE5' },
];

const SECTOR_DANGER_INDEX = [
  { sector: 'Sec 25 / PU', threat: 92 },
  { sector: 'Sec 35 Hotel', threat: 85 },
  { sector: 'Ind. Area Ph-1', threat: 78 },
  { sector: 'IT Park / Kish', threat: 64 },
  { sector: 'Sec 22 Aroma', threat: 58 },
];

export const DashboardView: React.FC = () => {
  const {
    cases,
    conversations,
    suspects,
    alerts,
    auditLog,
    setActiveTab,
    setSelectedConversationId,
    setSelectedCaseId,
    triggerMockAlert,
  } = useStore();

  const [feedFilter, setFeedFilter] = useState<'ALL' | 'CRITICAL' | 'HIGH' | 'TELEGRAM' | 'SESSION'>('ALL');

  // Computed metrics
  const activeCasesCount = cases.filter((c) => c.status === 'ACTIVE_STING' || c.status === 'PENDING_APPROVAL').length;
  const flaggedChannelsToday = 28;
  const suspectsTrackedCount = suspects.length;
  const pendingApprovals = conversations.filter((c) => !!c.pendingAiSuggestion);
  const totalExtractionsCount = conversations.filter((c) => c.isExtracted || !!c.extractedData).length;

  const filteredConversations = conversations.filter((c) => {
    if (feedFilter === 'ALL') return true;
    if (feedFilter === 'CRITICAL') return c.threatLevel === 'CRITICAL';
    if (feedFilter === 'HIGH') return c.threatLevel === 'HIGH' || c.threatLevel === 'CRITICAL';
    if (feedFilter === 'TELEGRAM') return c.platform === 'TELEGRAM';
    if (feedFilter === 'SESSION') return c.platform === 'SESSION';
    return true;
  });

  const getThreatBadge = (level: ThreatLevel) => {
    switch (level) {
      case 'CRITICAL':
        return (
          <span className="bg-[#C81E1E] text-white px-3 py-1 text-xs font-extrabold font-mono tracking-wider animate-critical-pulse border-2 border-black flex items-center space-x-1.5">
            <Skull className="w-3.5 h-3.5 text-white" />
            <span>CRITICAL THREAT</span>
          </span>
        );
      case 'HIGH':
        return (
          <span className="bg-[#FFD100] text-black px-3 py-1 text-xs font-extrabold font-mono tracking-wider border-2 border-black">
            HIGH THREAT
          </span>
        );
      case 'MEDIUM':
        return (
          <span className="bg-[#F5F5F0] text-black px-2.5 py-0.5 text-xs font-bold font-mono tracking-wider border border-black">
            MEDIUM
          </span>
        );
      case 'LOW':
      default:
        return (
          <span className="bg-[#2A2A2A] text-[#CCCCCC] px-2.5 py-0.5 text-xs font-mono tracking-wider">
            LOW PRIORITY
          </span>
        );
    }
  };

  return (
    <div className="space-y-8 relative z-10 pb-16">
      {/* 1. Live Threat Ticker Banner */}
      <div className="bg-[#120808] border-2 border-[#8B0000] p-4 brutal-shadow-red flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
        <div className="flex items-center space-x-3 overflow-hidden">
          <span className="bg-[#C81E1E] text-white px-3.5 py-1.5 font-extrabold text-xs tracking-wider uppercase flex items-center space-x-2 shrink-0 border border-black animate-pulse">
            <Radio className="w-4 h-4" />
            <span>DARKNET RADAR ACTIVE</span>
          </span>
          <div className="truncate text-[#F5F5F0] font-semibold text-xs sm:text-sm">
            {alerts[0] ? (
              <span>
                <strong className="text-[#FFD100]">[{alerts[0].locationSector}]</strong> {alerts[0].title}: {alerts[0].message}
              </span>
            ) : (
              'Surveillance active across 45 Sector Grid Nodes. No unhandled breach.'
            )}
          </div>
        </div>

        <button
          onClick={() => triggerMockAlert('P1_CRITICAL', 'Real-time Darknet drop broadcast detected in Sector 35. High probability Meth consignment.')}
          className="px-4 py-2 bg-[#8B0000] hover:bg-[#C81E1E] text-white border-2 border-black text-xs font-bold tracking-wider shrink-0 transition-colors cursor-pointer flex items-center space-x-2 brutal-shadow-sm"
        >
          <Zap className="w-4 h-4 text-[#FFD100]" />
          <span>+ SIMULATE LIVE THREAT</span>
        </button>
      </div>

      {/* 2. Step-by-Step Clear Operational Flow Guide */}
      <div className="bg-[#111111] border-3 border-black p-6 sm:p-8 brutal-shadow">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-[#262626] pb-4 mb-6 gap-3">
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 bg-[#FFD100] border-2 border-black flex items-center justify-center text-black font-extrabold shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] uppercase tracking-wide leading-none">
                FORENSIC INVESTIGATION WORKFLOW
              </h2>
              <p className="text-xs font-mono text-[#888888] mt-1.5">
                Follow steps 01 to 04 to execute under-cover stings, uncover suspect UPI KYC, and generate court evidence.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono text-[#FFD100] font-bold bg-[#1C1C1C] px-3.5 py-1.5 border border-[#333333] shrink-0 self-start sm:self-auto uppercase tracking-wider">
            SELECT A STEP TO JUMP
          </span>
        </div>

        {/* 4 Interactive Step Cards with Large Bold Headings */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Step 1 */}
          <div
            onClick={() => setActiveTab('chat')}
            className="p-5 bg-[#161616] border-2 border-[#2A2A2A] hover:border-[#FFD100] cursor-pointer transition-all hover:-translate-y-1 group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-extrabold bg-[#222222] text-[#FFD100] px-2.5 py-1 border border-[#444444]">
                STEP 01
              </span>
              <ArrowRight className="w-4 h-4 text-[#666666] group-hover:text-[#FFD100]" />
            </div>
            <h3 className="font-anton text-2xl sm:text-3xl text-[#F5F5F0] group-hover:text-[#FFD100] uppercase tracking-wide">
              INTERCEPT CHATS
            </h3>
            <p className="text-xs font-mono text-[#888888] mt-2 leading-relaxed">
              Tap encrypted Telegram / Session darknet drug vendor channels.
            </p>
          </div>

          {/* Step 2 */}
          <div
            onClick={() => setActiveTab('chat')}
            className="p-5 bg-[#1A1400] border-2 border-[#FFD100] cursor-pointer transition-all hover:-translate-y-1 group brutal-shadow-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-extrabold bg-[#FFD100] text-black px-2.5 py-1 border border-black">
                STEP 02 • ACTION
              </span>
              <ArrowRight className="w-4 h-4 text-[#FFD100]" />
            </div>
            <h3 className="font-anton text-2xl sm:text-3xl text-[#FFD100] uppercase tracking-wide">
              APPROVE AI STING
            </h3>
            <p className="text-xs font-mono text-[#CCCCCC] mt-2 leading-relaxed">
              Authorize AI undercover persona to coax seller into sending payment QR.
            </p>
          </div>

          {/* Step 3 */}
          <div
            onClick={() => setActiveTab('unmasker')}
            className="p-5 bg-[#161616] border-2 border-[#2A2A2A] hover:border-[#FFD100] cursor-pointer transition-all hover:-translate-y-1 group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-extrabold bg-[#222222] text-[#FFD100] px-2.5 py-1 border border-[#444444]">
                STEP 03
              </span>
              <ArrowRight className="w-4 h-4 text-[#666666] group-hover:text-[#FFD100]" />
            </div>
            <h3 className="font-anton text-2xl sm:text-3xl text-[#F5F5F0] group-hover:text-[#FFD100] uppercase tracking-wide">
              UNMASK & EXTRACT
            </h3>
            <p className="text-xs font-mono text-[#888888] mt-2 leading-relaxed">
              Extract NPCI UPI VPA, Bank KYC, phone & stylometric linguistic match.
            </p>
          </div>

          {/* Step 4 */}
          <div
            onClick={() => setActiveTab('dossier')}
            className="p-5 bg-[#161616] border-2 border-[#2A2A2A] hover:border-[#C81E1E] cursor-pointer transition-all hover:-translate-y-1 group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-extrabold bg-[#222222] text-[#FF8080] px-2.5 py-1 border border-[#444444]">
                STEP 04
              </span>
              <ArrowRight className="w-4 h-4 text-[#666666] group-hover:text-[#C81E1E]" />
            </div>
            <h3 className="font-anton text-2xl sm:text-3xl text-[#F5F5F0] group-hover:text-[#C81E1E] uppercase tracking-wide">
              COURT DOSSIER
            </h3>
            <p className="text-xs font-mono text-[#888888] mt-2 leading-relaxed">
              Generate court-certified Section 65B PDF evidence with SHA-256 seal.
            </p>
          </div>
        </div>
      </div>

      {/* 3. High Impact Key Metric Cards with Massive Numbers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1 */}
        <div
          onClick={() => setActiveTab('chat')}
          className="bg-[#111111] border-3 border-black brutal-shadow p-6 cursor-pointer hover:border-[#FFD100] transition-all group"
        >
          <div className="flex items-center justify-between text-xs font-mono text-[#888888] mb-2 uppercase font-bold tracking-wider">
            <span>MONITORED CHANNELS</span>
            <MessageSquare className="w-5 h-5 text-[#FFD100]" />
          </div>
          <div className="font-anton text-6xl sm:text-7xl lg:text-8xl text-[#FFD100] leading-none my-2">
            {flaggedChannelsToday}
          </div>
          <div className="mt-3 flex items-center justify-between text-xs font-mono">
            <span className="text-[#CCCCCC]">Telegram / Session</span>
            <span className="text-emerald-400 font-bold">+12 Today</span>
          </div>
        </div>

        {/* Metric 2: Pending Sting Approvals */}
        <div
          onClick={() => setActiveTab('chat')}
          className={`bg-[#111111] border-3 brutal-shadow p-6 cursor-pointer transition-all ${
            pendingApprovals.length > 0
              ? 'border-[#C81E1E] brutal-shadow-red animate-critical-pulse'
              : 'border-black'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono text-[#888888] mb-2 uppercase font-bold tracking-wider">
            <span className="text-[#C81E1E]">PENDING AI STINGS</span>
            <AlertTriangle className="w-5 h-5 text-[#C81E1E]" />
          </div>
          <div className="font-anton text-6xl sm:text-7xl lg:text-8xl text-[#C81E1E] leading-none my-2">
            0{pendingApprovals.length}
          </div>
          <div className="mt-3 flex items-center justify-between text-xs font-mono">
            <span className="text-[#FF8080] font-bold uppercase">Officer Action Needed</span>
            <span className="text-[#FFD100]">Review & Transmit →</span>
          </div>
        </div>

        {/* Metric 3: Extracted UPI & Phone Nodes */}
        <div
          onClick={() => setActiveTab('unmasker')}
          className="bg-[#111111] border-3 border-black brutal-shadow p-6 cursor-pointer hover:border-emerald-400 transition-all group"
        >
          <div className="flex items-center justify-between text-xs font-mono text-[#888888] mb-2 uppercase font-bold tracking-wider">
            <span>UPI & PHONE EXTRACTS</span>
            <Fingerprint className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="font-anton text-6xl sm:text-7xl lg:text-8xl text-emerald-400 leading-none my-2">
            {totalExtractionsCount}
          </div>
          <div className="mt-3 flex items-center justify-between text-xs font-mono">
            <span className="text-[#CCCCCC]">NPCI Bank VPAs</span>
            <span className="text-emerald-400 font-bold">100% Verified</span>
          </div>
        </div>

        {/* Metric 4: Section 65B Dossiers Generated */}
        <div
          onClick={() => setActiveTab('dossier')}
          className="bg-[#111111] border-3 border-black brutal-shadow p-6 cursor-pointer hover:border-white transition-all group"
        >
          <div className="flex items-center justify-between text-xs font-mono text-[#888888] mb-2 uppercase font-bold tracking-wider">
            <span>LEGAL DOSSIERS READY</span>
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div className="font-anton text-6xl sm:text-7xl lg:text-8xl text-white leading-none my-2">
            0{cases.length}
          </div>
          <div className="mt-3 flex items-center justify-between text-xs font-mono">
            <span className="text-[#CCCCCC]">Section 65B Certified</span>
            <span className="text-[#FFD100] font-bold">Download PDF →</span>
          </div>
        </div>
      </div>

      {/* 4. Forensic Telemetry Visualizations (Area Chart + Bar Chart) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Hourly Darknet Surge Index (Area Chart - 7 cols) */}
        <div className="lg:col-span-7 bg-[#111111] border-3 border-black brutal-shadow p-6">
          <div className="flex items-start justify-between border-b-2 border-[#262626] pb-4 mb-4">
            <div>
              <span className="text-xs font-mono text-[#FFD100] uppercase font-bold tracking-widest block">
                NIGHTTIME SURGE TELEMETRY
              </span>
              <h3 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] uppercase tracking-wide">
                DARKNET INTERCEPT VELOCITY (IST)
              </h3>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold px-2.5 py-1 bg-[#0D2413] border border-emerald-800 shrink-0">
              PEAK: 01:00 AM - 03:30 AM
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={HOURLY_INTERCEPT_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIntercepts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C81E1E" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#C81E1E" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="hour" stroke="#666666" tick={{ fill: '#888888', fontSize: 11, fontFamily: 'monospace' }} />
                <YAxis stroke="#666666" tick={{ fill: '#888888', fontSize: 11, fontFamily: 'monospace' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0A0A0A',
                    borderColor: '#FFD100',
                    borderWidth: '2px',
                    fontFamily: 'monospace',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="intercepts" stroke="#FFD100" strokeWidth={2.5} fillOpacity={1} fill="url(#colorIntercepts)" name="Active Intercepts" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-3 border-t border-[#222222] flex items-center justify-between text-xs font-mono text-[#888888]">
            <span>Correlation: Corresponds with dead-drop deliveries near university corridors.</span>
            <span className="text-[#FFD100] font-bold">SHA-256 VERIFIED</span>
          </div>
        </div>

        {/* Right: Substance Classification (Bar Chart - 5 cols) */}
        <div className="lg:col-span-5 bg-[#111111] border-3 border-black brutal-shadow p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between border-b-2 border-[#262626] pb-4 mb-4">
              <div>
                <span className="text-xs font-mono text-[#FFD100] uppercase font-bold tracking-widest block">
                  SUBSTANCE TAXONOMY
                </span>
                <h3 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] uppercase tracking-wide">
                  NARCOTIC CLASSIFICATION
                </h3>
              </div>
              <span className="text-xs font-mono text-[#888888] shrink-0">NDPS CAT. 1</span>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SUBSTANCE_SECTOR_BREAKDOWN} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                  <XAxis type="number" stroke="#666666" tick={{ fill: '#888888', fontSize: 11, fontFamily: 'monospace' }} />
                  <YAxis dataKey="substance" type="category" stroke="#666666" tick={{ fill: '#F5F5F0', fontSize: 11, fontFamily: 'monospace' }} width={100} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0A0A0A',
                      borderColor: '#C81E1E',
                      borderWidth: '2px',
                      fontFamily: 'monospace',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" fill="#FFD100" name="Flagged Channels" barSize={16}>
                    {SUBSTANCE_SECTOR_BREAKDOWN.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#222222] flex items-center justify-between text-xs font-mono">
            <span className="text-[#AAAAAA]">Primary Threat:</span>
            <span className="text-[#C81E1E] font-bold">Crystal Meth & Imported Dutch MDMA</span>
          </div>
        </div>
      </div>

      {/* 5. Live Intercepted Feeds & Active Stings Table */}
      <div className="bg-[#111111] border-3 border-black brutal-shadow p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-[#262626] pb-4 mb-5 gap-3">
          <div>
            <h3 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] uppercase tracking-wide">
              LIVE INTERCEPTED CHANNELS & STING SESSIONS
            </h3>
            <p className="text-xs font-mono text-[#888888] mt-1">
              Select any live intercepted channel to take undercover control or extract suspect UPI/KYC credentials.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center space-x-2 font-mono text-xs overflow-x-auto shrink-0">
            {(['ALL', 'CRITICAL', 'HIGH', 'TELEGRAM', 'SESSION'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setFeedFilter(filter)}
                className={`px-3.5 py-1.5 border-2 font-bold transition-all cursor-pointer ${
                  feedFilter === filter
                    ? 'bg-[#FFD100] text-black border-black brutal-shadow-sm'
                    : 'bg-[#1A1A1A] text-[#888888] border-[#333333] hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Conversations Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead>
              <tr className="border-b-2 border-[#262626] text-[#888888] uppercase bg-[#141414]">
                <th className="p-3.5">TARGET / CHANNEL</th>
                <th className="p-3.5">PLATFORM</th>
                <th className="p-3.5">SUBSTANCE</th>
                <th className="p-3.5">THREAT LEVEL</th>
                <th className="p-3.5">EXTRACTED EVIDENCE</th>
                <th className="p-3.5 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#222222]">
              {filteredConversations.map((conv) => {
                const isPendingAction = !!conv.pendingAiSuggestion;
                return (
                  <tr
                    key={conv.id}
                    className="hover:bg-[#181818] transition-colors group cursor-pointer"
                    onClick={() => {
                      setSelectedConversationId(conv.id);
                      setActiveTab('chat');
                    }}
                  >
                    <td className="p-3.5">
                      <div className="font-extrabold text-[#F5F5F0] text-sm group-hover:text-[#FFD100]">
                        {conv.channelName}
                      </div>
                      <div className="text-[11px] text-[#888888]">
                        Alias: <span className="text-white">{conv.suspectAlias}</span>
                      </div>
                    </td>

                    <td className="p-3.5">
                      <span className="px-2 py-0.5 bg-[#222222] text-[#CCCCCC] border border-[#333333] text-[11px] font-bold">
                        {conv.platform}
                      </span>
                    </td>

                    <td className="p-3.5">
                      <span className="text-[#EAEAE5] font-semibold">
                        {conv.narcoticSubstance}
                      </span>
                    </td>

                    <td className="p-3.5">
                      {getThreatBadge(conv.threatLevel)}
                    </td>

                    <td className="p-3.5">
                      {conv.extractedData ? (
                        <div className="space-y-0.5 text-[11px]">
                          {conv.extractedData.upiVpa && (
                            <span className="block text-[#FFD100] font-bold">
                              UPI: {conv.extractedData.upiVpa}
                            </span>
                          )}
                          {conv.extractedData.bankBeneficiaryName && (
                            <span className="block text-emerald-400 font-bold">
                              KYC: {conv.extractedData.bankBeneficiaryName}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-[#666666] italic">Interrogation ongoing</span>
                      )}
                    </td>

                    <td className="p-3.5 text-right">
                      {isPendingAction ? (
                        <button className="px-3.5 py-1.5 bg-[#FFD100] text-black font-extrabold text-xs tracking-wider border border-black brutal-shadow-sm animate-pulse flex items-center space-x-1 ml-auto">
                          <span>ACTION NEEDED</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button className="px-3 py-1 bg-[#222222] hover:bg-[#333333] text-[#AAAAAA] hover:text-white font-bold text-xs border border-[#444444] transition-all ml-auto">
                          VIEW CHAT →
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
