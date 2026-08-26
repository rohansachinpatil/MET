'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRole } from '@/context/RoleContext';
import {
  Clock,
  MapPin,
  CalendarCheck,
  CheckCircle2,
  BookOpen,
  MessageSquare,
  FileSpreadsheet,
  QrCode,
  Users,
  CheckSquare,
  Square,
  ArrowRight,
  Plus,
} from 'lucide-react';

export default function FacultyDashboardPage() {
  const {
    syllabusTopics,
    toggleSyllabusTopic,
    studentRoster,
    toggleRosterStudent,
    submitFacultyAttendance,
    setIsQrModalOpen,
    setQrModalMode,
  } = useRole();

  const [attendanceSubmitted, setAttendanceSubmitted] = useState(false);

  const handleSubmitRoster = () => {
    submitFacultyAttendance();
    setAttendanceSubmitted(true);
    setTimeout(() => setAttendanceSubmitted(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-[28px] bg-gradient-to-br from-red-50 via-rose-50 to-red-100 p-6 border border-red-100/60 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <span className="rounded-full bg-[#C8102E]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#C8102E]">
              FACULTY OPERATING PORTAL
            </span>
            <h1 className="text-2xl font-extrabold text-gray-900 font-display">
              Dr. Archana Sharma (HOD)
            </h1>
            <p className="text-xs text-gray-600 font-medium">
              Dept of Computer Science & Design • 3rd Year Academic Convener
            </p>
          </div>

          <button
            onClick={() => {
              setQrModalMode('GENERATOR');
              setIsQrModalOpen(true);
            }}
            className="flex items-center space-x-2 rounded-2xl bg-gray-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-black transition-colors shadow-sm shrink-0"
          >
            <QrCode className="h-4 w-4 text-[#C8102E]" />
            <span>Generate Dynamic QR Session</span>
          </button>
        </div>
      </div>

      {/* Next Class timing & location banner */}
      <div className="rounded-[24px] bg-white p-5 border border-gray-100 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#C8102E] font-bold border border-red-100">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-red-700 bg-red-100 px-2 py-0.5 rounded-full">
              NEXT CLASS TODAY
            </span>
            <h2 className="text-base font-extrabold text-gray-900 font-display mt-0.5">
              Database Management Systems (CS501)
            </h2>
            <p className="text-xs text-gray-500 font-medium">
              Today • 09:15 AM to 10:45 AM • Practical Lab 402
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <Link
            href="/chat"
            className="flex items-center space-x-1.5 rounded-2xl bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
          >
            <MessageSquare className="h-3.5 w-3.5 text-emerald-600" />
            <span>Dept Chat</span>
          </Link>
          <Link
            href="/classroom/assignments"
            className="flex items-center space-x-1.5 rounded-2xl bg-purple-50 border border-purple-200 px-3.5 py-2 text-xs font-bold text-purple-800 hover:bg-purple-100"
          >
            <BookOpen className="h-3.5 w-3.5 text-purple-600" />
            <span>Classroom</span>
          </Link>
        </div>
      </div>

      {/* Main Grid: Syllabus Tracker & Student Roster Attendance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Week-by-Week Syllabus Topic Segregation */}
        <div className="rounded-[24px] bg-white p-5 border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-4 w-4 text-[#C8102E]" />
              <h3 className="text-base font-bold text-gray-900 font-display">
                Syllabus Topic Segregation
              </h3>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
              {syllabusTopics.filter((t) => t.isCompleted).length} / {syllabusTopics.length} Completed
            </span>
          </div>

          <p className="text-xs text-gray-500 font-medium">
            Check off completed weekly syllabus topics to update student course progress trackers.
          </p>

          <div className="space-y-2.5">
            {syllabusTopics.map((item) => (
              <button
                key={item.id}
                onClick={() => toggleSyllabusTopic(item.id)}
                className={`w-full text-left flex items-start space-x-3 rounded-2xl p-3.5 border transition-all ${
                  item.isCompleted
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : 'bg-gray-50 border-gray-100 hover:bg-white hover:border-gray-300'
                }`}
              >
                {item.isCompleted ? (
                  <CheckSquare className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <Square className="h-5 w-5 text-gray-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    WEEK {item.week}
                  </span>
                  <h4 className={`text-xs font-bold ${item.isCompleted ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                    {item.topic}
                  </h4>
                  <p className="text-[10px] text-gray-500">{item.subject}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Roster Attendance Marker & Live Sync */}
        <div className="rounded-[24px] bg-white p-5 border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-[#C8102E]" />
              <h3 className="text-base font-bold text-gray-900 font-display">
                Class Roster Attendance
              </h3>
            </div>
            <span className="text-xs font-bold text-gray-700 font-mono">
              CS&D 3rd Year • Div A
            </span>
          </div>

          <p className="text-xs text-gray-500 font-medium">
            Mark present/absent for today&apos;s lecture. Submitting will dynamically recalculate student dashboard attendance percentages!
          </p>

          <div className="space-y-2">
            {studentRoster.map((st) => (
              <button
                key={st.id}
                onClick={() => toggleRosterStudent(st.id)}
                className={`w-full flex items-center justify-between rounded-xl p-3 border transition-all ${
                  st.isPresent
                    ? 'bg-emerald-50/60 border-emerald-200'
                    : 'bg-red-50/60 border-red-200'
                }`}
              >
                <div className="flex items-center space-x-2 text-xs">
                  <span className="font-mono font-bold text-gray-500">{st.rollNo}</span>
                  <span className="font-bold text-gray-900">{st.name}</span>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                  st.isPresent ? 'bg-emerald-200 text-emerald-900' : 'bg-red-200 text-red-900'
                }`}>
                  {st.isPresent ? 'PRESENT' : 'ABSENT'}
                </span>
              </button>
            ))}
          </div>

          {attendanceSubmitted && (
            <div className="rounded-xl bg-emerald-100 p-3 text-xs text-emerald-900 font-bold flex items-center space-x-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              <span>Attendance submitted! Live student dashboards updated.</span>
            </div>
          )}

          <button
            onClick={handleSubmitRoster}
            className="w-full rounded-2xl bg-[#C8102E] py-3 text-xs font-bold text-white hover:bg-red-700 transition-colors shadow-sm"
          >
            Submit & Sync Student Attendance
          </button>
        </div>
      </div>
    </div>
  );
}
