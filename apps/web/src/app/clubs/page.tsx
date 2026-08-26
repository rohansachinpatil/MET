'use client';

import React from 'react';
import { MOCK_CLUBS } from '@/../../apps/api/src/mockData';
import { Users, CheckCircle2 } from 'lucide-react';

export default function ClubsPage() {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-[28px] bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100 p-6 border border-blue-100/60 shadow-sm space-y-2">
        <span className="rounded-full bg-blue-200/80 px-2.5 py-0.5 text-[10px] font-bold text-blue-900">
          STUDENT SOCIETIES
        </span>
        <h1 className="text-xl font-extrabold text-gray-900 font-display">
          Clubs & Chapters
        </h1>
        <p className="text-xs text-gray-600 font-medium">
          IEEE MET, Coding Club, Student Council, & Cultural Societies
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {MOCK_CLUBS.map((club) => (
          <div
            key={club.id}
            className="flex flex-col rounded-[24px] bg-white border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all"
          >
            <div className="relative h-32 w-full">
              <img
                src={club.coverUrl}
                alt={club.name}
                className="h-full w-full object-cover"
              />
              <img
                src={club.logoUrl}
                alt={club.name}
                className="absolute bottom-2 left-3 h-10 w-10 rounded-2xl border-2 border-white object-cover shadow-xs"
              />
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-gray-700 bg-gray-100 px-2.5 py-0.5 rounded-full">
                  {club.category}
                </span>
                <h2 className="text-sm font-bold text-gray-900 font-display mt-1">
                  {club.name}
                </h2>
                <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                  {club.description}
                </p>

                <div className="pt-2 text-xs text-gray-600 space-y-0.5">
                  <p>Faculty Lead: <strong className="text-gray-900">{club.facultyCoordinator}</strong></p>
                  <p>Student Lead: <strong className="text-gray-900">{club.studentLead}</strong></p>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs text-gray-500 font-medium">{club.memberCount} Members</span>
                {club.isMember ? (
                  <span className="inline-flex items-center text-xs font-bold text-emerald-600">
                    <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Active Member
                  </span>
                ) : (
                  <button className="rounded-2xl bg-[#C8102E] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-red-700 shadow-xs">
                    Join Chapter
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
