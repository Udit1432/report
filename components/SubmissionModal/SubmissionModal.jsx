'use client';

import React from 'react';
import { CheckCircle2, QrCode, Download, Printer, ArrowRight, ShieldCheck, X } from 'lucide-react';
import { TRANSLATIONS } from '../../lib/translations';

export default function SubmissionModal({ 
  isOpen, 
  onClose, 
  ackNumber, 
  currentLang, 
  onTrackClick,
  onPrintClick 
}) {
  if (!isOpen) return null;
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative text-center">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon */}
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 ring-8 ring-emerald-50">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h3 className="text-xl font-black text-slate-900 mb-1">
          Complaint Successfully Structured & Token Issued!
        </h3>
        <p className="text-xs text-slate-500 mb-6">
          Your complaint details have been compiled into an official police format.
        </p>

        {/* Acknowledgment Box */}
        <div className="bg-slate-50 border-2 border-dashed border-blue-300 rounded-2xl p-4 mb-6">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
            Official Acknowledgment Number
          </span>
          <div className="text-2xl font-black font-mono text-blue-800 tracking-wider">
            {ackNumber}
          </div>
          <p className="text-[10px] text-slate-400 mt-1">
            Keep this number safe for inquiries with the Investigating Officer or Bank Nodal Desk.
          </p>
        </div>

        {/* Immediate Next Steps */}
        <div className="text-left bg-blue-50/60 border border-blue-100 rounded-xl p-4 mb-6 space-y-2 text-xs text-blue-900">
          <p className="font-bold flex items-center gap-1.5 text-blue-800">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>Recommended Immediate Next Steps:</span>
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-700">
            <li><strong>Print Complaint:</strong> Print 2 physical copies of the generated FIR draft.</li>
            <li><strong>Sign & Attach ID:</strong> Attach self-attested Aadhaar / ID proof and bank statement.</li>
            <li><strong>Submit to Cyber Cell:</strong> Present to the Duty Officer at the nearest Cyber Police Station if physical verification is required.</li>
          </ul>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              onClose();
              onPrintClick();
            }}
            className="flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-3 px-4 rounded-xl transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Print FIR Copy</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onTrackClick();
            }}
            className="flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md transition-all active:scale-95"
          >
            <span>Track Progress</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

