import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Case,
  Conversation,
  Suspect,
  DropZone,
  AlertItem,
  AuditLogEntry,
  OfficerProfile,
  ExtractedIntel,
  ThreatLevel
} from '../types';
import {
  INITIAL_OFFICER,
  SEED_CASES,
  SEED_CONVERSATIONS,
  SEED_SUSPECTS,
  SEED_DROP_ZONES,
  SEED_ALERTS,
  SEED_AUDIT_LOG
} from '../data/mockSeedData';
import { soundFx } from '../utils/audio';

const STORAGE_KEY = 'PROJECT_TRISHUL_STORAGE_V1';

interface UnmaskResult {
  suspect: Suspect;
  confidence: number;
  breakdown: {
    hindiEnglishMixing: number;
    punctuationIdiosyncrasy: number;
    emojiVectorMatch: number;
    slangVocabularyOverlap: number;
    timePatternMatch: number;
  };
  matchedKeywords: string[];
  matchedEmojis: string[];
  verdict: string;
}

interface StoreContextType {
  officer: OfficerProfile;
  cases: Case[];
  conversations: Conversation[];
  suspects: Suspect[];
  dropZones: DropZone[];
  alerts: AlertItem[];
  auditLog: AuditLogEntry[];
  selectedCaseId: string;
  selectedConversationId: string;
  isLoggedIn: boolean;
  soundEnabled: boolean;
  extractingConvId: string | null;
  extractionProgress: number;
  activeTab: 'dashboard' | 'chat' | 'unmasker' | 'heatmap' | 'alerts' | 'dossier';
  
  // Actions
  login: (officerData?: Partial<OfficerProfile>) => void;
  logout: () => void;
  setActiveTab: (tab: 'dashboard' | 'chat' | 'unmasker' | 'heatmap' | 'alerts' | 'dossier') => void;
  setSelectedCaseId: (id: string) => void;
  setSelectedConversationId: (id: string) => void;
  toggleSound: () => void;
  approveAiSuggestion: (conversationId: string) => Promise<void>;
  rejectAiSuggestion: (conversationId: string, reason?: string) => void;
  sendUndercoverMessage: (conversationId: string, text: string) => void;
  unmaskText: (inputText: string) => UnmaskResult[];
  acknowledgeAlert: (alertId: string) => void;
  triggerMockAlert: (priority: 'P1_CRITICAL' | 'P2_HIGH' | 'P3_TACTICAL', customMsg?: string) => void;
  dispatchPCRVan: (zoneId: string) => void;
  resetToDefaultSeed: () => void;
  addAuditEntry: (caseId: string, caseNumber: string, action: string, details: string) => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

function generateSimpleHash(): string {
  const chars = '0123456789abcdef';
  let hash = '';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [officer, setOfficer] = useState<OfficerProfile>(INITIAL_OFFICER);
  const [cases, setCases] = useState<Case[]>(SEED_CASES);
  const [conversations, setConversations] = useState<Conversation[]>(SEED_CONVERSATIONS);
  const [suspects, setSuspects] = useState<Suspect[]>(SEED_SUSPECTS);
  const [dropZones, setDropZones] = useState<DropZone[]>(SEED_DROP_ZONES);
  const [alerts, setAlerts] = useState<AlertItem[]>(SEED_ALERTS);
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>(SEED_AUDIT_LOG);
  
  const [selectedCaseId, setSelectedCaseId] = useState<string>('case-0881');
  const [selectedConversationId, setSelectedConversationId] = useState<string>('conv-01');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [extractingConvId, setExtractingConvId] = useState<string | null>(null);
  const [extractionProgress, setExtractionProgress] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'chat' | 'unmasker' | 'heatmap' | 'alerts' | 'dossier'>('dashboard');

  // Load from local storage on first mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.cases) setCases(parsed.cases);
        if (parsed.conversations) setConversations(parsed.conversations);
        if (parsed.suspects) setSuspects(parsed.suspects);
        if (parsed.dropZones) setDropZones(parsed.dropZones);
        if (parsed.alerts) setAlerts(parsed.alerts);
        if (parsed.auditLog) setAuditLog(parsed.auditLog);
        if (parsed.officer) setOfficer(parsed.officer);
      }
    } catch (e) {
      console.warn('Storage restore error:', e);
    }
  }, []);

  // Save changes to localStorage
  const saveState = useCallback(() => {
    try {
      const payload = {
        cases,
        conversations,
        suspects,
        dropZones,
        alerts,
        auditLog,
        officer,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
  }, [cases, conversations, suspects, dropZones, alerts, auditLog, officer]);

  useEffect(() => {
    saveState();
  }, [saveState]);

  const toggleSound = () => {
    soundFx.enabled = !soundEnabled;
    setSoundEnabled(!soundEnabled);
    if (!soundEnabled) {
      soundFx.playClick();
    }
  };

  const login = (officerData?: Partial<OfficerProfile>) => {
    if (officerData) {
      setOfficer((prev) => ({ ...prev, ...officerData }));
    }
    setIsLoggedIn(true);
    soundFx.playClick();
  };

  const logout = () => {
    setIsLoggedIn(false);
    soundFx.playClick();
  };

  const addAuditEntry = (caseId: string, caseNumber: string, action: string, details: string) => {
    const newEntry: AuditLogEntry = {
      id: `aud-${Date.now()}`,
      caseId,
      caseNumber,
      action,
      details,
      officerId: officer.id,
      officerBadge: officer.badgeNumber,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' IST',
      hash: generateSimpleHash(),
    };
    setAuditLog((prev) => [newEntry, ...prev]);
  };

  const approveAiSuggestion = async (conversationId: string) => {
    const conv = conversations.find((c) => c.id === conversationId);
    if (!conv || !conv.pendingAiSuggestion) return;

    soundFx.playClick();
    const suggestion = conv.pendingAiSuggestion;
    const nowTime = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    // 1. Add undercover agent response to conversation
    const agentMsg = {
      id: `msg-${Date.now()}-agent`,
      sender: 'Undercover_Alpha',
      senderType: 'UNDERCOVER_AGENT' as const,
      text: suggestion.simulatedReply,
      timestamp: nowTime,
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          return {
            ...c,
            messages: [...c.messages, agentMsg],
            pendingAiSuggestion: undefined,
          };
        }
        return c;
      })
    );

    addAuditEntry(
      conv.caseId,
      conv.caseNumber,
      'OFFICER_APPROVED_UNDERCOVER_TRANSMISSION',
      `Officer ${officer.name} approved AI drafted interrogation prompt: "${suggestion.prompt}" targeting ${suggestion.targetIntel}`
    );

    // 2. Simulate suspect's instantaneous response after 1.2s
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const suspectReplyTime = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const extraction = suggestion.simulatedExtraction;

    let suspectText = `Here is payment QR / VPA. Transfer ₹${extraction.amountRequested || '48,000'} right now: ${extraction.upiId} (Registered Mobile: ${extraction.phone}). Send screenshot immediately or stock goes to next buyer 🛵📦`;
    if (conv.platform === 'SESSION') {
      suspectText = `Paytm Wallet VPA: ${extraction.upiId}. Drop landmark locked at ${extraction.locationLandmark}. Pay advance fast.`;
    } else if (conv.platform === 'DREAD_FORUM') {
      suspectText = `Encrypted payment node verified: ${extraction.upiId}. Sector pickup pin activated.`;
    }

    const suspectMsg = {
      id: `msg-${Date.now()}-suspect`,
      sender: conv.suspectAlias,
      senderType: 'SUSPECT' as const,
      text: suspectText,
      timestamp: suspectReplyTime,
      hasAttachment: true,
      attachmentType: 'QR_CODE' as const,
      slangTags: ['payment QR', 'advance', 'dead drop pin'],
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          return {
            ...c,
            messages: [...c.messages, suspectMsg],
          };
        }
        return c;
      })
    );

    // 3. Trigger Extraction Animation Sequence
    setExtractingConvId(conversationId);
    setExtractionProgress(15);
    soundFx.playAlert();

    const progressSteps = [35, 60, 85, 100];
    for (const step of progressSteps) {
      await new Promise((res) => setTimeout(res, 450));
      setExtractionProgress(step);
    }

    // 4. Reveal decoded Evidence Tag & Finalize Extraction
    await new Promise((res) => setTimeout(res, 400));
    setExtractingConvId(null);
    setExtractionProgress(0);
    soundFx.playDecodedSuccess();

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          return {
            ...c,
            isExtracted: true,
            extractedData: extraction,
          };
        }
        return c;
      })
    );

    // Update case evidence count
    setCases((prev) =>
      prev.map((cs) => {
        if (cs.id === conv.caseId) {
          return {
            ...cs,
            status: 'INTERCEPTED',
            evidenceItemsCount: cs.evidenceItemsCount + 1,
          };
        }
        return cs;
      })
    );

    // Add Forensic Audit Log
    addAuditEntry(
      conv.caseId,
      conv.caseNumber,
      'FORENSIC_METADATA_EXTRACTED_AND_SEALED',
      `Cryptographic extraction sealed: UPI VPA [${extraction.upiId}], Phone [${extraction.phone}], KYC Legal Name [${extraction.kycName}], Bank [${extraction.bankName}], Landmark [${extraction.locationLandmark}]. SHA-256: ${extraction.rawPayloadHash}`
    );

    // Add High Priority Alert
    const newAlert: AlertItem = {
      id: `alt-${Date.now()}`,
      caseId: conv.caseId,
      caseNumber: conv.caseNumber,
      priority: 'P1_CRITICAL',
      title: `LIVE INTEL SEIZED: ${extraction.upiId}`,
      message: `Metadata extraction resolved: ${extraction.kycName} (${extraction.phone}). Active drop predicted near ${extraction.locationLandmark}.`,
      suspectAlias: conv.suspectAlias,
      locationSector: extraction.locationLandmark || 'Chandigarh Sector Grid',
      extractedHandle: extraction.upiId,
      timestamp: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' IST',
      acknowledged: false,
      actionRequired: 'Dispatch QRT & Coordinate Bank Account Freeze under Section 68F NDPS Act.',
    };

    setAlerts((prev) => [newAlert, ...prev]);
  };

  const rejectAiSuggestion = (conversationId: string, reason = 'Officer opted for alternate tactical approach') => {
    soundFx.playClick();
    const conv = conversations.find((c) => c.id === conversationId);
    if (!conv) return;

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          return {
            ...c,
            pendingAiSuggestion: undefined,
          };
        }
        return c;
      })
    );

    addAuditEntry(
      conv.caseId,
      conv.caseNumber,
      'OFFICER_REJECTED_STING_PROMPT',
      `Officer ${officer.name} rejected AI prompt suggestion. Reason: ${reason}`
    );
  };

  const sendUndercoverMessage = (conversationId: string, text: string) => {
    if (!text.trim()) return;
    soundFx.playClick();

    const nowTime = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newMsg = {
      id: `msg-${Date.now()}-custom`,
      sender: 'Undercover_Alpha',
      senderType: 'UNDERCOVER_AGENT' as const,
      text: text.trim(),
      timestamp: nowTime,
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          return {
            ...c,
            messages: [...c.messages, newMsg],
          };
        }
        return c;
      })
    );
  };

  // Linguistic Stylometry Analyzer
  const unmaskText = (inputText: string): UnmaskResult[] => {
    const textLower = inputText.toLowerCase();

    return suspects.map((suspect) => {
      const { linguisticProfile } = suspect;

      // 1. Keyword overlap
      let keywordHits = 0;
      const matchedKeywords: string[] = [];
      linguisticProfile.primaryKeywords.forEach((kw) => {
        if (textLower.includes(kw.toLowerCase())) {
          keywordHits++;
          matchedKeywords.push(kw);
        }
      });
      const keywordRatio = Math.min(1, keywordHits / Math.max(2, linguisticProfile.primaryKeywords.length * 0.4));
      const slangOverlap = Math.round(keywordRatio * 85 + (keywordHits > 0 ? 15 : 0));

      // 2. Emoji vector overlap
      let emojiHits = 0;
      const matchedEmojis: string[] = [];
      linguisticProfile.topEmojis.forEach((em) => {
        if (inputText.includes(em)) {
          emojiHits++;
          matchedEmojis.push(em);
        }
      });
      const emojiMatch = emojiHits > 0 ? Math.min(98, Math.round((emojiHits / Math.min(3, linguisticProfile.topEmojis.length)) * 80 + 20)) : Math.round(linguisticProfile.emojiVectorMatch * 0.4);

      // 3. Punctuation Idiosyncrasies
      const hasDoubleSpace = inputText.includes('  ') || inputText.includes(' ❄️') || inputText.includes(' 🛵');
      const hasLowerBro = textLower.includes('bro') || textLower.includes('bhai') || textLower.includes('maal');
      const punctuationScore = (hasDoubleSpace ? 45 : 20) + (hasLowerBro ? 45 : 15);

      // 4. Hindi-English code-mixing
      const hindiTokens = ['maal', 'bhejo', 'gadi', 'mein', 'pudiya', 'kaise', 'milega', 'bhai', 'koi', 'panga', 'nahi', 'chahiye', 'kharcha'];
      let hindiHits = 0;
      hindiTokens.forEach((tk) => {
        if (textLower.includes(tk)) hindiHits++;
      });
      const hindiMixing = Math.min(95, Math.round((hindiHits / 3) * 60 + 35));

      // 5. Time pattern score
      const timeScore = linguisticProfile.timePatternMatch;

      // Weighted confidence calculation
      const weightedConfidence = Math.min(
        99.4,
        Math.max(
          28.5,
          Math.round(
            slangOverlap * 0.35 +
            emojiMatch * 0.25 +
            punctuationScore * 0.15 +
            hindiMixing * 0.15 +
            timeScore * 0.10
          )
        )
      );

      let verdict = 'WEAK CORRELATION';
      if (weightedConfidence >= 85) verdict = 'HIGH PROBABILITY MATCH (NDPS S-65B ADMISSIBLE)';
      else if (weightedConfidence >= 65) verdict = 'MODERATE STYLOMETRIC ALIGNMENT';

      return {
        suspect,
        confidence: Number(weightedConfidence.toFixed(1)),
        breakdown: {
          hindiEnglishMixing: hindiMixing,
          punctuationIdiosyncrasy: punctuationScore,
          emojiVectorMatch: emojiMatch,
          slangVocabularyOverlap: slangOverlap,
          timePatternMatch: timeScore,
        },
        matchedKeywords,
        matchedEmojis,
        verdict,
      };
    }).sort((a, b) => b.confidence - a.confidence);
  };

  const acknowledgeAlert = (alertId: string) => {
    soundFx.playClick();
    setAlerts((prev) =>
      prev.map((alt) => {
        if (alt.id === alertId) {
          return {
            ...alt,
            acknowledged: true,
            officerName: officer.name,
          };
        }
        return alt;
      })
    );
  };

  const triggerMockAlert = (priority: 'P1_CRITICAL' | 'P2_HIGH' | 'P3_TACTICAL', customMsg?: string) => {
    soundFx.playAlert();
    const newAlt: AlertItem = {
      id: `alt-live-${Date.now()}`,
      caseId: 'case-0881',
      caseNumber: 'CHD-NARCO-2026-0881',
      priority,
      title: priority === 'P1_CRITICAL' ? 'ALERT: REAL-TIME INTERCEPT PENDING' : 'TACTICAL ADVISORY',
      message: customMsg || 'New encrypted Session ping detected from Sector 25 outer corridor. Auto-triangulating tower signals.',
      suspectAlias: 'Phantom_0172',
      locationSector: 'Sector 25 West Gate',
      timestamp: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' IST',
      acknowledged: false,
    };
    setAlerts((prev) => [newAlt, ...prev]);
  };

  const dispatchPCRVan = (zoneId: string) => {
    soundFx.playAlert();
    const zone = dropZones.find((z) => z.id === zoneId);
    if (!zone) return;

    addAuditEntry(
      'case-0881',
      'CHD-NARCO-2026-0881',
      'TACTICAL_PCR_DISPATCH_AUTHORIZED',
      `Officer ${officer.name} dispatched Narcotic QRT & PCR Van #09 to ${zone.sector} (${zone.name}). Threat Level: ${zone.threatLevel}`
    );

    const alert: AlertItem = {
      id: `alt-dispatch-${Date.now()}`,
      caseId: 'case-0881',
      caseNumber: 'CHD-NARCO-2026-0881',
      priority: 'P1_CRITICAL',
      title: `PCR VAN DISPATCHED: ${zone.sector}`,
      message: `QRT Unit en route to ${zone.landmarks[0] || zone.sector}. Perimeter isolation activated.`,
      suspectAlias: 'Intercept Team Alpha',
      locationSector: zone.sector,
      timestamp: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' IST',
      acknowledged: true,
      officerName: officer.name,
    };

    setAlerts((prev) => [alert, ...prev]);
  };

  const resetToDefaultSeed = () => {
    soundFx.playClick();
    setCases(SEED_CASES);
    setConversations(SEED_CONVERSATIONS);
    setSuspects(SEED_SUSPECTS);
    setDropZones(SEED_DROP_ZONES);
    setAlerts(SEED_ALERTS);
    setAuditLog(SEED_AUDIT_LOG);
    setOfficer(INITIAL_OFFICER);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <StoreContext.Provider
      value={{
        officer,
        cases,
        conversations,
        suspects,
        dropZones,
        alerts,
        auditLog,
        selectedCaseId,
        selectedConversationId,
        isLoggedIn,
        soundEnabled,
        extractingConvId,
        extractionProgress,
        activeTab,
        login,
        logout,
        setActiveTab,
        setSelectedCaseId,
        setSelectedConversationId,
        toggleSound,
        approveAiSuggestion,
        rejectAiSuggestion,
        sendUndercoverMessage,
        unmaskText,
        acknowledgeAlert,
        triggerMockAlert,
        dispatchPCRVan,
        resetToDefaultSeed,
        addAuditEntry,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
};
