'use client';

import React from 'react';
import { MOCK_CERTIFICATE } from '@/../../apps/api/src/mockData';
import { ShieldCheck, Award, Download, ExternalLink, CheckCircle2, QrCode } from 'lucide-react';

export default function CertificateVerifyPage() {
  const cert = MOCK_CERTIFICATE;

  return (
    <div className="max-w-2xl mx-auto space-y-6 py-2">
      {/* Verification Header */}
      <div className="rounded-[24px] border border-emerald-200 bg-[#ECFDF5] p-5 text-center space-y-2 shadow-xs">
        <div className="flex items-center justify-center space-x-2">
          <ShieldCheck className="h-5 w-5 text-emerald-600" />
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide">
            AUTHENTICATED DIGITAL CREDENTIAL REGISTRY
          </span>
        </div>
        <h1 className="text-lg font-extrabold text-gray-900 font-display">
          MET Official Certificate Verification
        </h1>
        <p className="text-xs text-emerald-800 font-medium">
          Issued by Mumbai Educational Trust Academic Registry • Cryptographic Hash Verified
        </p>
      </div>

      {/* Certificate Container */}
      <div className="rounded-[28px] border border-gray-200 bg-white p-8 space-y-6 shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-5">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#C8102E] text-white font-bold text-sm font-mono shadow-xs">
              MET
            </div>
            <div>
              <h2 className="text-xs font-bold text-gray-900 tracking-wider font-mono uppercase">
                MUMBAI EDUCATIONAL TRUST
              </h2>
              <p className="text-[10px] text-gray-400 font-medium">Center of Academic Excellence</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-gray-400 font-bold uppercase">CERTIFICATE ID</p>
            <p className="text-xs font-extrabold text-amber-600 font-mono">{cert.certificateId}</p>
          </div>
        </div>

        {/* Body */}
        <div className="text-center space-y-3 py-2">
          <p className="text-[11px] uppercase tracking-widest font-mono text-gray-400 font-bold">
            This certifies that
          </p>
          <h3 className="text-2xl font-extrabold text-gray-900 font-display tracking-tight">
            {cert.recipientName}
          </h3>
          <p className="text-xs text-gray-600 max-w-lg mx-auto leading-relaxed font-medium">
            has successfully completed the requirements for the <span className="font-bold text-gray-900">{cert.category}</span> credential in
          </p>
          <h4 className="text-base font-extrabold text-[#C8102E] font-display">
            {cert.eventName}
          </h4>
        </div>

        {/* Signatures & Hash Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-gray-100 font-mono text-xs">
          <div className="space-y-1">
            <p className="text-[10px] text-gray-400 font-bold">DIGITAL SIGNATURE HASH</p>
            <p className="text-[10px] text-gray-700 break-all bg-gray-50 p-2.5 rounded-xl border border-gray-200">
              {cert.signatureHash}
            </p>
          </div>
          <div className="text-left sm:text-right space-y-0.5">
            <p className="text-xs font-bold text-gray-900">{cert.issuerName}</p>
            <p className="text-[11px] text-gray-500">{cert.issuerTitle}</p>
            <p className="text-[10px] text-gray-400">Date of Issue: {cert.issueDate}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-center space-x-3">
        <button
          onClick={() => alert('Downloading Official PDF Certificate...')}
          className="flex items-center space-x-2 rounded-2xl bg-[#C8102E] px-6 py-3 text-xs font-bold text-white hover:bg-red-700 transition-colors shadow-sm"
        >
          <Download className="h-4 w-4" />
          <span>Download PDF Certificate</span>
        </button>
      </div>
    </div>
  );
}
