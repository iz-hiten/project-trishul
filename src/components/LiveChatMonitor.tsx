import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  MessageSquare,
  Shield,
  Zap,
  CheckCircle2,
  XCircle,
  QrCode,
  Lock,
  Phone,
  CreditCard,
  MapPin,
  Clock,
  Send,
  Radio,
  FileCheck,
  AlertTriangle,
  Flame,
  ArrowRight,
  RefreshCw,
  Sparkles,
  Info
} from 'lucide-react';
import { ThreatLevel } from '../types';

export const LiveChatMonitor: React.FC = () => {
  const {
    conversations,
    selectedConversationId,
    setSelectedConversationId,
    approveAiSuggestion,
    rejectAiSuggestion,
    sendUndercoverMessage,
    extractingConvId,
    extractionProgress,
    officer,
  } = useStore();

  const [customMsgInput, setCustomMsgInput] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);

  const activeConv = conversations.find((c) => c.id === selectedConversationId) || conversations[0];
  const isCurrentlyExtracting = extractingConvId === activeConv?.id;

  const handleCustomSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMsgInput.trim() || !activeConv) return;
    sendUndercoverMessage(activeConv.id, customMsgInput);
    setCustomMsgInput('');
  };

  const getThreatBadge = (level: ThreatLevel) => {
    switch (level) {
      case 'CRITICAL':
        return (
          <span className="bg-[#C81E1E] text-white px-2 py-0.5 text-[10px] font-extrabold font-mono tracking-wider border border-black animate-critical-pulse">
            CRITICAL
          </span>
        );
      case 'HIGH':
        return (
          <span className="bg-[#FFD100] text-black px-2 py-0.5 text-[10px] font-extrabold font-mono tracking-wider border border-black">
            HIGH
          </span>
        );
      case 'MEDIUM':
        return (
          <span className="bg-[#EAEAE5] text-black px-2 py-0.5 text-[10px] font-bold font-mono tracking-wider">
            MEDIUM
          </span>
        );
      default:
        return (
          <span className="bg-[#333333] text-[#AAAAAA] px-2 py-0.5 text-[10px] font-mono">
            LOW
          </span>
        );
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Playbook Banner to make interactions instantly clear */}
      <div className="bg-[#111111] border-2 border-black p-3.5 brutal-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
        <div className="flex items-center space-x-2.5">
          <div className="w-7 h-7 bg-[#FFD100] text-black border border-black flex items-center justify-center font-extrabold text-xs">
            02
          </div>
          <div>
            <span className="text-[#FFD100] font-extrabold uppercase tracking-wide">
              UNDERCOVER STING COCKPIT INSTRUCTIONS:
            </span>{' '}
            <span className="text-[#CCCCCC]">
              Review the drafted AI interrogation prompt at the bottom of the chat, click <strong>"APPROVE & TRANSMIT"</strong>, and watch the system decrypt seller payload into legal evidence.
            </span>
          </div>
        </div>

        <span className="stamp-verified text-[10px] shrink-0">
          S-65B RECORDING ACTIVE
        </span>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-[calc(100vh-190px)] min-h-[680px]">
      {/* Left Column: Monitored Channels List (4 Cols) */}
      <div className="lg:col-span-4 bg-[#111111] border-2 border-black brutal-shadow flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-[#161616] border-b-2 border-[#262626] flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <Radio className="w-5 h-5 text-[#FFD100] animate-pulse" />
            <h2 className="font-anton text-2xl sm:text-3xl text-[#F5F5F0] tracking-wide">
              INTERCEPTED CHANNELS
            </h2>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 bg-[#222222] text-[#FFD100] font-bold border border-[#333333]">
            {conversations.length} MONITORED
          </span>
        </div>

        {/* Channels List */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#222222]">
          {conversations.map((conv) => {
            const isSelected = conv.id === activeConv.id;
            const lastMsg = conv.messages[conv.messages.length - 1];
            const hasPendingAction = !!conv.pendingAiSuggestion;

            return (
              <div
                key={conv.id}
                onClick={() => setSelectedConversationId(conv.id)}
                className={`p-3.5 cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[#1F1F1F] border-l-4 border-[#FFD100]'
                    : 'bg-[#111111] hover:bg-[#181818]'
                }`}
              >
                <div className="flex items-start justify-between gap-1 mb-1.5">
                  <div className="flex items-center space-x-1.5">
                    <span className="font-mono font-extrabold text-sm text-[#F5F5F0]">
                      {conv.channelName}
                    </span>
                    <span className="text-[9px] font-mono px-1.5 py-0.2 bg-[#222222] text-[#888888] border border-[#333333]">
                      {conv.platform}
                    </span>
                  </div>
                  <div>{getThreatBadge(conv.threatLevel)}</div>
                </div>

                <div className="text-xs font-mono text-[#AAAAAA] mb-1 flex items-center space-x-1">
                  <span>Target:</span>
                  <span className="text-[#FFD100] font-bold">{conv.suspectAlias}</span>
                  <span className="text-[#555555]">•</span>
                  <span className="text-[#777777]">{conv.narcoticSubstance.split('(')[0]}</span>
                </div>

                <div className="text-[11px] font-mono text-[#777777] truncate">
                  {lastMsg ? `${lastMsg.sender}: ${lastMsg.text}` : 'No messages'}
                </div>

                <div className="mt-2 flex items-center justify-between text-[10px] font-mono">
                  <span className="text-[#555555]">{conv.lastActive}</span>
                  {hasPendingAction ? (
                    <span className="bg-[#FFD100] text-black px-1.5 py-0.2 font-extrabold flex items-center space-x-1">
                      <Zap className="w-2.5 h-2.5" />
                      <span>ACTION NEEDED</span>
                    </span>
                  ) : conv.isExtracted ? (
                    <span className="text-emerald-400 font-bold flex items-center space-x-0.5">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      <span>INTEL SEALED</span>
                    </span>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column: Active Encrypted Thread & Interrogation Cockpit (8 Cols) */}
      <div className="lg:col-span-8 bg-[#111111] border-2 border-black brutal-shadow flex flex-col overflow-hidden">
        {/* Active Conversation Header */}
        <div className="p-4 sm:p-5 bg-[#161616] border-b-2 border-[#262626] flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 bg-[#242424] border-2 border-black flex items-center justify-center text-[#FFD100] font-anton text-2xl brutal-shadow-sm shrink-0">
              {activeConv.platform[0]}
            </div>
            <div>
              <div className="flex items-center space-x-2.5 flex-wrap gap-y-1">
                <h3 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] tracking-wide leading-none">
                  {activeConv.channelName}
                </h3>
                <span className="text-xs font-mono px-2.5 py-0.5 bg-[#262626] text-[#FFD100] font-bold border border-[#333333]">
                  {activeConv.platform}
                </span>
                {getThreatBadge(activeConv.threatLevel)}
              </div>
              <div className="text-xs font-mono text-[#888888] flex items-center space-x-2 mt-1">
                <span>Suspect: <strong className="text-[#F5F5F0]">{activeConv.suspectAlias}</strong></span>
                <span>•</span>
                <span>Case: <strong className="text-[#FFD100]">{activeConv.caseNumber}</strong></span>
                <span>•</span>
                <span className="text-emerald-400 font-bold">● E2E DECRYPTED TAP</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="stamp-verified text-[9px]">S-65B RECORDING ACTIVE</span>
          </div>
        </div>

        {/* Main Chat Viewport */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#0A0A0A] tactical-grid">
          {/* Channel Info Security Banner */}
          <div className="bg-[#141414] border border-[#2A2A2A] p-2.5 text-center text-xs font-mono text-[#888888]">
            <span className="text-[#FFD100] font-bold">INTERCEPT CHANNEL ACTIVE</span> • Target Substance: <span className="text-white font-bold">{activeConv.narcoticSubstance}</span> • Node Timestamp: {activeConv.lastActive}
          </div>

          {/* Messages */}
          {activeConv.messages.map((msg) => {
            const isSuspect = msg.senderType === 'SUSPECT';
            const isAgent = msg.senderType === 'UNDERCOVER_AGENT';

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isAgent ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center space-x-1.5 mb-1 px-1 text-[11px] font-mono text-[#777777]">
                  <span className={isSuspect ? 'text-[#C81E1E] font-bold' : 'text-[#FFD100] font-bold'}>
                    {isSuspect ? `[SUSPECT: ${msg.sender}]` : `[UNDERCOVER OPERATIVE]`}
                  </span>
                  <span>•</span>
                  <span>{msg.timestamp}</span>
                </div>

                <div
                  className={`max-w-[85%] p-3.5 border-2 text-xs font-mono brutal-shadow-sm ${
                    isAgent
                      ? 'bg-[#1C1A0F] text-[#F5F5F0] border-[#FFD100]'
                      : 'bg-[#1A1A1A] text-[#F5F5F0] border-black'
                  }`}
                >
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>

                  {/* Slang tags highlight */}
                  {msg.slangTags && msg.slangTags.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-[#333333] flex flex-wrap gap-1">
                      <span className="text-[10px] text-[#888888] font-bold">DETECTED NARCO-LINGO:</span>
                      {msg.slangTags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="bg-[#2A1010] text-[#FF8080] border border-[#552020] px-1.5 py-0.2 text-[10px] font-extrabold"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* QR Attachment mockup if suspect sent QR */}
                  {msg.hasAttachment && msg.attachmentType === 'QR_CODE' && (
                    <div className="mt-3 p-2 bg-black border-2 border-[#C81E1E] flex items-center space-x-3">
                      <div className="w-12 h-12 bg-white p-1 flex items-center justify-center">
                        <QrCode className="w-10 h-10 text-black" />
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-[#FFD100] font-mono">
                          PAYMENT QR / UPI PAYLOAD INTERCEPTED
                        </div>
                        <div className="text-[10px] text-[#888888] font-mono">
                          Forensic OCR & VPA Parser: Extraction Sealed
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Extracting Animation Card */}
          {isCurrentlyExtracting && (
            <div className="p-4 bg-[#1A1100] border-2 border-[#FFD100] brutal-shadow-yellow animate-yellow-pulse my-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 border-3 border-[#FFD100] border-t-transparent rounded-full animate-spin"></div>
                <div>
                  <h4 className="font-mono font-extrabold text-sm text-[#FFD100] tracking-wider">
                    EXTRACTING FORENSIC METADATA & DECRYPTING PAYLOAD...
                  </h4>
                  <p className="text-xs font-mono text-[#CCCCCC] mt-0.5">
                    Querying NPCI VPA Database • Triangulating Punjab Cell Tower • Resolving KYC Beneficiary
                  </p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-3 bg-black border border-[#FFD100] h-3 p-0.5">
                <div
                  className="bg-[#FFD100] h-full transition-all duration-300"
                  style={{ width: `${extractionProgress}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Decoded Evidence Tag Card (when extracted) */}
          {activeConv.isExtracted && activeConv.extractedData && (
            <div className="bg-[#120808] border-3 border-[#C81E1E] p-4 brutal-shadow-red relative my-4">
              {/* Header Badge */}
              <div className="flex items-center justify-between border-b-2 border-[#C81E1E] pb-2 mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-[#C81E1E] text-white flex items-center justify-center font-mono font-extrabold text-xs">
                    EV
                  </div>
                  <div>
                    <h4 className="font-anton text-lg sm:text-xl text-white tracking-wide">
                      DECODED FORENSIC INTEL CARD — EVIDENCE #{activeConv.extractedData.id}
                    </h4>
                    <span className="text-[10px] font-mono text-[#FF8080]">
                      Statutory Section 65B Certified Chain of Custody
                    </span>
                  </div>
                </div>
                <span className="stamp-classified text-[9px]">HIGH-VALUE INTEL</span>
              </div>

              {/* Extracted Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                {/* UPI VPA */}
                <div className="p-2.5 bg-[#1F0D0D] border border-[#401515]">
                  <div className="text-[10px] text-[#AAAAAA] flex items-center space-x-1">
                    <CreditCard className="w-3 h-3 text-[#FFD100]" />
                    <span>EXTRACTED UPI VPA HANDLE:</span>
                  </div>
                  <div className="text-sm font-extrabold text-[#FFD100] mt-0.5 select-all">
                    {activeConv.extractedData.upiId}
                  </div>
                  <div className="text-[10px] text-[#888888] mt-0.5">
                    Amount Target: {activeConv.extractedData.amountRequested || '₹48,000'}
                  </div>
                </div>

                {/* Phone & Telecom Tower */}
                <div className="p-2.5 bg-[#1F0D0D] border border-[#401515]">
                  <div className="text-[10px] text-[#AAAAAA] flex items-center space-x-1">
                    <Phone className="w-3 h-3 text-[#FFD100]" />
                    <span>REGISTERED MOBILE & CELL TOWER:</span>
                  </div>
                  <div className="text-sm font-extrabold text-white mt-0.5 select-all">
                    {activeConv.extractedData.phone}
                  </div>
                  <div className="text-[10px] text-[#FF8080] mt-0.5">
                    {activeConv.extractedData.telecomCircle}
                  </div>
                </div>

                {/* KYC Legal Beneficiary */}
                <div className="p-2.5 bg-[#1F0D0D] border border-[#401515]">
                  <div className="text-[10px] text-[#AAAAAA] flex items-center space-x-1">
                    <Shield className="w-3 h-3 text-emerald-400" />
                    <span>KYC VERIFIED BENEFICIARY NAME:</span>
                  </div>
                  <div className="text-xs font-extrabold text-emerald-400 mt-0.5">
                    {activeConv.extractedData.kycName}
                  </div>
                  <div className="text-[10px] text-[#888888] mt-0.5">
                    Bank: {activeConv.extractedData.bankName} ({activeConv.extractedData.ifsc})
                  </div>
                </div>

                {/* Drop Zone Landmark */}
                <div className="p-2.5 bg-[#1F0D0D] border border-[#401515]">
                  <div className="text-[10px] text-[#AAAAAA] flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-[#C81E1E]" />
                    <span>PREDICTED DROP-ZONE LANDMARK:</span>
                  </div>
                  <div className="text-xs font-extrabold text-white mt-0.5">
                    {activeConv.extractedData.locationLandmark}
                  </div>
                  <div className="text-[10px] text-[#AAAAAA] mt-0.5">
                    GPS: {activeConv.extractedData.dropCoordinates || 'Sector Grid Intercept'}
                  </div>
                </div>
              </div>

              {/* SHA256 Evidence Stamp */}
              <div className="mt-3 pt-2 border-t border-[#331111] flex flex-col sm:flex-row sm:items-center justify-between text-[10px] font-mono text-[#888888] gap-1">
                <div className="truncate">
                  SHA-256 HASH: <span className="text-[#CCCCCC] font-bold">{activeConv.extractedData.rawPayloadHash}</span>
                </div>
                <div className="text-[#FFD100] shrink-0 font-bold">
                  Approved By: {activeConv.extractedData.approvedBy}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* AI Suggestion Interrogation Cockpit (The Core Sting Approval Feature) */}
        {activeConv.pendingAiSuggestion ? (
          <div className="p-4 bg-[#141200] border-t-3 border-[#FFD100] brutal-shadow-yellow">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-[#FFD100] text-black flex items-center justify-center font-mono font-extrabold text-xs">
                  AI
                </div>
                <span className="font-mono font-extrabold text-xs text-[#FFD100] tracking-wider uppercase">
                  FORENSIC UNDERCOVER INTERROGATION PROMPT DRAFTED
                </span>
              </div>
              <span className="text-[10px] font-mono bg-[#2A2400] text-[#FFD100] px-2 py-0.5 border border-[#FFD100]">
                AWAITING OFFICER AUTHORIZATION
              </span>
            </div>

            {/* Rationale & Target */}
            <div className="mb-3 text-xs font-mono bg-[#0D0B00] border border-[#3D3300] p-2.5">
              <div className="text-[#AAAAAA] mb-1">
                <strong className="text-[#FFD100]">STRATEGIC RATIONALE:</strong> {activeConv.pendingAiSuggestion.rationale}
              </div>
              <div className="text-[#888888]">
                <strong className="text-[#CCCCCC]">TARGET INTEL:</strong> {activeConv.pendingAiSuggestion.targetIntel}
              </div>
            </div>

            {/* Drafted Reply Preview */}
            <div className="mb-4 bg-black border-2 border-[#FFD100] p-3 text-xs font-mono text-[#F5F5F0]">
              <div className="text-[10px] text-[#FFD100] font-bold mb-1 uppercase tracking-wider">
                DRAFTED UNDERCOVER TRANSMISSION:
              </div>
              <p className="font-semibold">"{activeConv.pendingAiSuggestion.simulatedReply}"</p>
            </div>

            {/* Action Buttons: APPROVE (Yellow) & REJECT (Outline) */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => approveAiSuggestion(activeConv.id)}
                disabled={isCurrentlyExtracting}
                className="flex-1 py-3 bg-[#FFD100] hover:bg-[#ffe04d] text-black font-mono font-extrabold text-sm tracking-wider border-2 border-black brutal-shadow brutal-btn flex items-center justify-center space-x-2 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-black" />
                <span>APPROVE & TRANSMIT STING REPLY</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </button>

              <button
                onClick={() => rejectAiSuggestion(activeConv.id)}
                disabled={isCurrentlyExtracting}
                className="px-4 py-3 bg-[#1A1A1A] hover:bg-[#2A2A2A] text-[#CCCCCC] hover:text-white font-mono font-bold text-xs tracking-wider border-2 border-[#444444] brutal-btn flex items-center space-x-1.5 cursor-pointer"
              >
                <XCircle className="w-4 h-4 text-[#C81E1E]" />
                <span>REJECT</span>
              </button>
            </div>
          </div>
        ) : (
          /* Manual Undercover Message Input Bar */
          <div className="p-3 bg-[#161616] border-t-2 border-[#262626]">
            <form onSubmit={handleCustomSend} className="flex items-center space-x-2">
              <input
                type="text"
                value={customMsgInput}
                onChange={(e) => setCustomMsgInput(e.target.value)}
                placeholder="Type manual undercover reply to suspect (logs to Section 65B audit)..."
                className="flex-1 bg-black border-2 border-[#333333] focus:border-[#FFD100] text-xs font-mono text-white px-3 py-2.5 outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-[#FFD100] text-black font-mono font-extrabold text-xs tracking-wider border-2 border-black brutal-shadow-sm brutal-btn flex items-center space-x-1 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>SEND</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
    </div>
  );
};
