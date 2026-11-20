'use client';

import React, { useState } from 'react';
import { 
  ShieldCheck, Lock, Mail, Phone, User, KeyRound, AlertTriangle, 
  BadgeCheck, ArrowRight, CheckCircle2, ShieldAlert, Sparkles 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AuthView({ onSuccess, onCancel }) {
  const { login, register } = useAuth();

  const [authMode, setAuthMode] = useState('citizen'); // 'citizen' | 'officer' | 'register'
  const [citizenMethod, setCitizenMethod] = useState('otp'); // 'otp' | 'password'

  // Citizen Form state
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Officer Form state
  const [officerBadge, setOfficerBadge] = useState('');
  const [officerEmail, setOfficerEmail] = useState('');
  const [officerPin, setOfficerPin] = useState('');

  // Register Form state
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regAadhaar, setRegAadhaar] = useState('');
  const [regCity, setRegCity] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSendOtp = () => {
    if (!mobileNumber || mobileNumber.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    setErrorMsg('');
    setOtpSent(true);
    setOtp('482910'); // Simulated OTP auto-fill for testing ease
    setSuccessMsg('Simulated OTP sent to mobile: 482910');
  };

  const handleCitizenLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (citizenMethod === 'otp') {
      if (!otp) {
        setErrorMsg('Please enter the OTP.');
        return;
      }
      login('citizen', {
        name: mobileNumber === '9876543210' ? 'Rajesh Kumar' : 'Citizen Complainant',
        phone: mobileNumber,
        email: email || 'citizen@portal.gov.in',
        aadhaarLast4: '8492'
      });
      if (onSuccess) onSuccess();
    } else {
      if (!email || !password) {
        setErrorMsg('Please enter your email and password.');
        return;
      }
      login('citizen', {
        name: email.split('@')[0],
        email: email,
        phone: '+91 98765 00000',
        aadhaarLast4: '1234'
      });
      if (onSuccess) onSuccess();
    }
  };

  const handleOfficerLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!officerBadge || !officerPin) {
      setErrorMsg('Please provide your Police Badge ID and Security PIN.');
      return;
    }

    login('officer', {
      name: 'Inspector Vikram Sharma',
      badgeNumber: officerBadge.toUpperCase(),
      email: officerEmail || 'v.sharma@cybercell.gov.in',
      rank: 'Cyber Crime Unit Inspector',
      jurisdiction: 'Central Cyber Cell Headquarters'
    });
    if (onSuccess) onSuccess();
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!regName || !regPhone || !regEmail) {
      setErrorMsg('Name, mobile number, and email are required.');
      return;
    }

    register({
      name: regName,
      phone: regPhone,
      email: regEmail,
      aadhaar: regAadhaar,
      city: regCity
    });
    if (onSuccess) onSuccess();
  };

  const handleDemoLogin = (role) => {
    login(role);
    if (onSuccess) onSuccess();
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-w-xl w-full mx-auto my-6">
      {/* Top Header */}
      <div className="bg-slate-900 text-white p-6 sm:p-8 text-center relative border-b border-slate-800">
        <div className="w-14 h-14 rounded-2xl bg-blue-600 border-2 border-blue-400 mx-auto flex items-center justify-center shadow-lg mb-3">
          <ShieldCheck className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
          National Cybercrime Portal
        </h2>
        <p className="text-xs text-slate-300 mt-1 max-w-md mx-auto">
          Secure Authentication & Role-Based Authorization Desk
        </p>

        {/* Role Toggle Tabs */}
        <div className="mt-6 flex p-1 bg-slate-800/90 rounded-xl border border-slate-700/80 max-w-md mx-auto">
          <button
            type="button"
            onClick={() => {
              setAuthMode('citizen');
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              authMode === 'citizen'
                ? 'bg-blue-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Citizen / Victim</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setAuthMode('officer');
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              authMode === 'officer'
                ? 'bg-red-700 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Police / Cyber IO</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setAuthMode('register');
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              authMode === 'register'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BadgeCheck className="w-3.5 h-3.5" />
            <span>New Citizen</span>
          </button>
        </div>
      </div>

      {/* Main Card Body */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* Alerts */}
        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* MODE 1: CITIZEN LOGIN */}
        {authMode === 'citizen' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-xs font-bold text-slate-800">Citizen Verification Method:</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCitizenMethod('otp')}
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-md transition-colors ${
                    citizenMethod === 'otp' ? 'bg-blue-100 text-blue-800' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Mobile OTP
                </button>
                <button
                  type="button"
                  onClick={() => setCitizenMethod('password')}
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-md transition-colors ${
                    citizenMethod === 'password' ? 'bg-blue-100 text-blue-800' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Email & Password
                </button>
              </div>
            </div>

            <form onSubmit={handleCitizenLogin} className="space-y-4">
              {citizenMethod === 'otp' ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Aadhaar-Linked Mobile Number
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Phone className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                        <input
                          type="tel"
                          maxLength={10}
                          value={mobileNumber}
                          onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                          placeholder="e.g. 9876543210"
                          className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
                      >
                        {otpSent ? 'Resend' : 'Send OTP'}
                      </button>
                    </div>
                  </div>

                  {otpSent && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Enter 6-Digit One Time Password (OTP)
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        placeholder="e.g. 482910"
                        className="w-full text-xs text-center tracking-widest font-mono font-bold py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="rajesh.kumar@example.com"
                        className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5"
              >
                <span>Verify & Continue as Citizen</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Demo Citizen Login */}
            <div className="pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => handleDemoLogin('citizen')}
                className="w-full bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold py-2.5 px-4 rounded-xl border border-blue-200 flex items-center justify-center gap-2 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Quick Test: Login as Demo Citizen (Rajesh Kumar)</span>
              </button>
            </div>
          </div>
        )}

        {/* MODE 2: POLICE / INVESTIGATION OFFICER LOGIN */}
        {authMode === 'officer' && (
          <div className="space-y-5">
            {/* Warning Banner */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-[11px] text-red-900 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Law Enforcement Restricted Area:</span>
                <p className="text-red-700 mt-0.5">
                  Access is restricted to authorized Cyber Crime Police Officers, SPs, and designated Nodal Officials. 
                  Unauthorized access attempts are logged with IP & MAC address under Section 43 of IT Act.
                </p>
              </div>
            </div>

            <form onSubmit={handleOfficerLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Police Badge / Station ID
                </label>
                <div className="relative">
                  <BadgeCheck className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    value={officerBadge}
                    onChange={(e) => setOfficerBadge(e.target.value)}
                    placeholder="e.g. CYB-DEL-409"
                    className="w-full text-xs font-mono font-bold pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Departmental Gov Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="email"
                    value={officerEmail}
                    onChange={(e) => setOfficerEmail(e.target.value)}
                    placeholder="v.sharma@cybercell.gov.in"
                    className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Officer Security Clearance PIN
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="password"
                    maxLength={6}
                    value={officerPin}
                    onChange={(e) => setOfficerPin(e.target.value)}
                    placeholder="6-digit PIN"
                    className="w-full text-xs font-mono tracking-widest pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-red-700 hover:bg-red-600 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Authenticate Law Enforcement Clearance</span>
              </button>
            </form>

            {/* Quick Demo Officer Login */}
            <div className="pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => handleDemoLogin('officer')}
                className="w-full bg-red-50 hover:bg-red-100 text-red-900 text-xs font-bold py-2.5 px-4 rounded-xl border border-red-200 flex items-center justify-center gap-2 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-red-700" />
                <span>Quick Test: Login as Cyber Cell Inspector (Vikram Sharma)</span>
              </button>
            </div>
          </div>
        )}

        {/* MODE 3: NEW CITIZEN REGISTRATION */}
        {authMode === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Legal Name *</label>
              <input
                type="text"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="As per Government ID"
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number *</label>
                <input
                  type="tel"
                  maxLength={10}
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="10-digit number"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="user@example.com"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Aadhaar (Optional)</label>
                <input
                  type="text"
                  maxLength={12}
                  value={regAadhaar}
                  onChange={(e) => setRegAadhaar(e.target.value)}
                  placeholder="12-digit Aadhaar"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">City / District</label>
                <input
                  type="text"
                  value={regCity}
                  onChange={(e) => setRegCity(e.target.value)}
                  placeholder="e.g. New Delhi"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Create Citizen Account & Start FIR</span>
            </button>
          </form>
        )}

        {/* Cancel button if inside a modal */}
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="w-full text-xs text-slate-500 hover:text-slate-700 text-center block pt-2"
          >
            Continue as Guest / Fill Complaint Anonymously
          </button>
        )}
      </div>
    </div>
  );
}
