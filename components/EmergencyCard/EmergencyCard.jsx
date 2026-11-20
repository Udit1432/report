'use client';

import React from 'react';
import { PhoneCall, ShieldAlert, AlertTriangle, ExternalLink, Lock, CheckCircle, Info } from 'lucide-react';
import { TRANSLATIONS } from '../../lib/translations';

export default function EmergencyCard({ currentLang }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  const quickHelplines = [
    { title: "National Cyber Crime Helpline", number: "1930", desc: "Toll-free 24x7 for quick transaction freeze", badge: "CRITICAL" },
    { title: "Emergency Police Service", number: "112", desc: "For imminent physical threats, sextortion, extortion", badge: "POLICE" },
    { title: "Women Helpline (Cyber Harassment)", number: "1091", desc: "Specialized cell for women safety & privacy breach", badge: "SUPPORT" },
    { title: "RBI Banking Ombudsman", number: "14448", desc: "For unresolved bank liability & unauthorized debits", badge: "BANKING" }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-700 space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between border-b border-slate-700 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shadow">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Emergency Cyber Action & Helplines</h2>
            <p className="text-xs text-slate-300">Crucial protocols to protect yourself immediately</p>
          </div>
        </div>
        <a
          href="https://cybercrime.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 font-semibold"
        >
          <span>cybercrime.gov.in</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Helplines Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {quickHelplines.map((item, idx) => (
          <div
            key={idx}
            className="bg-slate-800/90 border border-slate-700 rounded-xl p-3.5 hover:border-blue-500 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-900 text-blue-200">
                  {item.badge}
                </span>
                <span className="text-lg font-black font-mono text-emerald-400">{item.number}</span>
              </div>
              <h3 className="text-xs font-bold text-white mb-1">{item.title}</h3>
              <p className="text-[11px] text-slate-300 leading-normal">{item.desc}</p>
            </div>
            <a
              href={`tel:${item.number}`}
              className="mt-3 w-full block text-center bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-1.5 rounded-lg transition-colors"
            >
              Call {item.number}
            </a>
          </div>
        ))}
      </div>

      {/* Warning Against Recovery Scammers */}
      <div className="bg-red-950/60 border border-red-700/60 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
        <div className="text-xs text-red-200 space-y-1">
          <p className="font-bold text-white">BEWARE OF SECONDARY RECOVERY SCAMMERS:</p>
          <p>
            Fraudsters often pose as &quot;ethical hackers&quot;, &quot;cyber lawyers&quot;, or &quot;recovery agents&quot; on Instagram, Telegram, and YouTube claiming they can recover your lost money for an advance fee. 
            <strong> NO private entity or hacker can legally recover stolen funds. Only official law enforcement and the Reserve Bank of India (RBI) / banks have this legal authority.</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

