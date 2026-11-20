'use client';

import React from 'react';
import { User, ShieldAlert, CreditCard, Building2, Plus, Trash2, ArrowRight } from 'lucide-react';
import { TRANSLATIONS } from '../../lib/translations';
import { CRIME_CATEGORIES } from '../../lib/crimeCategories';

export default function ComplaintForm({ currentLang, complaintData, setComplaintData, onReviewFIR }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  const handleInputChange = (field, value) => {
    setComplaintData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTransactionChange = (index, field, value) => {
    setComplaintData(prev => {
      const updated = [...prev.transactions];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, transactions: updated };
    });
  };

  const addTransactionRow = () => {
    setComplaintData(prev => ({
      ...prev,
      transactions: [
        ...prev.transactions,
        {
          id: `tx-${Date.now()}`,
          bankName: "",
          senderAccountOrUpi: "",
          receiverAccountOrUpi: "",
          utrNumber: "",
          amount: "",
          date: new Date().toISOString().split('T')[0]
        }
      ]
    }));
  };

  const removeTransactionRow = (index) => {
    if (complaintData.transactions.length <= 1) return;
    setComplaintData(prev => ({
      ...prev,
      transactions: prev.transactions.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 sm:p-8 space-y-8">
      {/* Form Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {t.tabForm}
          </h2>
          <p className="text-xs text-slate-500">
            Edit information directly. Changes sync instantaneously with your FIR Draft and AI Assistant.
          </p>
        </div>
        <button
          onClick={onReviewFIR}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-sm active:scale-95"
        >
          <span>{t.tabPreview}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 1. Complainant Details */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-blue-900 border-b border-blue-100 pb-2">
          <User className="w-4 h-4 text-blue-600" />
          <span>{t.personalDetails}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">{t.fullName} *</label>
            <input
              type="text"
              value={complaintData.complainantName}
              onChange={(e) => handleInputChange('complainantName', e.target.value)}
              placeholder="e.g. Ramesh Chandra Sharma"
              className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">{t.mobileNumber} *</label>
            <input
              type="tel"
              value={complaintData.complainantPhone}
              onChange={(e) => handleInputChange('complainantPhone', e.target.value)}
              placeholder="e.g. 9876543210"
              className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">{t.emailAddress}</label>
            <input
              type="email"
              value={complaintData.complainantEmail}
              onChange={(e) => handleInputChange('complainantEmail', e.target.value)}
              placeholder="e.g. name@example.com"
              className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">{t.residentialAddress}</label>
            <input
              type="text"
              value={complaintData.complainantAddress}
              onChange={(e) => handleInputChange('complainantAddress', e.target.value)}
              placeholder="Flat / House No., Street, Landmark, City, State"
              className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">{t.policeStation}</label>
            <input
              type="text"
              value={complaintData.nearestPoliceStation}
              onChange={(e) => handleInputChange('nearestPoliceStation', e.target.value)}
              placeholder="e.g. Cyber Crime Police Station, Central"
              className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* 2. Incident Classification */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-amber-900 border-b border-amber-100 pb-2">
          <ShieldAlert className="w-4 h-4 text-amber-600" />
          <span>{t.incidentDetails}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">{t.incidentCategory}</label>
            <select
              value={complaintData.category}
              onChange={(e) => handleInputChange('category', e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
            >
              {CRIME_CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {currentLang === 'hi' ? cat.nameHi : cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">{t.incidentDate}</label>
            <input
              type="date"
              value={complaintData.incidentDate}
              onChange={(e) => handleInputChange('incidentDate', e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">{t.platformMedium}</label>
            <input
              type="text"
              value={complaintData.platform}
              onChange={(e) => handleInputChange('platform', e.target.value)}
              placeholder="e.g. WhatsApp, Telegram, Phone call, Fake Website"
              className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* 3. Suspect Information */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-red-900 border-b border-red-100 pb-2">
          <ShieldAlert className="w-4 h-4 text-red-600" />
          <span>{t.suspectDetails}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">{t.suspectPhone}</label>
            <input
              type="text"
              value={complaintData.suspectPhone}
              onChange={(e) => handleInputChange('suspectPhone', e.target.value)}
              placeholder="e.g. +91 98765 43210"
              className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">{t.suspectUpi}</label>
            <input
              type="text"
              value={complaintData.suspectUpiId}
              onChange={(e) => handleInputChange('suspectUpiId', e.target.value)}
              placeholder="e.g. fraudster@okhdfcbank"
              className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">{t.suspectHandle}</label>
            <input
              type="text"
              value={complaintData.suspectSocialHandle}
              onChange={(e) => handleInputChange('suspectSocialHandle', e.target.value)}
              placeholder="e.g. @tele_task_vip or Instagram URL"
              className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* 4. Financial Transactions */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <CreditCard className="w-4 h-4 text-emerald-600" />
            <span>{t.financialDetails}</span>
          </div>
          <button
            type="button"
            onClick={addTransactionRow}
            className="flex items-center gap-1 text-xs text-blue-700 font-semibold hover:text-blue-800 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Transaction</span>
          </button>
        </div>

        <div className="space-y-3">
          {complaintData.transactions.map((tx, idx) => (
            <div key={tx.id || idx} className="grid grid-cols-1 md:grid-cols-4 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 relative">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Transaction ID / UTR Number</label>
                <input
                  type="text"
                  value={tx.utrNumber}
                  onChange={(e) => handleTransactionChange(idx, 'utrNumber', e.target.value)}
                  placeholder="12-digit UPI UTR"
                  className="w-full text-xs bg-white border border-slate-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-200 focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Amount (₹)</label>
                <input
                  type="number"
                  value={tx.amount}
                  onChange={(e) => {
                    handleTransactionChange(idx, 'amount', e.target.value);
                    if (idx === 0) handleInputChange('totalLossAmount', e.target.value);
                  }}
                  placeholder="Amount in INR"
                  className="w-full text-xs bg-white border border-slate-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-200 focus:outline-none font-bold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Date</label>
                <input
                  type="date"
                  value={tx.date}
                  onChange={(e) => handleTransactionChange(idx, 'date', e.target.value)}
                  className="w-full text-xs bg-white border border-slate-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-200 focus:outline-none"
                />
              </div>

              <div className="flex items-end justify-between gap-2">
                <div className="flex-1">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Bank Name</label>
                  <input
                    type="text"
                    value={tx.bankName}
                    onChange={(e) => handleTransactionChange(idx, 'bankName', e.target.value)}
                    placeholder="e.g. HDFC / SBI"
                    className="w-full text-xs bg-white border border-slate-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-200 focus:outline-none"
                  />
                </div>
                {complaintData.transactions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTransactionRow(idx)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Narrative */}
      <section className="space-y-4">
        <div className="text-sm font-bold text-slate-800 border-b border-slate-200 pb-2">
          <span>{t.narrativeDetails}</span>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">{t.narrative}</label>
          <p className="text-[11px] text-slate-500 mb-2">{t.narrativeHelp}</p>
          <textarea
            rows={5}
            value={complaintData.incidentDescription}
            onChange={(e) => handleInputChange('incidentDescription', e.target.value)}
            placeholder="Write the full sequence of events here..."
            className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none leading-relaxed"
          />
        </div>
      </section>

      {/* Bottom Action */}
      <div className="pt-4 border-t border-slate-200 flex justify-end">
        <button
          onClick={onReviewFIR}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-md active:scale-95"
        >
          <span>Save Changes & View Official FIR Draft</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

