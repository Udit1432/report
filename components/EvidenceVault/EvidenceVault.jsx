'use client';

import React, { useState } from 'react';
import { 
  FolderLock, UploadCloud, FileCheck, Trash2, AlertCircle, 
  ShieldCheck, Eye, Plus, Info 
} from 'lucide-react';
import { TRANSLATIONS } from '../../lib/translations';

export default function EvidenceVault({ currentLang, complaintData, setComplaintData }) {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const [selectedType, setSelectedType] = useState('Chat Screenshot');
  const [newFileName, setNewFileName] = useState('');

  const evidenceTypes = [
    'Chat Screenshot (WhatsApp/Telegram)',
    'Bank Account Statement (PDF)',
    'UPI Debit Confirmation Slip',
    'Phishing SMS / Email Header',
    'Audio Call Recording / Voicemail',
    'Malicious APK / Download URL'
  ];

  const handleAddSampleEvidence = () => {
    if (!newFileName.trim()) return;
    const newFile = {
      name: newFileName.trim(),
      size: `${(Math.random() * 2 + 0.5).toFixed(1)} MB`,
      type: newFileName.endsWith('.pdf') ? 'application/pdf' : 'image/png',
      category: selectedType,
      status: 'Verified'
    };
    setComplaintData(prev => ({
      ...prev,
      evidenceFiles: [...prev.evidenceFiles, newFile]
    }));
    setNewFileName('');
  };

  const removeEvidence = (index) => {
    setComplaintData(prev => ({
      ...prev,
      evidenceFiles: prev.evidenceFiles.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
            <FolderLock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Digital Evidence Vault</h2>
            <p className="text-xs text-slate-500">
              Attach and catalog electronic evidence under Section 65B of Indian Evidence Act
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200 px-3 py-1 rounded-full">
          {complaintData.evidenceFiles.length} Artifacts Attached
        </span>
      </div>

      {/* Preservation Guidelines Card */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold">Guidelines for Admissible Cyber Evidence:</p>
          <ul className="list-disc pl-4 space-y-0.5 text-amber-800">
            <li><strong>Do NOT crop screenshots:</strong> The top status bar showing accurate network time, signal, and caller handle must be visible.</li>
            <li><strong>Bank Statements:</strong> Submit official e-statements with Bank Seal or Digital Signature rather than cropped transaction popups.</li>
            <li><strong>Export Complete Chat:</strong> In WhatsApp, use &quot;Export Chat without media&quot; to preserve complete text log with timestamps.</li>
          </ul>
        </div>
      </div>

      {/* Upload & Add Component */}
      <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 transition-colors">
        <UploadCloud className="w-10 h-10 text-slate-400 mx-auto mb-2" />
        <p className="text-sm font-semibold text-slate-700">Attach New Digital Evidence File</p>
        <p className="text-xs text-slate-500 mb-4">Upload screenshots, PDFs, audio recordings, or transaction logs</p>

        <div className="max-w-md mx-auto grid grid-cols-1 sm:grid-cols-3 gap-2">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="sm:col-span-1 text-xs bg-white border border-slate-300 rounded-lg p-2 focus:outline-none"
          >
            {evidenceTypes.map((type, idx) => (
              <option key={idx} value={type}>{type}</option>
            ))}
          </select>

          <input
            type="text"
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            placeholder="File name (e.g., Telegram_Chat_Proof.png)"
            className="sm:col-span-1 text-xs bg-white border border-slate-300 rounded-lg p-2 focus:outline-none"
          />

          <button
            type="button"
            onClick={handleAddSampleEvidence}
            disabled={!newFileName.trim()}
            className="sm:col-span-1 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white text-xs font-semibold rounded-lg p-2 flex items-center justify-center gap-1 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add File</span>
          </button>
        </div>
      </div>

      {/* Current Files List */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Attached Evidence Files ({complaintData.evidenceFiles.length}):
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {complaintData.evidenceFiles.map((file, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-600">
                  <FileCheck className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 truncate max-w-[200px] sm:max-w-[260px]">
                    {file.name}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {file.category} • {file.size}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                  <ShieldCheck className="w-3 h-3" />
                  <span>{file.status}</span>
                </span>
                <button
                  type="button"
                  onClick={() => removeEvidence(idx)}
                  className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Remove file"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

