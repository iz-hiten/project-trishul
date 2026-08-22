/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { LoginScreen } from './components/LoginScreen';
import { DashboardView } from './components/DashboardView';
import { LiveChatMonitor } from './components/LiveChatMonitor';
import { AliasUnmasker } from './components/AliasUnmasker';
import { DropZoneHeatmap } from './components/DropZoneHeatmap';
import { AlertsPanel } from './components/AlertsPanel';
import { DossierGenerator } from './components/DossierGenerator';
import { BloodBackdrop } from './components/BloodBackdrop';

const MainAppContent: React.FC = () => {
  const { isLoggedIn, activeTab } = useStore();

  if (!isLoggedIn) {
    return (
      <div className="relative min-h-screen bg-[#080808]">
        <BloodBackdrop />
        <LoginScreen />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F0] flex flex-col selection:bg-[#FFD100] selection:text-black relative">
      {/* Background Atmospheric Blood & Noir Layer */}
      <BloodBackdrop />

      {/* Top Navbar */}
      <Navbar />

      {/* Main Workspace Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 relative z-10">
        {activeTab === 'dashboard' && <DashboardView />}
        {activeTab === 'chat' && <LiveChatMonitor />}
        {activeTab === 'unmasker' && <AliasUnmasker />}
        {activeTab === 'heatmap' && <DropZoneHeatmap />}
        {activeTab === 'alerts' && <AlertsPanel />}
        {activeTab === 'dossier' && <DossierGenerator />}
      </main>

      {/* Footer Meta Strip */}
      <footer className="border-t-2 border-[#222222] bg-[#0C0C0C]/90 backdrop-blur-sm py-4 px-4 sm:px-8 text-xs font-mono text-[#666666] flex flex-col sm:flex-row items-center justify-between gap-2 relative z-10">
        <div className="flex items-center space-x-2">
          <span className="text-[#FFD100] font-bold">PROJECT TRISHUL v4.2</span>
          <span>•</span>
          <span className="text-[#999999]">CHANDIGARH POLICE CYBER CRIME DIVISION</span>
        </div>
        <div className="text-[11px] text-[#777777]">
          POLICE HACKATHON DEMO PROTOTYPE • SIMULATED SECURE SANDBOX
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainAppContent />
    </StoreProvider>
  );
}

