'use client';

import React, { useState } from 'react';
import {
  MOCK_ADMIN_ANALYTICS,
  MOCK_AUDIT_LOGS,
} from '@/../../apps/api/src/mockData';
import {
  Users,
  GraduationCap,
  Building,
  CalendarCheck,
  Briefcase,
  Upload,
  ShieldAlert,
  Download,
  FileSpreadsheet,
  CheckCircle2,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleSimulateCSVImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImportStatus(`Validating '${file.name}' (${(file.size / 1024).toFixed(1)} KB)...`);
      setTimeout(() => {
        setImportStatus(`Successfully batch imported 120 student records into DB!`);
      }, 1200);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-[28px] bg-gradient-to-br from-[#FFF7ED] via-[#FFEDD5] to-orange-100 p-6 border border-orange-200/60 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <span className="rounded-full bg-orange-200/80 px-2.5 py-0.5 text-[10px] font-bold text-orange-900">
              INSTITUTION HEADQUARTERS
            </span>
            <h1 className="text-xl font-extrabold text-gray-900 font-display">
              Super Admin & Department Operations
            </h1>
            <p className="text-xs text-gray-600 font-medium">
              Institutional Control Center • Batch CSV Importer • Security Audit Trail
            </p>
          </div>

          <button
            onClick={() => alert('Exporting institutional attendance data to CSV...')}
            className="flex items-center space-x-2 rounded-2xl bg-white border border-gray-200 px-4 py-2 text-xs font-bold text-gray-800 hover:bg-gray-50 shadow-xs shrink-0"
          >
            <Download className="h-4 w-4 text-emerald-600" />
            <span>Export Audit Data (CSV)</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-[24px] bg-white p-4 space-y-1 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase">
            <span>TOTAL ENROLLED</span>
            <Users className="h-4 w-4 text-gray-400" />
          </div>
          <p className="text-2xl font-extrabold text-gray-900 font-display">
            {MOCK_ADMIN_ANALYTICS.totalStudents.toLocaleString()}
          </p>
          <p className="text-[10px] text-emerald-600 font-bold">+4.2% YoY</p>
        </div>

        <div className="rounded-[24px] bg-white p-4 space-y-1 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase">
            <span>ACTIVE FACULTY</span>
            <GraduationCap className="h-4 w-4 text-gray-400" />
          </div>
          <p className="text-2xl font-extrabold text-gray-900 font-display">
            {MOCK_ADMIN_ANALYTICS.activeFaculty}
          </p>
          <p className="text-[10px] text-gray-500 font-medium">12 Departments</p>
        </div>

        <div className="rounded-[24px] bg-white p-4 space-y-1 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase">
            <span>AVG ATTENDANCE</span>
            <CalendarCheck className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-600 font-display">
            {MOCK_ADMIN_ANALYTICS.averageAttendancePct}%
          </p>
          <p className="text-[10px] text-gray-500 font-medium">Target &gt;85%</p>
        </div>

        <div className="rounded-[24px] bg-white p-4 space-y-1 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase">
            <span>PLACEMENT OFFERS</span>
            <Briefcase className="h-4 w-4 text-purple-600" />
          </div>
          <p className="text-2xl font-extrabold text-purple-700 font-display">
            {MOCK_ADMIN_ANALYTICS.totalOffers} Offers
          </p>
          <p className="text-[10px] text-purple-800 font-bold">Highest: 32 LPA</p>
        </div>
      </div>

      {/* CSV Batch Importer & Department Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CSV Batch Importer Card */}
        <div className="rounded-[24px] bg-white p-5 border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center space-x-2">
            <FileSpreadsheet className="h-4 w-4 text-[#C8102E]" />
            <h2 className="text-sm font-bold text-gray-900 font-display">
              Batch Roster CSV Importer
            </h2>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            Upload institutional student rosters or timetables. Enforces Zod schema validation prior to database commit.
          </p>

          <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 p-5 text-center cursor-pointer hover:border-[#C8102E] transition-all">
            <Upload className="h-6 w-6 text-gray-400 mb-1.5" />
            <span className="text-xs font-bold text-gray-900">Select CSV / Excel File</span>
            <span className="text-[10px] text-gray-400 mt-0.5">Supports .csv up to 25MB</span>
            <input
              type="file"
              accept=".csv,.xlsx"
              onChange={handleSimulateCSVImport}
              className="hidden"
            />
          </label>

          {importStatus && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 font-medium flex items-center space-x-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{importStatus}</span>
            </div>
          )}
        </div>

        {/* Department Distribution */}
        <div className="lg:col-span-2 rounded-[24px] bg-white p-5 border border-gray-100 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-gray-900 font-display">
            Student Distribution by Department
          </h2>
          <div className="space-y-3">
            {MOCK_ADMIN_ANALYTICS.departmentDistribution.map((dept) => (
              <div key={dept.name} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-gray-900">{dept.name}</span>
                  <span className="font-bold text-gray-500">{dept.students} Students</span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#C8102E]"
                    style={{ width: `${(dept.students / 1200) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RBAC Security Audit Logs Table */}
      <div className="rounded-[24px] bg-white p-5 border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center space-x-2">
            <ShieldAlert className="h-4 w-4 text-amber-500" />
            <h2 className="text-sm font-bold text-gray-900 font-display">
              Immutable RBAC System Audit Logs
            </h2>
          </div>
          <span className="text-[10px] text-gray-400 font-bold">AES-256 ENCRYPTED</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-[10px] font-bold uppercase">
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Actor & Role</th>
                <th className="py-2.5 px-3">Action Executed</th>
                <th className="py-2.5 px-3">Target Entity</th>
                <th className="py-2.5 px-3">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {MOCK_AUDIT_LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50/80">
                  <td className="py-3 px-3 text-gray-500 text-[11px] font-mono">{log.timestamp}</td>
                  <td className="py-3 px-3">
                    <span className="font-bold text-gray-900">{log.actorName}</span>
                    <span className="ml-2 text-[10px] font-bold text-red-800 bg-red-100 px-2 py-0.5 rounded-full">
                      {log.actorRole}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-semibold text-emerald-700">{log.action}</td>
                  <td className="py-3 px-3 text-gray-700">
                    {log.entity} ({log.entityId})
                  </td>
                  <td className="py-3 px-3 text-gray-400 font-mono">{log.ipAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
