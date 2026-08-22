export type ThreatLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type CaseStatus = 'ACTIVE_STING' | 'INTERCEPTED' | 'EVIDENCE_SEALED' | 'PENDING_APPROVAL';

export type PlatformType = 'TELEGRAM' | 'SESSION' | 'DREAD_FORUM' | 'WICKR_ENC' | 'SIGNAL_RELAY';

export interface ExtractedIntel {
  id: string;
  caseId: string;
  conversationId: string;
  timestamp: string;
  approvedBy: string;
  upiId: string;
  phone: string;
  telecomCircle: string;
  kycName: string;
  bankName: string;
  ifsc: string;
  dropCoordinates?: string;
  locationLandmark?: string;
  rawPayloadHash: string;
  amountRequested?: string;
  cryptoAddress?: string;
}

export interface Message {
  id: string;
  sender: string;
  senderType: 'SUSPECT' | 'UNDERCOVER_AGENT' | 'SYSTEM';
  text: string;
  timestamp: string;
  isEncrypted?: boolean;
  slangTags?: string[];
  hasAttachment?: boolean;
  attachmentType?: 'QR_CODE' | 'GEO_PIN' | 'SESSION_KEY';
}

export interface Conversation {
  id: string;
  caseId: string;
  caseNumber: string;
  channelName: string;
  platform: PlatformType;
  suspectAlias: string;
  threatLevel: ThreatLevel;
  narcoticSubstance: string;
  messages: Message[];
  pendingAiSuggestion?: {
    prompt: string;
    rationale: string;
    targetIntel: string;
    simulatedReply: string;
    simulatedExtraction: ExtractedIntel;
  };
  unreadCount?: number;
  lastActive: string;
  isExtracted?: boolean;
  extractedData?: ExtractedIntel;
}

export interface SuspectAlias {
  handle: string;
  platform: PlatformType;
  firstSeen: string;
  confidence: number;
  ipMask?: string;
}

export interface Suspect {
  id: string;
  primaryAlias: string;
  realNameEstimate: string;
  riskScore: number; // 0 to 100
  status: 'SURVEILLANCE_ACTIVE' | 'WARRANT_ISSUED' | 'INTERCEPT_PENDING';
  knownAliases: SuspectAlias[];
  linguisticProfile: {
    hindiEnglishMixing: number; // %
    punctuationIdiosyncrasy: number; // %
    emojiVectorMatch: number; // %
    slangVocabularyOverlap: number; // %
    timePatternMatch: number; // %
    primaryKeywords: string[];
    topEmojis: string[];
    typicalCadence: string;
  };
  matchHistory: {
    comparedText: string;
    matchedAlias: string;
    confidence: number;
    timestamp: string;
  }[];
  notes: string;
  lastActiveSector: string;
}

export interface Case {
  id: string;
  caseNumber: string;
  title: string;
  narcoticType: string;
  status: CaseStatus;
  threatLevel: ThreatLevel;
  createdAt: string;
  officerId: string;
  leadOfficer: string;
  locationTarget: string;
  summary: string;
  linkedSuspectId: string;
  evidenceItemsCount: number;
}

export interface AlertItem {
  id: string;
  caseId: string;
  caseNumber: string;
  priority: 'P1_CRITICAL' | 'P2_HIGH' | 'P3_TACTICAL';
  title: string;
  message: string;
  suspectAlias: string;
  locationSector: string;
  extractedHandle?: string;
  timestamp: string;
  acknowledged: boolean;
  officerName?: string;
  actionRequired?: string;
}

export interface AuditLogEntry {
  id: string;
  caseId: string;
  caseNumber: string;
  action: string;
  details: string;
  officerId: string;
  officerBadge: string;
  timestamp: string;
  hash: string;
}

export interface DropZone {
  id: string;
  sector: string;
  name: string;
  coordinates: { x: number; y: number }; // Relative map coordinates 0-100%
  threatLevel: ThreatLevel;
  incidentCount: number;
  recentActivity: string;
  aiForecastProbability: number;
  recommendedPatrol: string;
  landmarks: string[];
  activeSting: boolean;
  interceptHistory: string[];
}

export interface OfficerProfile {
  id: string;
  name: string;
  badgeNumber: string;
  rank: string;
  unit: string;
  station: string;
  clearanceLevel: string;
}
