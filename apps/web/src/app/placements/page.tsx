'use client';

import React, { useState } from 'react';
import { MOCK_PLACEMENTS, MOCK_STUDENT } from '@/../../apps/api/src/mockData';
import { Briefcase, CheckCircle2, ArrowUpRight, ShieldCheck, MapPin, Building, AlertCircle } from 'lucide-react';

export default function PlacementsPage() {
  const [appliedMap, setAppliedMap] = useState<Record<string, boolean>>({
    'drv-deloitte-2026': true,
  });

  const handleApply = (id: string) => {
    setAppliedMap((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-[28px] bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100 p-6 border border-emerald-100/60 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <span className="rounded-full bg-emerald-200/80 px-2.5 py-0.5 text-[10px] font-bold text-emerald-900">
              CAREER & PLACEMENT CELL
            </span>
            <h1 className="text-xl font-extrabold text-gray-900 font-display">
              Training & Placement Hub
            </h1>
            <p className="text-xs text-gray-600 font-medium">
              Active Recruitment Drives, Salary Packages, & Eligibility Engine
            </p>
          </div>

          {/* Student CGPA Card */}
          <div className="rounded-2xl bg-white p-3.5 shadow-sm border border-emerald-100 flex items-center space-x-3 shrink-0">
            <div className="text-center px-2">
              <p className="text-[10px] text-gray-400 font-bold uppercase">YOUR CGPA</p>
              <p className="text-base font-extrabold text-amber-600">{MOCK_STUDENT.cgpa} / 10.0</p>
            </div>
            <span className="h-6 w-px bg-gray-100" />
            <span className="inline-flex items-center text-xs font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-full">
              <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Eligible for Active Drives
            </span>
          </div>
        </div>
      </div>

      {/* Placement Drives List */}
      <div className="space-y-4">
        {MOCK_PLACEMENTS.map((drv) => {
          const isApplied = appliedMap[drv.id];
          const isCgpaEligible = MOCK_STUDENT.cgpa >= drv.minCgpa;

          return (
            <div
              key={drv.id}
              className="rounded-[24px] bg-white p-5 border border-gray-100 shadow-sm space-y-4 hover:shadow-md transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-start space-x-3.5">
                  <img
                    src={drv.companyLogo}
                    alt={drv.companyName}
                    className="h-12 w-12 rounded-2xl border border-gray-100 object-cover shrink-0 shadow-xs"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h2 className="text-base font-extrabold text-gray-900 font-display">{drv.companyName}</h2>
                      <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[10px] font-semibold text-gray-600">
                        {drv.location}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-gray-700">{drv.role}</p>
                    <p className="text-xs text-gray-500 leading-relaxed max-w-2xl">{drv.jobDescription}</p>
                  </div>
                </div>

                <div className="text-left md:text-right shrink-0 space-y-0.5">
                  <p className="text-[10px] text-gray-400 font-bold uppercase">PACKAGE OFFER</p>
                  <p className="text-xl font-extrabold text-emerald-600">{drv.packageLpa}</p>
                  <p className="text-[10px] text-gray-500 font-medium">Min CGPA: {drv.minCgpa} • Max Backlogs: {drv.maxBacklogsAllowed}</p>
                </div>
              </div>

              {/* Eligibility Bar & Action */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-gray-100 text-xs font-medium">
                <div className="flex items-center space-x-2 text-gray-500 text-[11px]">
                  <span>Deadline: <strong className="text-gray-900">{drv.deadline}</strong></span>
                  <span>•</span>
                  <span>{drv.appliedCount} Applicants</span>
                </div>

                <div>
                  {isApplied ? (
                    <span className="inline-flex items-center rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" /> Application Submitted
                    </span>
                  ) : isCgpaEligible ? (
                    <button
                      onClick={() => handleApply(drv.id)}
                      className="rounded-2xl bg-[#C8102E] px-5 py-2 text-xs font-bold text-white hover:bg-red-700 transition-colors shadow-sm"
                    >
                      Apply Now with Resume
                    </button>
                  ) : (
                    <span className="inline-flex items-center rounded-2xl bg-gray-50 border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-500">
                      <AlertCircle className="h-3.5 w-3.5 mr-1.5 text-amber-500" /> CGPA Below Criteria ({drv.minCgpa})
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
