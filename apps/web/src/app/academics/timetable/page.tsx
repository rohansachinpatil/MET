'use client';

import React, { useState } from 'react';
import { Clock, MapPin, User, BookOpen } from 'lucide-react';
import { MOCK_TIMETABLE } from '@/../../apps/api/src/mockData';

export default function TimetablePage() {
  const [selectedDay, setSelectedDay] = useState<number>(25);

  const dates = [
    { day: 'Sun', date: 22 },
    { day: 'Mon', date: 23 },
    { day: 'Tue', date: 24 },
    { day: 'Wed', date: 25 },
    { day: 'Thu', date: 26 },
    { day: 'Fri', date: 27 },
    { day: 'Sat', date: 28 },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-[28px] bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 p-6 border border-amber-100/60 shadow-sm space-y-2">
        <span className="rounded-full bg-amber-200/80 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">
          ACADEMIC CALENDAR
        </span>
        <h1 className="text-xl font-extrabold text-gray-900 font-display">
          Timetable Matrix
        </h1>
        <p className="text-xs text-gray-600 font-medium">
          B.Tech Computer Engineering • Semester 5 • Division A (Batch A1)
        </p>
      </div>

      {/* Horizontal Date Selector Strip (Matching Home Page) */}
      <div className="flex items-center justify-between overflow-x-auto py-1 font-sans">
        {dates.map((d) => {
          const isSelected = selectedDay === d.date;

          return (
            <button
              key={d.date}
              onClick={() => setSelectedDay(d.date)}
              className={`flex flex-col items-center justify-center h-16 w-12 sm:w-14 rounded-2xl transition-all shrink-0 ${
                isSelected
                  ? 'bg-gray-950 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-600 border border-gray-100 shadow-sm hover:bg-gray-50'
              }`}
            >
              <span className="text-[11px] font-medium opacity-80">{d.day}</span>
              <span className="text-sm font-extrabold mt-0.5">{d.date}</span>
              {isSelected && <span className="h-1 w-1 rounded-full bg-white mt-1" />}
            </button>
          );
        })}
      </div>

      {/* Timetable Slots Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_TIMETABLE.map((slot) => (
          <div
            key={slot.id}
            className="rounded-[24px] bg-white p-5 border border-gray-100 shadow-sm space-y-4 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-900 font-mono bg-gray-100 px-3 py-1 rounded-full">
                {slot.startTime} — {slot.endTime}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900">
                {slot.type}
              </span>
            </div>

            <div>
              <h3 className="text-base font-bold text-gray-900 font-display">{slot.subject.name}</h3>
              <p className="text-xs text-gray-500 font-mono mt-0.5">{slot.subject.code} • 4 Credits</p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 pt-3 border-t border-gray-100">
              <div className="flex items-center space-x-2">
                <User className="h-3.5 w-3.5 text-gray-400" />
                <span className="font-semibold text-gray-900">{slot.facultyName}</span>
              </div>
              <div className="flex items-center space-x-2 justify-end">
                <MapPin className="h-3.5 w-3.5 text-[#C8102E]" />
                <span className="font-bold text-gray-900">{slot.room}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
