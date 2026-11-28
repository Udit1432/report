'use client';

import React, { useState } from 'react';
import { 
  ShieldAlert, ShieldCheck, Lock, AlertTriangle, FileSpreadsheet, 
  Search, CheckCircle2, UserCheck, Send, Download, ExternalLink, 
  ArrowRight, Landmark, Building2, UserX 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function OfficerDashboard({ onSwitchToLogin }) {
  const { user, isOfficer, logout } = useAuth();

  // Mock Cases for Cyber Police Investigation
  const [cases, setCases] = useState([
    {
      id: "CYB-2026-98104",
      complainant: "Rajesh Kumar",
      phone: "+91 98765 43210",
      category: "Financial Cyber Fraud (Telegram/Task)",
      reportedAmount: "₹50,000",
      frozenAmount: "₹42,500",
      stage: 3, // 1: Token, 2: IO Assigned, 3: Bank Notice, 4: Forensics, 5: FIR Lodged
      suspectUPI: "fraudster.task@icici",
      suspectPhone: "+91 98123 45678",
      bankNoticeIssued: true,
      lastUpdated: "Today, 15:45"
    },
    {
      id: "CYB-2026-44102",
      complainant: "Anita Sharma",
      phone: "+91 98111 22334",
      category: "Sextortion & Threatening Blackmail",
      reportedAmount: "₹0 (Extortion Attempt)",
      frozenAmount: "N/A",
      stage: 2,
      suspectUPI: "N/A",
      suspectPhone: "+91 99887 76655",
      bankNoticeIssued: false,
      lastUpdated: "Today, 14:10"
    },
    {
      id: "CYB-2026-11890",
      complainant: "Suresh Patel",
      phone: "+91 97234 56789",
      category: "Electricity Bill APK Remote Access",
      reportedAmount: "₹1,20,000",
      frozenAmount: "₹95,000",
      stage: 4,
      suspectUPI: "billpay.verify@paytm",
      suspectPhone: "+91 91234 98765",
      bankNoticeIssued: true,
      lastUpdated: "Yesterday, 18:20"
    }
  ]);

  // Load complaints from MongoDB on mount
  React.useEffect(() => {
    async function fetchCases() {
      try {
        const res = await fetch('/api/complaints');
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.complaints && data.complaints.length > 0) {
            const formatted = data.complaints.map(c => ({
              id: c.ackNumber,
              complainant: c.complainantName,
              phone: c.complainantPhone,
              category: c.category,
              reportedAmount: c.totalLossAmount ? `₹${c.totalLossAmount}` : '₹0',
              frozenAmount: c.frozenAmount || 'Pending',
              stage: c.stage || 1,
              suspectUPI: c.suspectUpiId || 'N/A',
              suspectPhone: c.suspectPhone || 'Unknown',
              bankNoticeIssued: !!c.bankNoticeIssued,
              lastUpdated: new Date(c.createdAt || Date.now()).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
            }));

            setCases(prev => {
              const existingIds = new Set(formatted.map(f => f.id));
              const nonDuplicates = prev.filter(p => !existingIds.has(p.id));
              return [...formatted, ...nonDuplicates];
            });
          }
        }
      } catch (e) {
        console.warn("DB cases load fallback:", e);
      }
    }
    fetchCases();
  }, []);

  const [filterSearch, setFilterSearch] = useState('');
  const [actionNotice, setActionNotice] = useState(null);

  // If user is NOT an authorized officer, show 403 Forbidden / Access Denied
  if (!isOfficer) {
    return (
      <div className="bg-white rounded-3xl border border-red-200 p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xl space-y-6">
        <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto ring-8 ring-red-50">
          <Lock className="w-8 h-8" />
        </div>

        <div>
          <span className="inline-block px-3 py-1 bg-red-100 text-red-800 text-[11px] font-black uppercase tracking-wider rounded-full mb-2">
            HTTP 403 • Authorization Denied
          </span>
          <h2 className="text-2xl font-black text-slate-900">
            Law Enforcement Restricted Area
          </h2>
          <p className="text-xs text-slate-600 mt-2 max-w-md mx-auto leading-relaxed">
            You are currently authenticated as: <strong className="text-slate-900">{user?.role ? user.role.toUpperCase() : 'GUEST / CITIZEN'}</strong> ({user?.name || 'Unauthenticated'}).
            <br />
            This investigation dashboard is authorized exclusively for sworn Police Cyber Cell officers and Statutory Nodal Authorities.
          </p>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-left text-xs text-slate-700 space-y-2">
          <p className="font-bold text-slate-900">Role Permissions Matrix:</p>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="p-2 bg-emerald-50 rounded border border-emerald-200 text-emerald-800">
              <strong>Citizen Role:</strong> File FIR, Chat with AI, Upload Proof, Track Own Token
            </div>
            <div className="p-2 bg-red-50 rounded border border-red-200 text-red-800">
              <strong>Officer Role:</strong> Freeze Bank Accounts, Issue CrPC 91 Notices, Lodge FIR
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onSwitchToLogin}
            className="bg-red-700 hover:bg-red-600 text-white font-bold text-xs py-2.5 px-5 rounded-xl transition-all shadow-md active:scale-95 flex items-center gap-2"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Login with Police Officer Credentials</span>
          </button>
        </div>
      </div>
    );
  }

  // Handle Section 91 Bank Notice Dispatch
  const handleIssueBankNotice = async (caseId) => {
    try {
      await fetch(`/api/complaints/${encodeURIComponent(caseId)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bankNoticeIssued: true,
          stage: 3,
        }),
      });
    } catch (e) {
      console.warn("DB patch notice fallback:", e);
    }

    setCases(prev => prev.map(c => {
      if (c.id === caseId) {
        return {
          ...c,
          bankNoticeIssued: true,
          stage: Math.max(c.stage, 3),
          frozenAmount: c.frozenAmount === "N/A" ? "N/A" : c.reportedAmount
        };
      }
      return c;
    }));
    setActionNotice(`Section 91/102 CrPC Legal Notice successfully transmitted to Bank Nodal Officers for Case ${caseId}.`);
    setTimeout(() => setActionNotice(null), 4000);
  };

  // Handle Advancing Stage
  const handleAdvanceStage = async (caseId) => {
    const currentCase = cases.find(c => c.id === caseId);
    const nextStage = currentCase ? Math.min(currentCase.stage + 1, 5) : 2;

    try {
      await fetch(`/api/complaints/${encodeURIComponent(caseId)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage: nextStage }),
      });
    } catch (e) {
      console.warn("DB patch stage fallback:", e);
    }

    setCases(prev => prev.map(c => {
      if (c.id === caseId && c.stage < 5) {
        return { ...c, stage: c.stage + 1 };
      }
      return c;
    }));
  };

  const filteredCases = cases.filter(c => 
    c.id.toLowerCase().includes(filterSearch.toLowerCase()) ||
    c.complainant.toLowerCase().includes(filterSearch.toLowerCase()) ||
    c.category.toLowerCase().includes(filterSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Officer Identification Banner */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-red-700 flex items-center justify-center text-white font-bold shadow-lg border border-red-500">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white">{user.name}</h2>
              <span className="bg-red-800/80 text-red-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-red-600">
                {user.badgeNumber || 'CYB-DEL-409'}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {user.rank || 'Inspector'} • {user.jurisdiction || 'Cyber Crime Headquarters'} • Clearance: Level-3
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>Authorized Session Active</span>
          </span>
          <button
            onClick={logout}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-1.5 rounded-xl transition-colors border border-slate-700"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Active Cyber Dockets</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{cases.length} Cases</p>
          <span className="text-[10px] text-blue-600 font-semibold">Under Active Investigation</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Funds Frozen (Golden Hour)</span>
          <p className="text-2xl font-black text-emerald-600 mt-1">₹1,37,500</p>
          <span className="text-[10px] text-emerald-700 font-semibold">Secured in Beneficiary Mules</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Section 91 CrPC Notices</span>
          <p className="text-2xl font-black text-blue-800 mt-1">12 Sent</p>
          <span className="text-[10px] text-slate-500">To ICICI, HDFC, SBI Nodal Desks</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Mule Accounts Flagged</span>
          <p className="text-2xl font-black text-red-600 mt-1">5 Accounts</p>
          <span className="text-[10px] text-red-600 font-semibold">Under High-Risk Block</span>
        </div>
      </div>

      {/* Alert toast if action notice */}
      {actionNotice && (
        <div className="p-4 bg-emerald-600 text-white font-bold text-xs rounded-2xl shadow-lg flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-200 shrink-0" />
            <span>{actionNotice}</span>
          </div>
          <button onClick={() => setActionNotice(null)} className="text-white hover:text-emerald-100 text-xs">Dismiss</button>
        </div>
      )}

      {/* Cases Table Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Jurisdiction Cybercrime Incident Register
            </h3>
            <p className="text-xs text-slate-500">
              Authorized to execute account freezing, issue telecom CDR requests, and formally register FIR
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={filterSearch}
              onChange={(e) => setFilterSearch(e.target.value)}
              placeholder="Filter by ID, Name, Crime..."
              className="w-full text-xs pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-700 uppercase font-bold text-[10px]">
              <tr>
                <th className="p-3">Docket ID</th>
                <th className="p-3">Complainant</th>
                <th className="p-3">Crime Classification</th>
                <th className="p-3">Loss / Frozen</th>
                <th className="p-3">Suspect Coordinates</th>
                <th className="p-3">Investigation Stage</th>
                <th className="p-3 text-right">Law Enforcement Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredCases.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3 font-mono font-bold text-blue-900">
                    {c.id}
                  </td>
                  <td className="p-3">
                    <span className="font-bold text-slate-900 block">{c.complainant}</span>
                    <span className="text-[11px] text-slate-500">{c.phone}</span>
                  </td>
                  <td className="p-3">
                    <span className="font-semibold text-slate-800">{c.category}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">{c.lastUpdated}</span>
                  </td>
                  <td className="p-3">
                    <span className="text-red-700 font-bold block">{c.reportedAmount}</span>
                    <span className="text-[11px] text-emerald-700 font-semibold">
                      Frozen: {c.frozenAmount}
                    </span>
                  </td>
                  <td className="p-3 font-mono text-[11px]">
                    <span className="text-slate-800 block">📞 {c.suspectPhone}</span>
                    <span className="text-slate-600 block">💳 {c.suspectUPI}</span>
                  </td>
                  <td className="p-3">
                    <div className="space-y-1">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                        c.stage === 5 ? 'bg-purple-100 text-purple-800' :
                        c.stage >= 3 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        Stage {c.stage}/5: {
                          c.stage === 1 ? 'Token Issued' :
                          c.stage === 2 ? 'IO Assigned' :
                          c.stage === 3 ? 'Bank Notice Sent' :
                          c.stage === 4 ? 'Forensic Audit' : 'Court FIR Lodged'
                        }
                      </span>
                      {c.bankNoticeIssued && (
                        <span className="block text-[10px] text-blue-700 font-bold">
                          ✓ Sec 91 CrPC Notice Active
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-3 text-right space-x-1 whitespace-nowrap">
                    {!c.bankNoticeIssued && c.category.includes('Financial') ? (
                      <button
                        onClick={() => handleIssueBankNotice(c.id)}
                        className="bg-red-700 hover:bg-red-600 text-white font-bold text-[11px] px-2.5 py-1.5 rounded-lg shadow-sm transition-all"
                      >
                        Issue Sec 91 Freeze
                      </button>
                    ) : (
                      <button
                        onClick={() => handleAdvanceStage(c.id)}
                        disabled={c.stage >= 5}
                        className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-[11px] px-2.5 py-1.5 rounded-lg transition-all"
                      >
                        {c.stage >= 5 ? 'FIR Lodged' : 'Advance Stage →'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
