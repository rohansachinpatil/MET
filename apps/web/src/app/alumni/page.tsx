'use client';

import React from 'react';
import { MOCK_ALUMNI } from '@/../../apps/api/src/mockData';
import { GraduationCap, MessageSquare, Briefcase, MapPin } from 'lucide-react';

export default function AlumniPage() {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-[28px] bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100 p-6 border border-emerald-100/60 shadow-sm space-y-2">
        <span className="rounded-full bg-emerald-200/80 px-2.5 py-0.5 text-[10px] font-bold text-emerald-900">
          MENTORSHIP & CAREERS
        </span>
        <h1 className="text-xl font-extrabold text-gray-900 font-display">
          Alumni Network
        </h1>
        <p className="text-xs text-gray-600 font-medium">
          Connect with MET Graduates across Tech, Finance, Marketing, & Healthcare
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_ALUMNI.map((alm) => (
          <div
            key={alm.id}
            className="rounded-[24px] bg-white p-5 border border-gray-100 shadow-sm space-y-4 hover:shadow-md transition-all flex items-start space-x-4"
          >
            <img
              src={alm.avatarUrl}
              alt={alm.name}
              className="h-14 w-14 rounded-2xl border border-gray-100 object-cover shrink-0 shadow-xs"
            />
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-gray-900 font-display">{alm.name}</h2>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                  {alm.graduationYear} Grad
                </span>
              </div>
              <p className="text-xs font-bold text-gray-700">{alm.jobTitle}</p>
              <div className="flex items-center space-x-3 text-xs text-gray-500">
                <span className="flex items-center"><Briefcase className="h-3.5 w-3.5 mr-1 text-[#C8102E]" /> {alm.currentCompany}</span>
                <span className="flex items-center"><MapPin className="h-3.5 w-3.5 mr-1 text-gray-400" /> {alm.location}</span>
              </div>
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[11px] text-gray-400 font-medium">{alm.program}</span>
                <button
                  onClick={() => alert(`Mentorship request dispatched to ${alm.name}`)}
                  className="flex items-center space-x-1.5 rounded-2xl bg-[#C8102E] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-red-700 transition-colors shadow-xs"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Request Session</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
