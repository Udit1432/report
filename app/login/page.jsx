'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import AuthView from '../../components/Auth/AuthView';
import { Shield, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();

  const handleAuthSuccess = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-between p-4 sm:p-6">
      <div className="max-w-xl w-full mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Cybercrime Portal</span>
        </Link>

        <AuthView onSuccess={handleAuthSuccess} />
      </div>

      <footer className="text-center text-[11px] text-slate-500 py-4">
        Official Cyber Crime Reporting & FIR Structuring Portal • Under IT Act 2000 & BNS
      </footer>
    </div>
  );
}
