'use client';

import React, { useState } from 'react';
import { useRole } from '@/context/RoleContext';
import { QrCode, CheckCircle2, X } from 'lucide-react';

export function QRScannerModal() {
  const { isQrModalOpen, setIsQrModalOpen, qrModalMode } = useRole();
  const [scannedStatus, setScannedStatus] = useState<'IDLE' | 'SCANNING' | 'SUCCESS'>('IDLE');

  if (!isQrModalOpen) return null;

  const handleSimulateScan = () => {
    setScannedStatus('SCANNING');
    setTimeout(() => {
      setScannedStatus('SUCCESS');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-[28px] border border-gray-100 bg-white p-6 shadow-2xl space-y-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center space-x-2">
            <QrCode className="h-5 w-5 text-[#C8102E]" />
            <h2 className="text-base font-bold text-gray-900 font-display">
              {qrModalMode === 'GENERATOR' ? 'Faculty QR Generator' : 'Attendance QR Pass'}
            </h2>
          </div>
          <button
            onClick={() => {
              setIsQrModalOpen(false);
              setScannedStatus('IDLE');
            }}
            className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-900 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {qrModalMode === 'GENERATOR' ? (
          /* Faculty QR Generator View */
          <div className="text-center space-y-4">
            <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-2xl border-2 border-dashed border-[#C8102E] bg-gray-50 p-3">
              <div className="grid grid-cols-6 gap-1.5 h-full w-full p-2 bg-white rounded-xl shadow-inner">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div
                    key={i}
                    className={`rounded-xs ${
                      (i * 7) % 3 === 0 || (i + 2) % 5 === 0 ? 'bg-gray-900' : 'bg-gray-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <p className="text-gray-900 font-bold">LECTURE: CS501 — Database Management</p>
              <p className="text-gray-500 font-medium">Valid: 26 Aug 2026 • 09:15 AM to 09:25 AM</p>
              <p className="text-[#C8102E] font-bold">Dynamic Refresh in 14s</p>
            </div>
          </div>
        ) : (
          /* Student QR Scanner View */
          <div className="text-center space-y-4">
            {scannedStatus === 'SUCCESS' ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 space-y-3">
                <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
                <h3 className="text-base font-bold text-gray-900">Attendance Verified!</h3>
                <p className="text-xs text-gray-600 font-medium">
                  Session Token #MET-ATT-8841 • CS501 Lab 402
                </p>
                <p className="text-[11px] text-emerald-700 font-bold">Geospatial Radius Check Passed (4.2m)</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 p-4 text-center">
                  {scannedStatus === 'SCANNING' ? (
                    <div className="space-y-2">
                      <div className="h-8 w-8 border-2 border-[#C8102E] border-t-transparent rounded-full animate-spin mx-auto" />
                      <p className="text-xs text-gray-600 font-medium">Verifying JWT Signature & Radius...</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <QrCode className="h-12 w-12 text-gray-400 mx-auto" />
                      <p className="text-xs text-gray-500 font-medium">Position camera towards classroom screen QR</p>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleSimulateScan}
                  disabled={scannedStatus === 'SCANNING'}
                  className="w-full rounded-2xl bg-[#C8102E] py-3 text-xs font-bold text-white hover:bg-red-700 transition-colors shadow-sm"
                >
                  {scannedStatus === 'SCANNING' ? 'Verifying...' : 'Simulate Camera Scan Check-in'}
                </button>
              </div>
            )}
          </div>
        )}

        <div className="pt-3 border-t border-gray-100 text-center text-[11px] text-gray-400 font-medium">
          Encrypted AES-256 Signature • NestJS API Guard
        </div>
      </div>
    </div>
  );
}
