'use client';

import React, { useState } from 'react';
import { Search, CheckCircle2, Clock, AlertTriangle, Shield, Landmark, PhoneForwarded } from 'lucide-react';
import { TRANSLATIONS } from '../../lib/translations';

export default function StatusTracker({ currentLang, activeComplaintId }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const [searchId, setSearchId] = useState(activeComplaintId || 'CYB-2026-98104');
  const [complaintStatus, setComplaintStatus] = useState({
    id: activeComplaintId || 'CYB-2026-98104',
    category: 'Financial Cyber Fraud (UPI / Part-time Task)',
    filingDate: '13 November 2026',
    complainant: 'Rajesh Kumar',
    investigationOfficer: 'Inspector V. Sharma (Cyber Cell, Crime Branch)',
    currentStage: 3, // 1 to 5
    frozenAmount: '₹42,500 / ₹50,000 (Account on Hold)',
    bankNoticeSent: 'HDFC Bank & ICICI Bank Nodal Desks',
    timeline: [
      {
        step: 1,
        title: t.statusReceived,
        date: '13 Nov 2026, 14:32',
        desc: 'Official complaint receipt generated & acknowledgment token dispatched via SMS.',
        done: true
      },
      {
        step: 2,
        title: t.statusAssigned,
        date: '13 Nov 2026, 15:10',
        desc: 'Assigned to Cyber Crime Cell for electronic footprint tracking & IPDR analysis.',
        done: true
      },
      {
        step: 3,
        title: t.statusBankNotice,
        date: '13 Nov 2026, 15:45',
        desc: 'Section 91/102 CrPC notice issued to beneficiary banks; ₹42,500 successfully frozen in mule account.',
        done: true
      },
      {
        step: 4,
        title: t.statusInvestigation,
        date: 'Pending',
        desc: 'Forensic extraction of call records, IP logs, and merchant payment gateway KYC.',
        done: false
      },
      {
        step: 5,
        title: t.statusFirRegistered,
        date: 'Estimated within 24-48 hrs',
        desc: 'Formal court FIR docket generation and formal magistrate notification.',
        done: false
      }
    ]
  });

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    try {
      const res = await fetch(`/api/complaints/${encodeURIComponent(searchId.trim())}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.complaint) {
          const c = data.complaint;
          setComplaintStatus({
            id: c.ackNumber,
            category: c.category,
            filingDate: new Date(c.createdAt || Date.now()).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
            complainant: c.complainantName,
            investigationOfficer: c.investigationOfficer || 'Inspector V. Sharma (Cyber Cell)',
            currentStage: c.stage || 1,
            frozenAmount: c.frozenAmount || 'Pending Notice',
            bankNoticeSent: c.bankNoticeIssued ? 'Section 91 Notice Issued to Nodal Bank' : 'Awaiting Review',
            timeline: c.timeline && c.timeline.length > 0 ? c.timeline : complaintStatus.timeline,
          });
          return;
        }
      }
    } catch (err) {
      console.warn("API tracker lookup fallback:", err);
    }

    setComplaintStatus(prev => ({
      ...prev,
      id: searchId.toUpperCase(),
      currentStage: 3
    }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 sm:p-8 space-y-8">
      {/* Search Bar */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-1">{t.trackHeading}</h2>
        <p className="text-xs text-slate-500 mb-4">{t.enterAckNumber}</p>

        <form onSubmit={handleSearch} className="flex gap-2 max-w-xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="e.g. CYB-2026-98104"
              className="w-full text-xs font-mono pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none uppercase font-bold"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-sm"
          >
            {t.trackBtn}
          </button>
        </form>
      </div>

      {/* Overview Card */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-5 bg-slate-900 text-white rounded-2xl">
        <div>
          <span className="text-[11px] text-slate-400 block">Complaint Acknowledgment:</span>
          <span className="text-sm font-black font-mono text-blue-400">{complaintStatus.id}</span>
        </div>
        <div>
          <span className="text-[11px] text-slate-400 block">Investigating Officer:</span>
          <span className="text-xs font-bold text-slate-200">{complaintStatus.investigationOfficer}</span>
        </div>
        <div>
          <span className="text-[11px] text-slate-400 block">Bank Freezing Status:</span>
          <span className="text-xs font-bold text-emerald-400">{complaintStatus.frozenAmount}</span>
        </div>
        <div>
          <span className="text-[11px] text-slate-400 block">Notices Dispatched:</span>
          <span className="text-xs font-bold text-slate-200">{complaintStatus.bankNoticeSent}</span>
        </div>
      </div>

      {/* Progress Timeline */}
      <div className="space-y-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Official Investigation Timeline:
        </h3>

        <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {complaintStatus.timeline.map((item, idx) => (
            <div key={idx} className="relative flex items-start gap-4">
              <div
                className={`absolute -left-6 sm:-left-8 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  item.done
                    ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                    : 'bg-slate-300 text-slate-700'
                }`}
              >
                {item.done ? <CheckCircle2 className="w-4 h-4" /> : item.step}
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h4 className="text-xs font-bold text-slate-900">{item.title}</h4>
                  <span className="text-[10px] font-mono text-slate-500 font-medium bg-white px-2 py-0.5 rounded border border-slate-200">
                    {item.date}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

