'use client';

import React from 'react';
import { 
  Shield, PhoneCall, Globe, AlertTriangle, FileCheck2, Clock, 
  LogIn, LogOut, User, ShieldAlert, BadgeCheck 
} from 'lucide-react';
import { TRANSLATIONS } from '../../lib/translations';
import { useAuth } from '../../context/AuthContext';

export default function Navbar({ 
  currentLang, 
  onLanguageChange, 
  activeTab, 
  setActiveTab,
  onOpenLogin 
}) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const { user, isAuthenticated, isOfficer, logout } = useAuth();

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिंदी (Hindi)' },
    { code: 'es', label: 'Español (Spanish)' },
    { code: 'bn', label: 'বাংলা (Bengali)' },
    { code: 'mr', label: 'मराठी (Marathi)' },
    { code: 'ta', label: 'தமிழ் (Tamil)' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 text-white shadow-lg no-print">
      {/* Top Emergency Banner */}
      <div className="bg-red-700 text-white text-xs font-semibold py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <AlertTriangle className="w-4 h-4 text-amber-200" />
            <span>{t.emergencyAlert}</span>
          </div>
          <a
            href="tel:1930"
            className="flex items-center gap-1.5 bg-white text-red-700 px-3 py-0.5 rounded-full font-bold hover:bg-red-50 transition-colors shadow-sm"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Dial 1930</span>
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & National Branding */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('assistant')}>
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center shadow-md border border-blue-400">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-white">
                  CyberCop<span className="text-blue-400">FIR</span>
                </span>
                <span className="hidden sm:inline-block bg-blue-900/80 text-blue-300 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-blue-700">
                  Govt. Format Compliant
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Multilingual Cybercrime Complaint & FIR Assistance Desk
              </p>
            </div>
          </div>

          {/* Navigation Pill Tabs */}
          <nav className="hidden lg:flex items-center space-x-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60">
            <button
              onClick={() => setActiveTab('assistant')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'assistant'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              {t.tabAssistant}
            </button>
            <button
              onClick={() => setActiveTab('form')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'form'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              {t.tabForm}
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                activeTab === 'preview'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              {t.tabPreview}
            </button>
            <button
              onClick={() => setActiveTab('evidence')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'evidence'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              {t.tabEvidence}
            </button>
            <button
              onClick={() => setActiveTab('status')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1 ${
                activeTab === 'status'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {t.tabStatus}
            </button>
            {/* Officer Console Tab (Authorization Test) */}
            <button
              onClick={() => setActiveTab('officer')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'officer'
                  ? 'bg-red-700 text-white shadow'
                  : 'text-red-300 hover:text-white hover:bg-red-950/60'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
              <span>Police IO Console</span>
            </button>
          </nav>

          {/* Right Action: Language Switcher & Authentication */}
          <div className="flex items-center gap-2.5">
            {/* Language Switcher */}
            <div className="relative flex items-center gap-1.5 bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200">
              <Globe className="w-4 h-4 text-blue-400 shrink-0" />
              <select
                value={currentLang}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="bg-transparent text-white text-xs font-medium focus:outline-none cursor-pointer pr-1"
                aria-label="Select Language"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-slate-900 text-white">
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Authentication Status / Profile */}
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <div className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs border ${
                  isOfficer 
                    ? 'bg-red-950/80 border-red-700 text-red-200' 
                    : 'bg-blue-950/80 border-blue-700 text-blue-200'
                }`}>
                  {isOfficer ? <ShieldAlert className="w-3.5 h-3.5 text-red-400" /> : <User className="w-3.5 h-3.5 text-blue-400" />}
                  <span className="font-bold max-w-[120px] truncate">{user.name}</span>
                  <span className="text-[10px] uppercase font-mono px-1 rounded bg-black/40">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={logout}
                  title="Sign Out"
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-all shadow-sm active:scale-95"
              >
                <LogIn className="w-4 h-4" />
                <span>Login / Register</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
