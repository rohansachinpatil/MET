'use client';

import React, { useState } from 'react';
import { useRole } from '@/context/RoleContext';
import { UserRole } from '@met/types';
import { MOCK_STUDENT, MOCK_SUBJECT_ATTENDANCE } from '@/../../apps/api/src/mockData';
import { CalendarCheck, AlertTriangle, QrCode, FileText, CheckCircle2, ChevronRight } from 'lucide-react';

export default function AttendancePage() {
  const { currentRole, setIsQrModalOpen, setQrModalMode } = useRole();
  const [selectedSubject, setSelectedSubject] = useState(MOCK_SUBJECT_ATTENDANCE[0]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-[28px] bg-gradient-to-br from-purple-50 via-indigo-50 to-purple-100 p-6 border border-purple-100/60 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <span className="rounded-full bg-purple-200/80 px-2.5 py-0.5 text-[10px] font-bold text-purple-900">
              ACADEMIC GOVERNANCE
            </span>
            <h1 className="text-xl font-extrabold text-gray-900 font-display">
              Attendance Operating System
            </h1>
            <p className="text-xs text-gray-600 font-medium">
              Geospatial QR Token Verification & Real-time Subject Analytics
            </p>
          </div>

          <button
            onClick={() => {
              if (currentRole === UserRole.FACULTY || currentRole === UserRole.DEPT_ADMIN) {
                setQrModalMode('GENERATOR');
              } else {
                setQrModalMode('SCANNER');
              }
              setIsQrModalOpen(true);
            }}
            className="flex items-center space-x-2 rounded-2xl bg-gray-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-black transition-colors shadow-sm shrink-0"
          >
            <QrCode className="h-4 w-4 text-[#C8102E]" />
            <span>{currentRole === UserRole.FACULTY ? 'Generate Session QR' : 'Scan Attendance QR'}</span>
          </button>
        </div>
      </div>

      {/* Summary Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-[24px] bg-[#ECFDF5] p-5 border border-emerald-100 space-y-1 shadow-sm">
          <p className="text-[10px] text-emerald-800 font-bold uppercase">OVERALL ATTENDANCE</p>
          <p className="text-3xl font-extrabold text-emerald-700 font-display">88.5%</p>
          <p className="text-xs text-emerald-800 font-medium">Above mandatory 75% SPPU threshold</p>
        </div>

        <div className="rounded-[24px] bg-[#F0F9FF] p-5 border border-sky-100 space-y-1 shadow-sm">
          <p className="text-[10px] text-sky-800 font-bold uppercase">TOTAL LECTURES HELD</p>
          <p className="text-3xl font-extrabold text-sky-900 font-display">181</p>
          <p className="text-xs text-sky-800 font-medium">160 Attended • 21 Absent</p>
        </div>

        <div className="rounded-[24px] bg-[#FFF7ED] p-5 border border-orange-100 space-y-1 shadow-sm">
          <p className="text-[10px] text-amber-800 font-bold uppercase">WARNING SUBJECTS (&lt;75%)</p>
          <p className="text-3xl font-extrabold text-amber-700 font-display">1 Subject</p>
          <p className="text-xs text-amber-800 font-medium">Software Engineering (71.8%) requires 3 lectures</p>
        </div>
      </div>

      {/* Main Breakdown Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject List */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-base font-bold text-gray-900 font-display">Subject Breakdown</h2>
          <div className="space-y-3">
            {MOCK_SUBJECT_ATTENDANCE.map((sub) => (
              <button
                key={sub.subjectId}
                onClick={() => setSelectedSubject(sub)}
                className={`w-full text-left rounded-[24px] border p-5 transition-all ${
                  selectedSubject.subjectId === sub.subjectId
                    ? 'border-[#C8102E] bg-red-50/40 ring-2 ring-[#C8102E]/20 shadow-md'
                    : 'border-gray-100 bg-white hover:bg-gray-50 shadow-sm'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-gray-500 font-mono">{sub.subjectCode}</span>
                      <h3 className="text-sm font-bold text-gray-900 font-display">{sub.subjectName}</h3>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Faculty: {sub.facultyName}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-lg font-extrabold font-display ${sub.isWarning ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {sub.percentage}%
                    </span>
                    <p className="text-xs text-gray-400 font-medium">{sub.attendedLectures} / {sub.totalLectures} lectures</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Subject History Logs */}
        <div className="rounded-[24px] bg-white p-5 border border-gray-100 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-gray-900 font-display">
            Logs: {selectedSubject.subjectCode}
          </h2>
          <div className="space-y-2 text-xs">
            {[
              { date: '26 Aug 2026', time: '09:15 AM', status: 'PRESENT', method: 'QR Scan (Lab 402)' },
              { date: '22 Aug 2026', time: '09:15 AM', status: 'PRESENT', method: 'QR Scan (Lab 402)' },
              { date: '19 Aug 2026', time: '09:15 AM', status: 'PRESENT', method: 'QR Scan (Lab 402)' },
              { date: '15 Aug 2026', time: '09:15 AM', status: 'EXCUSED', method: 'Faculty Exemption' },
              { date: '12 Aug 2026', time: '09:15 AM', status: 'ABSENT', method: 'No Check-in' },
            ].map((log, idx) => (
              <div key={idx} className="flex items-center justify-between rounded-xl bg-gray-50 p-3 border border-gray-100">
                <div>
                  <p className="text-gray-900 font-bold">{log.date}</p>
                  <p className="text-[10px] text-gray-400">{log.method}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                  log.status === 'PRESENT' ? 'bg-emerald-100 text-emerald-800' : log.status === 'EXCUSED' ? 'bg-gray-200 text-gray-700' : 'bg-red-100 text-red-800'
                }`}>
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
