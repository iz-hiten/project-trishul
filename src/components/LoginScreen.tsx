import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Shield, Lock, Terminal, CheckCircle2, AlertOctagon, Key, ArrowRight, UserCheck } from 'lucide-react';
import { OfficerProfile } from '../types';

const PRESET_OFFICERS: OfficerProfile[] = [
  {
    id: 'OFF-7492',
    name: 'Insp. Rajesh Verma',
    badgeNumber: 'CHD-CYB-0941',
    rank: 'Inspector (Cyber Crime & Narcotics)',
    unit: 'Anti-Narcotics Task Force & Cyber Forensic Cell',
    station: 'Police Headquarters, Sector 9, Chandigarh',
    clearanceLevel: 'TOP SECRET / S-65B FORENSIC AUTHORIZED',
  },
  {
    id: 'OFF-8120',
    name: 'SI Gurpreet Singh',
    badgeNumber: 'CHD-ANTF-1104',
    rank: 'Sub-Inspector (Field Intercept Unit)',
    unit: 'Special Operations Group & QRT Narcotics',
    station: 'Cyber Cell Police Station, Sector 17, Chandigarh',
    clearanceLevel: 'SECRET / TACTICAL INTERCEPT AUTHORIZED',
  },
  {
    id: 'OFF-6651',
    name: 'Dr. Neha Sen',
    badgeNumber: 'CHD-FOR-0322',
    rank: 'Senior Scientific Officer (Cyber Forensics)',
    unit: 'Digital Evidence Examination Laboratory',
    station: 'State Cyber Forensics Lab, Sector 26, Chandigarh',
    clearanceLevel: 'FORENSIC AUDITOR / S-65B CERTIFIER',
  },
];

export const LoginScreen: React.FC = () => {
  const { login } = useStore();
  const [selectedOfficer, setSelectedOfficer] = useState<OfficerProfile>(PRESET_OFFICERS[0]);
  const [passcode, setPasscode] = useState<string>('7492-CYB');
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsAuthenticating(true);
    setTimeout(() => {
      login(selectedOfficer);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F0] flex flex-col justify-between tactical-grid relative p-4 sm:p-8">
      {/* Top Header Bar */}
      <div className="w-full max-w-5xl mx-auto flex items-center justify-between border-b-2 border-[#262626] pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-[#FFD100] border-2 border-black flex items-center justify-center brutal-shadow-sm">
            <Terminal className="w-5 h-5 text-black" />
          </div>
          <div>
            <span className="text-xs font-mono font-bold tracking-widest text-[#FFD100]">
              CHANDIGARH POLICE DEPT.
            </span>
            <span className="text-xs text-[#666666] font-mono block">
              CYBER CRIME & NARCOTICS INTELLIGENCE DIVISION
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="stamp-classified text-[10px]">RESTRICTED ACCESS</span>
        </div>
      </div>

      {/* Main Authentication Card */}
      <div className="w-full max-w-xl mx-auto my-8">
        <div className="bg-[#111111] border-4 border-black brutal-shadow-yellow p-6 sm:p-8 relative">
          {/* Top Yellow Bar */}
          <div className="absolute -top-3 left-6 bg-[#FFD100] text-black px-3 py-0.5 text-xs font-mono font-extrabold border-2 border-black tracking-widest uppercase">
            POLICE HACKATHON DEMO AUTHENTICATION
          </div>

          <div className="text-center mb-6 pt-2">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#1A1A1A] border-2 border-[#FFD100] mb-3 brutal-shadow-sm">
              <Shield className="w-8 h-8 text-[#FFD100]" />
            </div>
            <h1 className="font-anton text-5xl sm:text-6xl lg:text-7xl tracking-wider text-[#F5F5F0] leading-none my-2">
              PROJECT <span className="text-[#FFD100]">TRISHUL</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#888888] font-mono mt-1.5 tracking-tight">
              AI Darknet Surveillance & Cryptographic Evidence System U/S 65B IEA
            </p>
          </div>

          {/* Quick One-Click Entry Button */}
          <div className="mb-6">
            <button
              onClick={() => handleLogin()}
              disabled={isAuthenticating}
              className="w-full py-3.5 bg-[#FFD100] text-black font-mono font-extrabold text-base tracking-widest hover:bg-[#ffe04d] border-2 border-black brutal-shadow brutal-btn flex items-center justify-center space-x-3 cursor-pointer"
            >
              {isAuthenticating ? (
                <>
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  <span>INITIALIZING ENCRYPTED TERMINAL...</span>
                </>
              ) : (
                <>
                  <UserCheck className="w-5 h-5 text-black" />
                  <span>ENTER AS CHIEF INVESTIGATOR</span>
                  <ArrowRight className="w-5 h-5 text-black" />
                </>
              )}
            </button>
            <p className="text-[11px] text-[#777777] font-mono text-center mt-2">
              ⚡ Instant One-Click Access for Live Presentation Demonstration
            </p>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#262626]"></div>
            </div>
            <div className="relative flex justify-center text-xs font-mono">
              <span className="bg-[#111111] px-3 text-[#666666] uppercase">
                OR SELECT OFFICER PROFILE
              </span>
            </div>
          </div>

          {/* Officer Selector Grid */}
          <div className="space-y-2.5 mb-6">
            {PRESET_OFFICERS.map((off) => {
              const isSelected = selectedOfficer.id === off.id;
              return (
                <div
                  key={off.id}
                  onClick={() => {
                    setSelectedOfficer(off);
                    setPasscode(off.id.replace('OFF-', '') + '-CYB');
                  }}
                  className={`p-3 border-2 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-[#FFD100] bg-[#1C1C1C] brutal-shadow-sm'
                      : 'border-[#262626] bg-[#141414] hover:border-[#444444]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          isSelected
                            ? 'border-[#FFD100] bg-[#FFD100]'
                            : 'border-[#444444]'
                        }`}
                      >
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-black"></div>}
                      </div>
                      <div>
                        <div className="text-xs font-mono font-bold text-[#F5F5F0]">
                          {off.name} <span className="text-[#FFD100]">({off.badgeNumber})</span>
                        </div>
                        <div className="text-[11px] font-mono text-[#888888]">
                          {off.rank} • {off.unit.split('&')[0]}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 bg-[#222222] text-[#A0A0A0] border border-[#333333]">
                      {off.id}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Security Notice / Compliance */}
          <div className="bg-[#181818] border border-[#2A2A2A] p-3 text-[11px] font-mono text-[#888888] flex items-start space-x-2.5">
            <AlertOctagon className="w-4 h-4 text-[#FFD100] flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-[#F5F5F0] font-bold">STATUTORY JURISDICTION:</span> This system logs all undercover interrogation prompts, metadata extractions, and hash certificates into an immutable audit ledger compliant with{' '}
              <span className="text-[#FFD100]">Section 65B Indian Evidence Act 1872 / Section 63 BSA 2023</span>.
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="w-full max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#666666] border-t border-[#222222] pt-4 gap-2">
        <div>CHANDIGARH POLICE CYBER CELL • UT CHANDIGARH</div>
        <div className="flex items-center space-x-3">
          <span className="text-emerald-500 flex items-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>MOCK FIRESTORE PERSISTENCE READY</span>
          </span>
          <span>•</span>
          <span>BUILD: VERCEL-PROD-ZERO-CONFIG</span>
        </div>
      </div>
    </div>
  );
};
