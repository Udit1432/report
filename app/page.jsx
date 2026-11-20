'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import ChatAssistant from '../components/ChatAssistant/ChatAssistant';
import ComplaintForm from '../components/ComplaintForm/ComplaintForm';
import FIRPreview from '../components/FIRPreview/FIRPreview';
import EvidenceVault from '../components/EvidenceVault/EvidenceVault';
import StatusTracker from '../components/StatusTracker/StatusTracker';
import EmergencyCard from '../components/EmergencyCard/EmergencyCard';
import SubmissionModal from '../components/SubmissionModal/SubmissionModal';
import OfficerDashboard from '../components/OfficerDashboard/OfficerDashboard';
import AuthView from '../components/Auth/AuthView';
import { INITIAL_COMPLAINT_DATA, CRIME_CATEGORIES } from '../lib/crimeCategories';
import { TRANSLATIONS } from '../lib/translations';
import { useAuth } from '../context/AuthContext';
import { 
  Bot, FileText, CheckCircle2, ShieldAlert, FolderLock, 
  Clock, LifeBuoy, AlertTriangle, ArrowRight, Printer, X 
} from 'lucide-react';

export default function HomePage() {
  const [currentLang, setCurrentLang] = useState('en');
  const [activeTab, setActiveTab] = useState('assistant'); // 'assistant' | 'form' | 'preview' | 'evidence' | 'status' | 'safety' | 'officer'
  const [complaintData, setComplaintData] = useState(INITIAL_COMPLAINT_DATA);
  const [submittedAck, setSubmittedAck] = useState(null);
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const { user, isOfficer } = useAuth();
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const currentCategoryObj = CRIME_CATEGORIES.find(c => c.id === complaintData.category) || CRIME_CATEGORIES[0];

  // Auto-sync authenticated user details into complaint if not already entered
  useEffect(() => {
    if (user && user.role === 'citizen') {
      setComplaintData(prev => ({
        ...prev,
        complainantName: prev.complainantName || user.name,
        complainantPhone: prev.complainantPhone || user.phone || '',
        complainantEmail: prev.complainantEmail || user.email || '',
        complainantCity: prev.complainantCity || user.city || 'New Delhi'
      }));
    }
  }, [user]);

  const handleSelectCategory = (categoryId) => {
    setComplaintData(prev => ({
      ...prev,
      category: categoryId
    }));
  };

  const handleStartAssistance = () => {
    setActiveTab('assistant');
  };

  const handleReviewFIR = () => {
    setActiveTab('preview');
  };

  const handleSubmitSuccess = (ackNumber) => {
    setSubmittedAck(ackNumber);
    setShowSubmissionModal(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      {/* 1. Navbar Component */}
      <Navbar
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenLogin={() => setShowAuthModal(true)}
      />

      {/* 2. Hero Component */}
      {activeTab === 'assistant' && (
        <Hero
          currentLang={currentLang}
          onSelectCategory={handleSelectCategory}
          onStartAssistance={handleStartAssistance}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Secondary Subheader on Mobile / Small screens */}
        <div className="lg:hidden mb-6 flex overflow-x-auto gap-2 pb-2 no-print">
          <button
            onClick={() => setActiveTab('assistant')}
            className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'assistant'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {t.tabAssistant}
          </button>
          <button
            onClick={() => setActiveTab('form')}
            className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'form'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {t.tabForm}
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'preview'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {t.tabPreview}
          </button>
          <button
            onClick={() => setActiveTab('evidence')}
            className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'evidence'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {t.tabEvidence}
          </button>
          <button
            onClick={() => setActiveTab('status')}
            className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'status'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {t.tabStatus}
          </button>
          <button
            onClick={() => setActiveTab('officer')}
            className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'officer'
                ? 'bg-red-700 text-white shadow-sm'
                : 'bg-white text-red-700 border border-red-200'
            }`}
          >
            Police IO Console
          </button>
          <button
            onClick={() => setActiveTab('safety')}
            className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'safety'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            {t.tabSafety}
          </button>
        </div>

        {/* TAB 1: Conversational Assistant + Live FIR Peek */}
        {activeTab === 'assistant' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Cols: Chat Assistant */}
            <div className="lg:col-span-7">
              <ChatAssistant
                currentLang={currentLang}
                complaintData={complaintData}
                setComplaintData={setComplaintData}
                onReviewFIR={handleReviewFIR}
              />
            </div>

            {/* Right 5 Cols: Live Structured FIR Summary Card */}
            <div className="lg:col-span-5 space-y-6">
              {/* Live Status Card */}
              <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <h3 className="font-bold text-sm text-slate-900">Live FIR Structuring Sync</h3>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 font-semibold">
                    Real-time Auto Draft
                  </span>
                </div>

                <div className="mt-4 space-y-3.5 text-xs">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">
                      Selected Crime Category
                    </span>
                    <span className="font-bold text-slate-900 text-sm">
                      {currentLang === 'hi' ? currentCategoryObj.nameHi : currentCategoryObj.name}
                    </span>
                    <p className="text-[11px] text-slate-500 mt-1">
                      {currentCategoryObj.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2.5 bg-slate-50 rounded-lg">
                      <span className="text-slate-400 block text-[10px] font-semibold">Complainant</span>
                      <span className="font-bold text-slate-800 truncate block">
                        {complaintData.complainantName || "Awaiting entry..."}
                      </span>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg">
                      <span className="text-slate-400 block text-[10px] font-semibold">Financial Loss</span>
                      <span className="font-bold text-red-600 block">
                        {complaintData.totalLossAmount ? `₹${complaintData.totalLossAmount}` : "None / Unstated"}
                      </span>
                    </div>
                  </div>

                  <div className="p-2.5 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 block text-[10px] font-semibold">Suspect Mobile / UPI</span>
                    <span className="font-bold text-slate-800 block">
                      {complaintData.suspectPhone || complaintData.suspectUpiId || "Awaiting entry from chat..."}
                    </span>
                  </div>

                  <div className="p-3 bg-blue-50/80 border border-blue-200 rounded-xl">
                    <span className="text-blue-900 font-bold block mb-1">Applicable Statutory Sections:</span>
                    <ul className="list-disc pl-4 text-[11px] text-blue-800 space-y-0.5">
                      {currentCategoryObj.legalSections.map((sec, idx) => (
                        <li key={idx}>{sec}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={handleReviewFIR}
                    className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-sm transition-all"
                  >
                    <FileText className="w-4 h-4 text-blue-400" />
                    <span>View Full Official FIR Document Draft</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Quick Emergency Advice Callout */}
              <div className="bg-gradient-to-r from-red-600 to-rose-700 text-white p-5 rounded-2xl shadow-md">
                <div className="flex items-center gap-2 font-bold text-sm mb-1">
                  <AlertTriangle className="w-4 h-4 text-amber-300" />
                  <span>Golden Hour Direct Action</span>
                </div>
                <p className="text-xs text-red-100 leading-relaxed mb-3">
                  If funds were debited within the last 2 hours, call 1930 immediately with your transaction UTR to trigger the National Financial Cyber Fraud Freeze.
                </p>
                <a
                  href="tel:1930"
                  className="inline-flex items-center gap-1.5 bg-white text-red-700 font-black text-xs px-3.5 py-1.5 rounded-lg hover:bg-red-50 transition-colors shadow-sm"
                >
                  <span>Dial 1930 Now</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Structured Form */}
        {activeTab === 'form' && (
          <ComplaintForm
            currentLang={currentLang}
            complaintData={complaintData}
            setComplaintData={setComplaintData}
            onReviewFIR={handleReviewFIR}
          />
        )}

        {/* TAB 3: Full Official FIR Preview */}
        {activeTab === 'preview' && (
          <FIRPreview
            currentLang={currentLang}
            complaintData={complaintData}
            onEditClick={() => setActiveTab('form')}
            onSubmitSuccess={handleSubmitSuccess}
          />
        )}

        {/* TAB 4: Evidence Locker */}
        {activeTab === 'evidence' && (
          <EvidenceVault
            currentLang={currentLang}
            complaintData={complaintData}
            setComplaintData={setComplaintData}
          />
        )}

        {/* TAB 5: Status Tracker */}
        {activeTab === 'status' && (
          <StatusTracker
            currentLang={currentLang}
            activeComplaintId={submittedAck}
          />
        )}

        {/* TAB 6: Police IO Console (Role-Based Authorization Protected) */}
        {activeTab === 'officer' && (
          <OfficerDashboard
            onSwitchToLogin={() => setShowAuthModal(true)}
          />
        )}

        {/* TAB 7: Emergency & Safety Guidelines */}
        {activeTab === 'safety' && (
          <EmergencyCard currentLang={currentLang} />
        )}
      </main>

      {/* Authentication Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
          <div className="relative max-w-xl w-full">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 z-10 p-2 text-slate-300 hover:text-white rounded-full bg-slate-800/80 hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <AuthView
              onSuccess={() => setShowAuthModal(false)}
              onCancel={() => setShowAuthModal(false)}
            />
          </div>
        </div>
      )}

      {/* Submission Success Modal */}
      <SubmissionModal
        isOpen={showSubmissionModal}
        onClose={() => setShowSubmissionModal(false)}
        ackNumber={submittedAck}
        currentLang={currentLang}
        onTrackClick={() => setActiveTab('status')}
        onPrintClick={() => window.print()}
      />

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-xs py-8 px-4 sm:px-6 lg:px-8 mt-12 no-print">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-slate-200">
              National Cybercrime Complaint & FIR Assistance System
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Role-Based Citizen & Law Enforcement Legal Access Portal • IT Act 2000 & BNS
            </p>
          </div>
          <div className="flex items-center gap-6 text-[11px]">
            <a href="tel:1930" className="hover:text-blue-400 transition-colors">Helpline: 1930</a>
            <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">cybercrime.gov.in</a>
            <button onClick={() => setActiveTab('safety')} className="hover:text-blue-400 transition-colors">Safety Protocols</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
