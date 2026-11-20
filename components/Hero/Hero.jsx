'use client';

import React from 'react';
import { ShieldCheck, PhoneForwarded, Clock, FileSpreadsheet, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { TRANSLATIONS } from '../../lib/translations';
import { CRIME_CATEGORIES } from '../../lib/crimeCategories';

export default function Hero({ currentLang, onSelectCategory, onStartAssistance }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pt-8 pb-12 border-b border-slate-700/60 no-print">
      {/* Decorative Glow Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-48 bg-blue-500/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-900/60 border border-blue-600/40 text-blue-300 text-xs font-semibold mb-4 backdrop-blur-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>AI-Powered Legal Incident Structuring & FIR Assistance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
            Victim of a Cyber Crime? <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300">
              We Help You Draft an Official FIR in Minutes.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 mb-8 leading-relaxed">
            Our AI Officer asks simple questions in your language, catalogs crucial evidence (transaction UTRs, suspect numbers, chat logs), and formats an official police complaint compliant with IT Act 2000.
          </p>

          {/* Golden 3 Steps Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left mb-8">
            <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-red-900/60 border border-red-700 flex items-center justify-center text-red-400 mb-2 font-bold text-sm">
                1
              </div>
              <h2 className="text-sm font-semibold text-white mb-1">Golden Hour Action</h2>
              <p className="text-xs text-slate-400">
                Call 1930 to freeze beneficiary bank accounts before fraudsters withdraw money.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-amber-900/60 border border-amber-700 flex items-center justify-center text-amber-400 mb-2 font-bold text-sm">
                2
              </div>
              <h2 className="text-sm font-semibold text-white mb-1">Preserve All Evidence</h2>
              <p className="text-xs text-slate-400">
                Keep screenshots with timestamps, sender UPI IDs, SMS headers & call records intact.
              </p>
            </div>

            <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl backdrop-blur-sm">
              <div className="w-8 h-8 rounded-lg bg-blue-900/60 border border-blue-700 flex items-center justify-center text-blue-400 mb-2 font-bold text-sm">
                3
              </div>
              <h2 className="text-sm font-semibold text-white mb-1">Generate Police FIR</h2>
              <p className="text-xs text-slate-400">
                Review structured legal text citing IT Act 66C/66D and download PDF for filing.
              </p>
            </div>
          </div>

          {/* Quick Category Buttons */}
          <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/80">
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">
              Select your incident type to begin guided assistant:
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {CRIME_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    onSelectCategory(cat.id);
                    onStartAssistance();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-700/70 hover:bg-blue-600 hover:text-white text-slate-200 border border-slate-600 transition-all shadow-sm active:scale-95"
                >
                  <span>{currentLang === 'hi' ? cat.nameHi : cat.name}</span>
                  <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-white" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

