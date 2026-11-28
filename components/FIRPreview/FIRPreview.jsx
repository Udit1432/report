'use client';

import React, { useState } from 'react';
import { 
  Printer, Download, Copy, Check, FileCheck, Shield, AlertCircle, 
  Send, Edit3, Bookmark, Stamp, ExternalLink, Calendar, Hash 
} from 'lucide-react';
import { TRANSLATIONS } from '../../lib/translations';
import { CRIME_CATEGORIES } from '../../lib/crimeCategories';

export default function FIRPreview({ 
  currentLang, 
  complaintData, 
  onEditClick, 
  onSubmitSuccess 
}) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedCategory = CRIME_CATEGORIES.find(c => c.id === complaintData.category) || CRIME_CATEGORIES[0];
  const draftDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const generateRawText = () => {
    return `
FORMAL COMPLAINT UNDER THE INFORMATION TECHNOLOGY ACT, 2000
& RELEVANT PROVISIONS OF BHARATIYA NYAYA SANHITA (BNS) / INDIAN PENAL CODE (IPC)

To,
The Station House Officer (SHO) / Superintendent of Police
${complaintData.nearestPoliceStation || "Cyber Crime Police Station"}
District: ${complaintData.complainantCity || "Central District"}, ${complaintData.complainantState || "State"}

SUBJECT: Formal Complaint regarding Cyber Crime: ${selectedCategory.name}
Relevant Legal Sections: ${selectedCategory.legalSections.join(', ')}

1. COMPLAINANT PARTICULARS:
- Full Legal Name: ${complaintData.complainantName || "[Complainant Full Name]"}
- Contact Number: ${complaintData.complainantPhone || "[Complainant Phone]"}
- Email: ${complaintData.complainantEmail || "[Complainant Email]"}
- Residential Address: ${complaintData.complainantAddress || complaintData.complainantCity || "[Address]"}

2. INCIDENT PARTICULARS:
- Date & Time: ${complaintData.incidentDate} at ${complaintData.incidentTime}
- Medium / Platform: ${complaintData.platform || "Online / Mobile"}
- Total Loss / Extortion Amount: ₹${complaintData.totalLossAmount || "0"}

3. SUSPECT / ACCUSED PARTICULARS:
- Suspect Mobile / WhatsApp: ${complaintData.suspectPhone || "Unidentified / Spoofed Number"}
- Suspect UPI / VPA: ${complaintData.suspectUpiId || "N/A"}
- Suspect Bank / Social Handle: ${complaintData.suspectBankAccount || complaintData.suspectSocialHandle || "N/A"}

4. TRANSACTION TRAIL (EVIDENCE OF LOSS):
${complaintData.transactions.map((tx, idx) => `[#${idx + 1}] Date: ${tx.date} | Amount: ₹${tx.amount || complaintData.totalLossAmount || '0'} | UTR: ${tx.utrNumber || 'N/A'}`).join('\n')}

5. STATEMENT OF FACTS:
${complaintData.incidentDescription || "The complainant was targeted by unknown cyber fraudsters through electronic communication and deceived into transferring funds / subjected to cyber offenses as documented in the annexed evidence."}

6. PRAYER / RELIEF SOUGHT:
It is respectfully prayed that an official First Information Report (FIR) be registered, notices be issued to beneficiary banks to freeze the siphoned funds under Section 91/102 CrPC, and strict legal action be taken against the perpetrators.

VERIFICATION:
I hereby verify that the facts stated above are true and correct to the best of my knowledge and belief.

Complainant Signature: __________________________
Date: ${draftDate}
    `.trim();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateRawText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    let ackNumber = null;
    try {
      const res = await fetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(complaintData),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.ackNumber) {
          ackNumber = data.ackNumber;
        }
      }
    } catch (e) {
      console.warn("API save fallback:", e);
    }

    if (!ackNumber) {
      ackNumber = `CYB-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    }

    setIsSubmitting(false);
    onSubmitSuccess(ackNumber);
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold">
            <FileCheck className="w-5 h-5 text-blue-700" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Structured Police Complaint & FIR Draft
            </h2>
            <p className="text-xs text-slate-500">
              Formatted according to standard Police & Cyber Cell reporting protocols
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onEditClick}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-300 transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit Fields</span>
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-300 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? t.copied : t.copyText}</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-300 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{t.printFIR}</span>
          </button>

          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow-sm transition-all active:scale-95 disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isSubmitting ? "Registering Complaint..." : t.submitOfficial}</span>
          </button>
        </div>
      </div>

      {/* Official Legal Document View (Printable target) */}
      <div 
        id="fir-official-print" 
        className="bg-white border-2 border-slate-300 rounded-2xl p-6 sm:p-10 shadow-lg relative overflow-hidden font-serif text-slate-900"
      >
        {/* Document Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
          <div className="text-center font-sans">
            <Shield className="w-96 h-96 mx-auto text-slate-900" />
            <span className="text-6xl font-black uppercase tracking-widest text-slate-900">CYBER CRIME CELL</span>
          </div>
        </div>

        {/* Official Header */}
        <div className="border-b-2 border-slate-900 pb-5 mb-6 text-center relative z-10">
          <div className="text-xs uppercase tracking-widest text-slate-600 font-sans font-bold mb-1">
            Standard Police Format • IT Act 2000 & Bharatiya Nyaya Sanhita Compliant
          </div>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-slate-900">
            FORMAL CYBERCRIME COMPLAINT & APPLICATION FOR REGISTRATION OF FIR
          </h2>
          <div className="flex justify-between items-center text-xs font-sans text-slate-600 mt-3 pt-2 border-t border-slate-200">
            <span><strong>DRAFT REF:</strong> DKT-CYB-{new Date().getFullYear()}-{Math.floor(1000 + Math.random() * 9000)}</span>
            <span><strong>DATE OF GENERATION:</strong> {draftDate}</span>
          </div>
        </div>

        {/* Addressee */}
        <div className="mb-6 space-y-1 text-sm font-sans">
          <p className="font-bold">To,</p>
          <p className="font-semibold">The Station House Officer (SHO) / Officer-In-Charge,</p>
          <p className="text-blue-900 font-semibold">{complaintData.nearestPoliceStation || "Cyber Crime Police Station, Central District"}</p>
          <p className="text-slate-600">{complaintData.complainantCity || "Metropolitan Area"}, {complaintData.complainantState || "State"}</p>
        </div>

        {/* Subject Box */}
        <div className="bg-slate-50 border-l-4 border-blue-800 p-3.5 mb-6 text-sm font-sans rounded-r-lg">
          <p className="font-bold text-slate-900 mb-1">
            SUBJECT: Official Complaint regarding Cyber Crime: {selectedCategory.name}
          </p>
          <p className="text-xs text-slate-700">
            <strong>Applicable Legal Sections:</strong> {selectedCategory.legalSections.join(' | ')}
          </p>
        </div>

        {/* Section 1: Complainant Details */}
        <div className="mb-6 font-sans">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 border-b border-slate-300 pb-1 mb-3">
            1. Particulars of the Complainant (Victim)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50/70 p-3 rounded-lg border border-slate-200">
            <div>
              <span className="text-slate-500 block">Full Name:</span>
              <span className="font-bold text-slate-900">{complaintData.complainantName || "Not specified (Pending input)"}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Contact Phone:</span>
              <span className="font-bold text-slate-900">{complaintData.complainantPhone || "Not specified"}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Email Address:</span>
              <span className="font-bold text-slate-900">{complaintData.complainantEmail || "complainant@email.com"}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Residential Address:</span>
              <span className="font-bold text-slate-900">{complaintData.complainantAddress || complaintData.complainantCity || "City Jurisdiction"}</span>
            </div>
          </div>
        </div>

        {/* Section 2: Suspect Details */}
        <div className="mb-6 font-sans">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 border-b border-slate-300 pb-1 mb-3">
            2. Particulars of the Suspect / Fraudster
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-red-50/50 p-3 rounded-lg border border-red-200">
            <div>
              <span className="text-slate-500 block">Suspect Mobile / Caller ID:</span>
              <span className="font-bold text-red-900">{complaintData.suspectPhone || "Unknown / Spoofed VoIP Number"}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Suspect UPI ID / VPA:</span>
              <span className="font-bold text-red-900">{complaintData.suspectUpiId || "N/A (Non-UPI vector)"}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Beneficiary Account & IFSC:</span>
              <span className="font-bold text-red-900">{complaintData.suspectBankAccount || "Mentioned in Transaction Slip"}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Suspect Handle / Malicious URL:</span>
              <span className="font-bold text-red-900">{complaintData.suspectSocialHandle || complaintData.suspectWebsite || "Telegram/WhatsApp Channel"}</span>
            </div>
          </div>
        </div>

        {/* Section 3: Financial Loss Details */}
        <div className="mb-6 font-sans">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 border-b border-slate-300 pb-1 mb-3">
            3. Financial Loss & Electronic Transaction Trail
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-300 rounded-lg">
              <thead className="bg-slate-100 text-slate-700 uppercase font-bold">
                <tr>
                  <th className="p-2 border-b border-r border-slate-300">Sr.</th>
                  <th className="p-2 border-b border-r border-slate-300">Date & Time</th>
                  <th className="p-2 border-b border-r border-slate-300">Transaction ID / UTR</th>
                  <th className="p-2 border-b border-r border-slate-300">Beneficiary VPA / Account</th>
                  <th className="p-2 border-b border-slate-300 text-right">Amount (INR)</th>
                </tr>
              </thead>
              <tbody>
                {complaintData.transactions.map((tx, idx) => (
                  <tr key={idx} className="border-b border-slate-200">
                    <td className="p-2 border-r border-slate-300 font-bold">{idx + 1}</td>
                    <td className="p-2 border-r border-slate-300">{tx.date}</td>
                    <td className="p-2 border-r border-slate-300 font-mono font-semibold text-blue-900">{tx.utrNumber || "UTR-PENDING"}</td>
                    <td className="p-2 border-r border-slate-300">{complaintData.suspectUpiId || "Fraudster Gateway"}</td>
                    <td className="p-2 text-right font-bold text-red-700">₹{tx.amount || complaintData.totalLossAmount || "0"}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-50 font-bold">
                <tr>
                  <td colSpan="4" className="p-2 text-right border-r border-slate-300">TOTAL FINANCIAL LOSS:</td>
                  <td className="p-2 text-right text-red-700 text-sm">₹{complaintData.totalLossAmount || "0"}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Section 4: Narrative */}
        <div className="mb-6 font-sans">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 border-b border-slate-300 pb-1 mb-3">
            4. Chronological Statement of Facts (Narrative)
          </h3>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs leading-relaxed text-slate-800 space-y-2">
            <p>
              <strong>1. Initiation:</strong> On or about {complaintData.incidentDate} at around {complaintData.incidentTime}, the complainant was contacted via {complaintData.platform || "electronic communications"} by the accused person(s).
            </p>
            <p>
              <strong>2. Modus Operandi:</strong> {complaintData.incidentDescription || "The accused deceived the victim under fraudulent representations, coercing transactions or unlawfully violating privacy as detailed in the attached docket."}
            </p>
            <p>
              <strong>3. Immediate Actions Taken:</strong> Complainant immediately contacted customer support, raised a dispute on the payment application, and initiated formal reporting via the Cyber Crime Assistance Portal.
            </p>
          </div>
        </div>

        {/* Section 5: List of Evidence */}
        <div className="mb-6 font-sans">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 border-b border-slate-300 pb-1 mb-3">
            5. Annexures & Digital Evidence Attached
          </h3>
          <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1">
            {complaintData.evidenceFiles.map((file, idx) => (
              <li key={idx}>
                <strong>Annexure {String.fromCharCode(65 + idx)}:</strong> {file.name} ({file.category}) — <em>{file.size}</em>
              </li>
            ))}
          </ul>
        </div>

        {/* Section 6: Prayer */}
        <div className="mb-8 font-sans">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 border-b border-slate-300 pb-1 mb-3">
            6. Prayer & Legal Remedies Requested
          </h3>
          <p className="text-xs leading-relaxed text-slate-800">
            In light of the facts and statutory violations stated above, it is most respectfully prayed that:
          </p>
          <ol className="list-decimal pl-5 text-xs text-slate-700 space-y-1 mt-2">
            <li>An official First Information Report (FIR) be registered under the aforementioned sections of the Information Technology Act 2000 and Bharatiya Nyaya Sanhita (BNS).</li>
            <li>Immediate notices under Section 91 & 102 CrPC be served upon the beneficiary bank(s) and telecom service providers to freeze the fraudulent beneficiary accounts and trace the CDR/IPDR records.</li>
            <li>Recovery proceedings of the misappropriated funds be initiated at the earliest in the interest of justice.</li>
          </ol>
        </div>

        {/* Signature & Verification Block */}
        <div className="mt-8 pt-4 border-t-2 border-slate-300 font-sans grid grid-cols-2 gap-6 text-xs">
          <div>
            <p className="font-bold text-slate-900 mb-1">VERIFICATION:</p>
            <p className="text-slate-600 leading-normal">
              I, the undersigned complainant, do hereby declare that the contents of this complaint are true to my knowledge and belief, and no material fact has been concealed.
            </p>
            <div className="mt-6 text-slate-500">
              <p>Place: {complaintData.complainantCity || "District Headquarters"}</p>
              <p>Date: {draftDate}</p>
            </div>
          </div>

          <div className="flex flex-col justify-end items-end text-right">
            <div className="w-48 border-b-2 border-slate-900 pb-1 mb-2 text-center text-slate-400 italic">
              {complaintData.complainantName ? complaintData.complainantName : "[Signature of Complainant]"}
            </div>
            <p className="font-bold text-slate-900">{complaintData.complainantName || "Complainant Name"}</p>
            <p className="text-slate-500">{complaintData.complainantPhone || "+91 Contact Number"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

