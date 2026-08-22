import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Fingerprint,
  Shield,
  Search,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Network,
  Share2,
  Cpu,
  BarChart2,
  Layers,
  ArrowRight,
  Radar as RadarIcon
} from 'lucide-react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

const PRESET_SNIPPETS = [
  {
    title: 'Intercept A (Telegram Crystal Meth Lead)',
    text: 'Bro fresh stock landed from HP route ❄️❄️ 99% pure crystal ice. Dead drop near Botanical Garden gate 2 or Sec 25 behind park 🛵📦 Advance UPI only bro.',
    tag: 'Meth / Synthetic',
  },
  {
    title: 'Intercept B (Session Dutch MDMA Vault)',
    text: 'Lotus vault open tonight 🌸 Dutch imported MDMA pills Tesla stamps. PU gate is hot bro police barricade on Madhya Marg. Pay 50% via paytm wallet QR.',
    tag: 'MDMA / Party Tabs',
  },
  {
    title: 'Intercept C (Dread Forum Organic Hydro)',
    text: 'Organic hydro buds vacuum sealed. Courier pickup from IT park area or direct dead drop near Kishangarh turn. Gpay ready.',
    tag: 'Cannabis / Hydro',
  },
];

export const AliasUnmasker: React.FC = () => {
  const { suspects, unmaskText, setActiveTab } = useStore();
  const [inputText, setInputText] = useState<string>(PRESET_SNIPPETS[0].text);
  const [analyzedResults, setAnalyzedResults] = useState(unmaskText(PRESET_SNIPPETS[0].text));
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const handleRunAnalysis = (textToAnalyze?: string) => {
    const text = textToAnalyze !== undefined ? textToAnalyze : inputText;
    if (!text.trim()) return;

    setIsAnalyzing(true);
    setTimeout(() => {
      const results = unmaskText(text);
      setAnalyzedResults(results);
      setIsAnalyzing(false);
    }, 450);
  };

  const topMatch = analyzedResults[0];

  // Radar chart comparison data
  const radarData = topMatch
    ? [
        { subject: 'Slang Lexicon', value: topMatch.breakdown.slangVocabularyOverlap, fullMark: 100 },
        { subject: 'Emoji Vector', value: topMatch.breakdown.emojiVectorMatch, fullMark: 100 },
        { subject: 'Punctuation Cadence', value: topMatch.breakdown.punctuationIdiosyncrasy, fullMark: 100 },
        { subject: 'Hindi-English Mix', value: topMatch.breakdown.hindiEnglishMixing, fullMark: 100 },
        { subject: 'Active Time Window', value: topMatch.breakdown.timePatternMatch, fullMark: 100 },
      ]
    : [];

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="bg-[#111111] border-2 border-black p-6 sm:p-7 brutal-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 bg-[#FFD100] border-2 border-black flex items-center justify-center brutal-shadow-sm shrink-0">
              <Fingerprint className="w-6 h-6 text-black" />
            </div>
            <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] tracking-wide leading-none">
              STYLOMETRIC ALIAS UNMASKER & LINGUISTIC ENGINE
            </h2>
          </div>
          <p className="text-xs text-[#888888] font-mono mt-2">
            Forensic cross-correlation of emoji vector spaces, punctuation cadence, and slang lexicons under Section 65B IEA.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <span className="stamp-verified text-xs px-2 py-0.5 font-bold">AI STYLOMETRY v4.2</span>
        </div>
      </div>

      {/* Input Analysis Cockpit */}
      <div className="bg-[#141414] border-2 border-black p-5 brutal-shadow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono font-bold text-[#FFD100] uppercase tracking-wider flex items-center space-x-1.5">
            <Search className="w-3.5 h-3.5" />
            <span>PASTE ENCRYPTED CHAT / DARKNET TRANSCRIPT FOR STYLOMETRIC MATCHING</span>
          </span>
          <span className="text-[10px] font-mono text-[#777777]">
            Natural Language Processing Vectorizer
          </span>
        </div>

        {/* Preset Selectors */}
        <div className="flex flex-wrap gap-2 mb-3">
          {PRESET_SNIPPETS.map((snippet, idx) => (
            <button
              key={idx}
              onClick={() => {
                setInputText(snippet.text);
                handleRunAnalysis(snippet.text);
              }}
              className={`px-3 py-1.5 text-xs font-mono border transition-all text-left flex items-center space-x-2 ${
                inputText === snippet.text
                  ? 'bg-[#FFD100] text-black border-black font-bold brutal-shadow-sm'
                  : 'bg-[#1C1C1C] text-[#AAAAAA] border-[#333333] hover:text-white hover:border-[#666666]'
              }`}
            >
              <span>{snippet.title}</span>
              <span className="text-[10px] px-1 bg-black text-[#FFD100] border border-[#444444]">
                {snippet.tag}
              </span>
            </button>
          ))}
        </div>

        {/* Text Area */}
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          rows={3}
          placeholder="Paste suspect darknet messages, forum postings, or Telegram intercepts here..."
          className="w-full bg-black border-2 border-[#333333] focus:border-[#FFD100] text-xs font-mono text-[#F5F5F0] p-3 outline-none leading-relaxed"
        />

        <div className="mt-3 flex items-center justify-between">
          <span className="text-[11px] font-mono text-[#666666]">
            Characters: {inputText.length} • Token Count: {inputText.split(' ').filter(Boolean).length}
          </span>

          <button
            onClick={() => handleRunAnalysis()}
            disabled={isAnalyzing}
            className="px-6 py-2.5 bg-[#FFD100] hover:bg-[#ffe04d] text-black font-mono font-extrabold text-xs tracking-wider border-2 border-black brutal-shadow brutal-btn flex items-center space-x-2 cursor-pointer"
          >
            {isAnalyzing ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                <span>MATCHING LINGUISTIC VECTORS...</span>
              </>
            ) : (
              <>
                <Cpu className="w-4 h-4 text-black" />
                <span>EXECUTE STYLOMETRIC MATCH</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Analysis Results Grid */}
      {topMatch && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Primary Suspect Match Card (7 Cols) */}
          <div className="lg:col-span-7 bg-[#111111] border-3 border-black brutal-shadow p-5 relative overflow-hidden">
            {/* Header Stamp */}
            <div className="flex items-start justify-between border-b-2 border-[#262626] pb-4 mb-4">
              <div>
                <span className="text-xs font-mono text-[#FFD100] uppercase font-bold tracking-widest block mb-1">
                  PRIMARY TARGET CORRELATION
                </span>
                <h3 className="font-anton text-4xl sm:text-5xl lg:text-6xl text-[#F5F5F0] tracking-wide leading-none">
                  {topMatch.suspect.primaryAlias}
                </h3>
                <span className="text-sm font-mono text-[#888888] mt-2 block">
                  Identified as: <strong className="text-white text-base">{topMatch.suspect.realNameEstimate}</strong>
                </span>
              </div>

              {/* Confidence Score Pill */}
              <div className="text-right shrink-0">
                <div className="font-anton text-6xl sm:text-7xl lg:text-8xl text-[#FFD100] leading-none">
                  {topMatch.confidence}%
                </div>
                <div className="text-xs font-mono text-emerald-400 font-bold uppercase mt-1.5 tracking-wider">
                  CONFIDENCE MATCH
                </div>
              </div>
            </div>

            {/* Statutory Verdict Banner */}
            <div className="bg-[#1A1500] border-2 border-[#FFD100] p-3 mb-5 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-[#FFD100]" />
                <span className="text-[#FFD100] font-extrabold">{topMatch.verdict}</span>
              </div>
              <span className="stamp-verified text-[9px]">NDPS S-65B</span>
            </div>

            {/* Radar Chart + Vector Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              {/* Radar Chart */}
              <div className="bg-[#0A0A0A] border border-[#262626] p-2 flex flex-col items-center justify-center">
                <div className="text-[10px] font-mono text-[#FFD100] font-bold uppercase mb-1">
                  5-DIMENSIONAL LINGUISTIC RADAR
                </div>
                <div className="w-full h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                      <PolarGrid stroke="#333333" />
                      <PolarAngleAxis dataKey="subject" stroke="#888888" tick={{ fill: '#AAAAAA', fontSize: 9, fontFamily: 'monospace' }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#444444" tick={false} />
                      <Radar name="Match %" dataKey="value" stroke="#FFD100" fill="#FFD100" fillOpacity={0.4} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0A0A0A',
                          borderColor: '#FFD100',
                          fontFamily: 'monospace',
                          fontSize: '11px',
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Progress Bars */}
              <div className="space-y-2 text-xs font-mono">
                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#CCCCCC]">Slang Lexicon:</span>
                    <span className="font-bold text-[#FFD100]">{topMatch.breakdown.slangVocabularyOverlap}%</span>
                  </div>
                  <div className="h-1.5 bg-[#222222]">
                    <div className="h-full bg-[#FFD100]" style={{ width: `${topMatch.breakdown.slangVocabularyOverlap}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#CCCCCC]">Emoji Vector:</span>
                    <span className="font-bold text-[#FFD100]">{topMatch.breakdown.emojiVectorMatch}%</span>
                  </div>
                  <div className="h-1.5 bg-[#222222]">
                    <div className="h-full bg-[#FFD100]" style={{ width: `${topMatch.breakdown.emojiVectorMatch}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#CCCCCC]">Punctuation Cadence:</span>
                    <span className="font-bold text-emerald-400">{topMatch.breakdown.punctuationIdiosyncrasy}%</span>
                  </div>
                  <div className="h-1.5 bg-[#222222]">
                    <div className="h-full bg-emerald-400" style={{ width: `${topMatch.breakdown.punctuationIdiosyncrasy}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#CCCCCC]">Hindi-English Mix:</span>
                    <span className="font-bold text-[#FFD100]">{topMatch.breakdown.hindiEnglishMixing}%</span>
                  </div>
                  <div className="h-1.5 bg-[#222222]">
                    <div className="h-full bg-[#FFD100]" style={{ width: `${topMatch.breakdown.hindiEnglishMixing}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#CCCCCC]">Operating Window (1-4 AM):</span>
                    <span className="font-bold text-emerald-400">{topMatch.breakdown.timePatternMatch}%</span>
                  </div>
                  <div className="h-1.5 bg-[#222222]">
                    <div className="h-full bg-emerald-400" style={{ width: `${topMatch.breakdown.timePatternMatch}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Matched Keywords & Emojis chips */}
            <div className="p-3 bg-[#0A0A0A] border border-[#262626] text-xs font-mono space-y-2">
              <div>
                <span className="text-[#888888] font-bold">MATCHED NARCO-KEYWORDS:</span>{' '}
                {topMatch.matchedKeywords.length > 0 ? (
                  topMatch.matchedKeywords.map((kw, i) => (
                    <span key={i} className="inline-block bg-[#222222] text-[#FFD100] border border-[#444444] px-1.5 py-0.2 mr-1 text-[11px] font-bold">
                      {kw}
                    </span>
                  ))
                ) : (
                  <span className="text-[#666666]">General syntax heuristics applied</span>
                )}
              </div>

              <div>
                <span className="text-[#888888] font-bold">EMOJI SIGNATURE PATTERN:</span>{' '}
                {topMatch.suspect.linguisticProfile.topEmojis.map((em, i) => (
                  <span key={i} className="inline-block bg-[#1A1A1A] px-2 py-0.5 border border-[#333333] mr-1 text-sm">
                    {em}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Suspect Multi-Alias Network Graph Board (5 Cols) */}
          <div className="lg:col-span-5 bg-[#111111] border-3 border-black brutal-shadow p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b-2 border-[#262626] pb-3 mb-4">
                <div className="flex items-center space-x-2">
                  <Network className="w-4 h-4 text-[#FFD100]" />
                  <h3 className="font-mono font-extrabold text-sm text-[#F5F5F0]">
                    CROSS-PLATFORM ALIAS CLUSTER BOARD
                  </h3>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 bg-[#222222] text-[#A0A0A0]">
                  {topMatch.suspect.knownAliases.length} LINKED IDENTITIES
                </span>
              </div>

              {/* Linked Aliases Visual List */}
              <div className="space-y-3">
                {topMatch.suspect.knownAliases.map((alias, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-[#161616] border-2 border-[#2A2A2A] hover:border-[#FFD100] transition-all text-xs font-mono relative group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span className="font-extrabold text-white text-sm">{alias.handle}</span>
                      </div>
                      <span className="text-[10px] font-extrabold px-1.5 py-0.5 bg-[#FFD100] text-black border border-black">
                        {alias.platform}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-[#888888] mt-1">
                      <span>First Seen: {alias.firstSeen}</span>
                      <span className="text-emerald-400 font-bold">
                        Link Confidence: {alias.confidence}%
                      </span>
                    </div>

                    {alias.ipMask && (
                      <div className="text-[10px] text-[#666666] font-mono mt-1 truncate">
                        IP Node: {alias.ipMask}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Suspect Intelligence Notes */}
              <div className="mt-4 p-3 bg-[#141414] border border-[#222222] text-xs font-mono">
                <span className="text-[#FFD100] font-bold block mb-1">FIELD INTELLIGENCE DOSSIER NOTE:</span>
                <p className="text-[#AAAAAA] leading-relaxed">
                  {topMatch.suspect.notes}
                </p>
                <div className="mt-2 text-[11px] text-[#888888]">
                  Last Active Operating Hub: <strong className="text-white">{topMatch.suspect.lastActiveSector}</strong>
                </div>
              </div>
            </div>

            {/* Action to Dossier */}
            <div className="mt-4 pt-3 border-t border-[#262626]">
              <button
                onClick={() => setActiveTab('dossier')}
                className="w-full py-2.5 bg-[#1F1F1F] hover:bg-[#FFD100] text-[#EAEAE5] hover:text-black font-mono font-bold text-xs tracking-wider border-2 border-[#333333] hover:border-black brutal-btn flex items-center justify-center space-x-2 cursor-pointer transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>INCLUDE STYLOMETRY IN SECTION 65B CERTIFICATE →</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
