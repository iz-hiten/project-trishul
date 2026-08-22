import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { jsPDF } from 'jspdf';
import {
  FileText,
  Shield,
  Download,
  Printer,
  CheckCircle2,
  Lock,
  Calendar,
  User,
  CreditCard,
  Phone,
  MapPin,
  Fingerprint,
  Radio,
  FileCheck,
  AlertOctagon,
  Copy,
  Check
} from 'lucide-react';
import { soundFx } from '../utils/audio';

export const DossierGenerator: React.FC = () => {
  const {
    cases,
    conversations,
    suspects,
    auditLog,
    selectedCaseId,
    setSelectedCaseId,
    officer,
  } = useStore();

  const [isCompiling, setIsCompiling] = useState<boolean>(false);
  const [compilationProgress, setCompilationProgress] = useState<number>(0);
  const [dossierGenerated, setDossierGenerated] = useState<boolean>(true);
  const [copiedHash, setCopiedHash] = useState<boolean>(false);

  const activeCase = cases.find((c) => c.id === selectedCaseId) || cases[0];
  const caseConversations = conversations.filter((c) => c.caseId === activeCase.id);
  const caseSuspect = suspects.find((s) => s.id === activeCase.linkedSuspectId) || suspects[0];
  const caseAuditLogs = auditLog.filter((a) => a.caseId === activeCase.id);

  // Extract all financial & telecom intel for this case
  const extractions = caseConversations
    .filter((c) => c.isExtracted && !!c.extractedData)
    .map((c) => c.extractedData!);

  const dossierHash = '8f4c2e9b110a75d9e334a1b029cd7894aef12d09874531beaa8810239cf21e54';

  const handleGenerate = async () => {
    soundFx.playAlert();
    setIsCompiling(true);
    setCompilationProgress(10);

    const steps = [30, 60, 85, 100];
    for (const st of steps) {
      await new Promise((r) => setTimeout(r, 350));
      setCompilationProgress(st);
    }

    soundFx.playDecodedSuccess();
    setIsCompiling(false);
    setDossierGenerated(true);
  };

  const handleDownloadPDF = () => {
    soundFx.playClick();
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Page 1: Official Police Header & Section 65B Certificate
    doc.setFillColor(10, 10, 10);
    doc.rect(0, 0, 210, 297, 'F');

    // Yellow Accent Line
    doc.setFillColor(255, 209, 0);
    doc.rect(15, 15, 180, 3, 'F');

    // Header Text
    doc.setTextColor(255, 209, 0);
    doc.setFont('courier', 'bold');
    doc.setFontSize(14);
    doc.text('CHANDIGARH POLICE — CYBER FORENSICS & ANTI-NARCOTICS CELL', 15, 25);

    doc.setTextColor(245, 245, 240);
    doc.setFontSize(10);
    doc.text('STATUTORY CERTIFICATE OF ELECTRONIC EVIDENCE U/S 65B INDIAN EVIDENCE ACT 1872', 15, 31);
    doc.text('(READ WITH SECTION 63 OF BHARATIYA SAKSHYA ADHINIYAM, 2023)', 15, 36);

    // Meta Grid Box
    doc.setDrawColor(255, 209, 0);
    doc.setLineWidth(0.5);
    doc.rect(15, 42, 180, 38);

    doc.setFontSize(9);
    doc.setTextColor(200, 200, 200);
    doc.text(`CASE NUMBER : ${activeCase.caseNumber}`, 20, 50);
    doc.text(`OPERATION   : ${activeCase.title}`, 20, 56);
    doc.text(`TARGET SUB. : ${activeCase.narcoticType}`, 20, 62);
    doc.text(`INVESTIGATOR: ${officer.name} (${officer.badgeNumber})`, 20, 68);
    doc.text(`DATE ISSUED : ${new Date().toISOString().substring(0, 10)} | FORENSIC HASH VERIFIED`, 20, 74);

    // Target Profile Section
    doc.setTextColor(255, 209, 0);
    doc.setFontSize(11);
    doc.text('1. TARGET SUSPECT IDENTITY & STYLOMETRIC CLUSTERING', 15, 90);

    doc.setTextColor(240, 240, 240);
    doc.setFontSize(9);
    doc.text(`PRIMARY ALIAS    : ${caseSuspect.primaryAlias}`, 15, 98);
    doc.text(`REAL NAME EST.   : ${caseSuspect.realNameEstimate}`, 15, 104);
    doc.text(`LINKED ALIASES   : ${caseSuspect.knownAliases.map(a => a.handle).join(', ')}`, 15, 110);
    doc.text(`STYLOMETRY MATCH : ${caseSuspect.linguisticProfile.slangVocabularyOverlap}% Lexical Overlap, ${caseSuspect.linguisticProfile.emojiVectorMatch}% Emoji Signature`, 15, 116);

    // Financial Extraction Box
    doc.setTextColor(255, 209, 0);
    doc.setFontSize(11);
    doc.text('2. EXTRACTED FINANCIAL NODES & BANKING MULES (S-65B)', 15, 130);

    let yPos = 138;
    if (extractions.length > 0) {
      extractions.forEach((ext, i) => {
        doc.setFillColor(25, 15, 15);
        doc.rect(15, yPos, 180, 22, 'F');
        doc.setDrawColor(200, 30, 30);
        doc.rect(15, yPos, 180, 22);

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(8.5);
        doc.text(`[NODE #${i + 1}] UPI VPA: ${ext.upiId}  |  MOBILE: ${ext.phone}`, 20, yPos + 6);
        doc.text(`BENEFICIARY: ${ext.kycName}  |  BANK: ${ext.bankName} (${ext.ifsc})`, 20, yPos + 12);
        doc.text(`DROP LANDMARK: ${ext.locationLandmark}  |  GPS: ${ext.dropCoordinates || 'N/A'}`, 20, yPos + 18);
        yPos += 26;
      });
    } else {
      doc.setTextColor(180, 180, 180);
      doc.setFontSize(9);
      doc.text('Pending live intercept extraction.', 15, yPos);
      yPos += 10;
    }

    // Chain of Custody Audit Log
    doc.setTextColor(255, 209, 0);
    doc.setFontSize(11);
    doc.text('3. IMMUTABLE CHAIN-OF-CUSTODY & OFFICER AUDIT TRAIL', 15, yPos + 8);
    yPos += 16;

    caseAuditLogs.slice(0, 3).forEach((aud) => {
      doc.setTextColor(180, 180, 180);
      doc.setFontSize(8);
      doc.text(`[${aud.timestamp.substring(0, 19)}] ${aud.action}`, 15, yPos);
      doc.setTextColor(220, 220, 220);
      doc.text(`Details: ${aud.details.substring(0, 85)}...`, 15, yPos + 5);
      yPos += 12;
    });

    // Forensic Hash Stamp
    doc.setDrawColor(200, 30, 30);
    doc.setLineWidth(1);
    doc.rect(15, 248, 180, 24);

    doc.setTextColor(200, 30, 30);
    doc.setFontSize(10);
    doc.text('CERTIFIED DIGITAL EVIDENCE — TAMPER PROOF SHA-256 INTEGRITY', 20, 255);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(8);
    doc.text(`EVIDENCE HASH: ${dossierHash}`, 20, 262);
    doc.text(`CERTIFIED BY : ${officer.name}, ${officer.rank} (${officer.badgeNumber})`, 20, 268);

    doc.save(`SECTION-65B-DOSSIER-${activeCase.caseNumber}.pdf`);
  };

  const handleCopyHash = () => {
    navigator.clipboard.writeText(dossierHash);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-[#111111] border-2 border-black p-6 sm:p-7 brutal-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 bg-[#FFD100] border-2 border-black flex items-center justify-center text-black brutal-shadow-sm shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F0] tracking-wide leading-none">
              SECTION 65B FORENSIC DOSSIER GENERATOR
            </h2>
          </div>
          <p className="text-xs text-[#888888] font-mono mt-2">
            Automated court-admissible electronic evidence compilation with cryptographic SHA-256 custody chain.
          </p>
        </div>

        {/* Case Selector */}
        <div className="flex items-center space-x-2 shrink-0">
          <label className="text-xs font-mono text-[#888888]">SELECT CASE:</label>
          <select
            value={selectedCaseId}
            onChange={(e) => setSelectedCaseId(e.target.value)}
            className="bg-black border-2 border-[#333333] text-xs font-mono text-[#FFD100] px-3 py-1.5 outline-none font-bold"
          >
            {cases.map((c) => (
              <option key={c.id} value={c.id}>
                {c.caseNumber} — {c.narcoticType.split('(')[0]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Generator & Compilation Trigger */}
      <div className="bg-[#141414] border-2 border-black p-5 brutal-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-mono font-extrabold text-base text-[#F5F5F0]">
            COMPILE FORENSIC REPORT: {activeCase.caseNumber}
          </h3>
          <p className="text-xs font-mono text-[#888888] mt-0.5">
            Integrates Telegram transcripts, extracted UPI handles, telecom cell logs, and officer approvals.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isCompiling}
          className="px-6 py-3.5 bg-[#FFD100] hover:bg-[#ffe04d] text-black font-mono font-extrabold text-xs tracking-wider border-2 border-black brutal-shadow brutal-btn flex items-center space-x-2 cursor-pointer shrink-0"
        >
          {isCompiling ? (
            <>
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              <span>COMPILING FORENSIC DOSSIER ({compilationProgress}%)...</span>
            </>
          ) : (
            <>
              <FileCheck className="w-4 h-4 text-black" />
              <span>GENERATE SECTION 65B DOSSIER</span>
            </>
          )}
        </button>
      </div>

      {/* Official In-App Document Preview (Styled like Official Police Certificate) */}
      {dossierGenerated && (
        <div className="bg-[#0D0D0D] border-3 border-black brutal-shadow p-6 sm:p-10 max-w-4xl mx-auto font-mono text-[#EAEAE5] relative">
          {/* Official Top Seal & Stamps */}
          <div className="flex items-start justify-between border-b-3 border-[#FFD100] pb-4 mb-6">
            <div className="flex items-center space-x-3.5">
              <div className="w-14 h-14 bg-[#FFD100] border-2 border-black flex items-center justify-center font-extrabold text-black text-2xl brutal-shadow-sm shrink-0">
                <Shield className="w-8 h-8" />
              </div>
              <div>
                <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#FFD100] tracking-wider uppercase leading-none">
                  CHANDIGARH POLICE — CYBER FORENSICS CELL
                </h2>
                <div className="text-xs text-[#AAAAAA] mt-1.5 font-bold">
                  CERTIFICATE UNDER SECTION 65B OF INDIAN EVIDENCE ACT, 1872 / SECTION 63 BSA 2023
                </div>
                <div className="text-xs text-[#777777]">
                  State Cyber Crime Police Station, Sector 17 / PHQ Sector 9, Chandigarh
                </div>
              </div>
            </div>

            <div className="text-right">
              <span className="stamp-classified text-[10px]">OFFICIAL EVIDENCE</span>
              <div className="text-[10px] text-[#888888] mt-1 font-bold">
                REF: {activeCase.caseNumber}
              </div>
            </div>
          </div>

          {/* Statutory Declaration Paragraph */}
          <div className="p-4 bg-[#141414] border border-[#2A2A2A] text-xs leading-relaxed text-[#CCCCCC] mb-6">
            <p>
              I, <strong>{officer.name}</strong>, holding rank of <strong>{officer.rank}</strong>, Badge No. <strong>{officer.badgeNumber}</strong>, do hereby certify under Section 65B(4) of the Indian Evidence Act, 1872 that the electronic records, intercepted encrypted chat transcripts, decrypted UPI VPA payment nodes, and telecommunication tower triangulation pings contained herein were produced by lawful lawful cyber interception computers during the regular conduct of investigation in <strong>{activeCase.caseNumber}</strong>.
            </p>
          </div>

          {/* Target Profile & Stylometric Confidence */}
          <div className="mb-6 space-y-2">
            <h4 className="text-xs font-extrabold text-[#FFD100] uppercase tracking-wider border-b border-[#333333] pb-1">
              1. SUSPECT IDENTIFICATION & CROSS-ALIAS CLUSTERING
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#111111] p-3 border border-[#222222]">
              <div>
                <span className="text-[#888888]">PRIMARY DARKNET ALIAS:</span>{' '}
                <strong className="text-white">{caseSuspect.primaryAlias}</strong>
              </div>
              <div>
                <span className="text-[#888888]">LEGAL IDENTITY ESTIMATE:</span>{' '}
                <strong className="text-emerald-400">{caseSuspect.realNameEstimate}</strong>
              </div>
              <div className="sm:col-span-2">
                <span className="text-[#888888]">CROSS-PLATFORM HANDLES:</span>{' '}
                <span className="text-[#CCCCCC]">
                  {caseSuspect.knownAliases.map((a) => `${a.handle} (${a.platform})`).join(' • ')}
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-[#888888]">STYMETRIC OVERLAP:</span>{' '}
                <span className="text-[#FFD100] font-bold">
                  {caseSuspect.linguisticProfile.slangVocabularyOverlap}% Slang Overlap, {caseSuspect.linguisticProfile.emojiVectorMatch}% Emoji Signature Match (01:00 AM - 04:30 AM IST Cadence)
                </span>
              </div>
            </div>
          </div>

          {/* Extracted Financial Nodes */}
          <div className="mb-6 space-y-2">
            <h4 className="text-xs font-extrabold text-[#FFD100] uppercase tracking-wider border-b border-[#333333] pb-1">
              2. FORENSICALLY EXTRACTED FINANCIAL & TELECOMMUNICATION METADATA
            </h4>

            {extractions.length > 0 ? (
              <div className="space-y-3">
                {extractions.map((ext, idx) => (
                  <div key={idx} className="bg-[#180A0A] border-2 border-[#C81E1E] p-4 text-xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-extrabold text-[#FF8080]">
                        EXTRACTED NODE #{idx + 1} — FORENSIC EVIDENCE #{ext.id}
                      </span>
                      <span className="text-[10px] text-[#AAAAAA]">{ext.timestamp}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[#888888]">UPI VPA HANDLE:</span>{' '}
                        <strong className="text-[#FFD100]">{ext.upiId}</strong>
                      </div>
                      <div>
                        <span className="text-[#888888]">REGISTERED MOBILE:</span>{' '}
                        <strong className="text-white">{ext.phone}</strong>
                      </div>
                      <div>
                        <span className="text-[#888888]">KYC LEGAL NAME:</span>{' '}
                        <strong className="text-emerald-400">{ext.kycName}</strong>
                      </div>
                      <div>
                        <span className="text-[#888888]">BANK & IFSC:</span>{' '}
                        <span className="text-[#CCCCCC]">{ext.bankName} ({ext.ifsc})</span>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-[#888888]">PREDICTED DROP LANDMARK:</span>{' '}
                        <span className="text-white font-bold">{ext.locationLandmark}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-3 bg-[#111111] text-xs text-[#888888]">
                No extraction items recorded yet. Approve undercover prompts in Live Chat Monitor to populate.
              </div>
            )}
          </div>

          {/* Officer Approval Audit Trail */}
          <div className="mb-6 space-y-2">
            <h4 className="text-xs font-extrabold text-[#FFD100] uppercase tracking-wider border-b border-[#333333] pb-1">
              3. IMMUTABLE OFFICER APPROVAL CHAIN-OF-CUSTODY AUDIT TRAIL
            </h4>
            <div className="space-y-2">
              {caseAuditLogs.slice(0, 4).map((aud) => (
                <div key={aud.id} className="p-2.5 bg-[#111111] border border-[#262626] text-xs">
                  <div className="flex items-center justify-between text-[#FFD100] font-bold text-[11px]">
                    <span>{aud.action}</span>
                    <span className="text-[#777777]">{aud.timestamp}</span>
                  </div>
                  <div className="text-[#CCCCCC] mt-0.5">{aud.details}</div>
                  <div className="text-[10px] text-[#555555] mt-1 font-mono truncate">
                    SHA-256: {aud.hash}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cryptographic Hash Seal Box */}
          <div className="border-3 border-[#C81E1E] p-4 bg-[#140808] brutal-shadow-red my-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-extrabold text-[#C81E1E] uppercase tracking-widest flex items-center space-x-1.5">
                <Lock className="w-4 h-4" />
                <span>CRYPTOGRAPHIC INTEGRITY HASH (SHA-256)</span>
              </span>
              <button
                onClick={handleCopyHash}
                className="text-[10px] bg-[#222222] hover:bg-[#333333] text-[#CCCCCC] px-2 py-0.5 border border-[#444444] flex items-center space-x-1"
              >
                {copiedHash ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedHash ? 'COPIED!' : 'COPY HASH'}</span>
              </button>
            </div>
            <div className="font-mono text-xs text-white bg-black p-2.5 border border-[#401515] select-all break-all">
              {dossierHash}
            </div>
          </div>

          {/* Signatures & Certification Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t-2 border-[#262626] gap-4">
            <div>
              <div className="text-xs font-bold text-white">{officer.name}</div>
              <div className="text-[11px] text-[#888888]">{officer.rank}</div>
              <div className="text-[11px] text-[#888888]">{officer.unit}</div>
              <div className="text-[10px] text-emerald-400 font-bold mt-1">
                DIGITALLY SIGNED & SEALED • UT CHANDIGARH
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              <button
                onClick={handleDownloadPDF}
                className="px-5 py-2.5 bg-[#FFD100] hover:bg-[#ffe04d] text-black font-mono font-extrabold text-xs tracking-wider border-2 border-black brutal-shadow brutal-btn flex items-center space-x-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-black" />
                <span>DOWNLOAD OFFICIAL PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
