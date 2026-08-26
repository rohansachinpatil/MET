'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRole } from '@/context/RoleContext';
import { UserRole } from '@met/types';
import {
  MOCK_STUDENT,
  MOCK_PLACEMENTS,
} from '@/../../apps/api/src/mockData';
import {
  Clock,
  CalendarCheck,
  QrCode,
  ArrowRight,
  MessageSquare,
  BookOpen,
  Calendar,
  ChevronRight,
} from 'lucide-react';

export default function StudentDashboard() {
  const { currentRole, setIsQrModalOpen, setQrModalMode, liveStudentAttendance } = useRole();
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
      {/* 1. Header Greeting & Big Summary Callout */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight font-display">
              Hello, {MOCK_STUDENT.user.firstName}
            </h1>
            <p className="text-xl sm:text-2xl font-semibold text-gray-600 tracking-tight">
              Today&apos;s Summary
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <Link
              href="/chat"
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 shadow-xs hover:bg-emerald-100 transition-all"
              title="Department WhatsApp Chat"
            >
              <MessageSquare className="h-5 w-5" />
            </Link>
            <Link
              href="/classroom/assignments"
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-purple-50 border border-purple-200 text-purple-700 shadow-xs hover:bg-purple-100 transition-all"
              title="Google Classroom"
            >
              <BookOpen className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Big Numbers Row: 01 04 Tot Activities Today */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-baseline space-x-3">
            <span className="text-4xl sm:text-5xl font-black text-gray-900 font-mono">01</span>
            <span className="text-4xl sm:text-5xl font-black text-gray-400 font-mono">04</span>
            <div className="text-xs text-gray-500 font-medium leading-tight max-w-[80px]">
              Tot Activities Today
            </div>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm border border-gray-100 text-gray-700">
            <Calendar className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* 2. Horizontal Date Strip */}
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

      {/* 3. Featured Hero Session Card (Updated to MET Red Crimson iOS Gradient) */}
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-red-50 via-rose-50 to-red-100 p-6 shadow-sm border border-red-100/60 space-y-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#C8102E] bg-red-100 px-2.5 py-0.5 rounded-full">
              NEXT LECTURE • LAB 402
            </span>
            <h2 className="text-xl font-extrabold text-gray-900 font-display">
              Dr. Archana Sharma
            </h2>
            <p className="text-xs text-gray-600 font-medium">
              Database Management Systems (CS501)
            </p>
          </div>

          {/* MET Crimson Aesthetic Sphere */}
          <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-[#C8102E] to-rose-400 opacity-80 blur-xs shadow-inner" />
        </div>

        {/* Timings Grid */}
        <div className="grid grid-cols-2 gap-4 py-2 border-t border-red-200/40 text-xs">
          <div>
            <p className="text-[10px] text-gray-500 font-medium uppercase">Next Session</p>
            <p className="font-bold text-gray-900">Today • 09:15 AM</p>
          </div>
          <div>
            <p className="text-[10px] text-gray-500 font-medium uppercase">Duration</p>
            <p className="font-bold text-gray-900">1h 30m Practical</p>
          </div>
        </div>

        {/* Action Button CTA */}
        <button
          onClick={() => {
            setQrModalMode('SCANNER');
            setIsQrModalOpen(true);
          }}
          className="w-full flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm font-bold text-gray-900 hover:bg-gray-50 transition-all text-xs border border-red-100"
        >
          <span>Start Today&apos;s Attendance Check-in</span>
          <ArrowRight className="h-4 w-4 text-[#C8102E]" />
        </button>
      </div>

      {/* 4. Pastel Cards Grid ("Your Plan" section) */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-gray-900 font-display">Your Plan & Schedule</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Card 1: Orange Pastel (Operating Systems) */}
          <div className="rounded-[24px] bg-[#FFF7ED] p-5 border border-orange-100 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-2">
              <span className="rounded-full bg-orange-200/80 px-2.5 py-0.5 text-[10px] font-bold text-orange-900">
                Core Subject
              </span>
              <h4 className="text-lg font-bold text-gray-900 font-display">
                Operating Systems
              </h4>
              <p className="text-xs text-gray-600 font-medium">
                26 Nov. • 10:15 - 11:15 • Room 304
              </p>
            </div>

            <div className="flex items-center space-x-2 pt-2 border-t border-orange-200/60">
              <img
                src={MOCK_STUDENT.user.avatarUrl}
                alt="Prof"
                className="h-7 w-7 rounded-full object-cover border border-white"
              />
              <div className="text-[11px]">
                <p className="text-gray-400">Faculty</p>
                <p className="font-bold text-gray-900">Prof. Rajesh Kulkarni</p>
              </div>
            </div>
          </div>

          {/* Card 2: Blue Pastel (Live Attendance Gauge) */}
          <div className="rounded-[24px] bg-[#F0F9FF] p-5 border border-sky-100 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-2">
              <span className="rounded-full bg-sky-200/80 px-2.5 py-0.5 text-[10px] font-bold text-sky-900">
                Live Attendance Sync
              </span>
              <h4 className="text-lg font-bold text-gray-900 font-display">
                Overall: {liveStudentAttendance}%
              </h4>
              <p className="text-xs text-gray-600 font-medium">
                Above 75% SPPU threshold (Updated by Faculty)
              </p>
            </div>

            <Link
              href="/academics/attendance"
              className="flex items-center justify-between text-xs font-bold text-sky-900 pt-2 border-t border-sky-200/60"
            >
              <span>View Subject Analytics</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* 5. Placement & Campus Events Row */}
      <div className="rounded-[24px] bg-[#F3E8FF] p-5 border border-purple-100 space-y-3 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-purple-200/80 px-2.5 py-0.5 text-[10px] font-bold text-purple-900">
            Active Placement Drive
          </span>
          <span className="text-xs font-bold text-purple-900">{MOCK_PLACEMENTS[0].packageLpa}</span>
        </div>
        <h4 className="text-base font-bold text-gray-900 font-display">
          {MOCK_PLACEMENTS[0].companyName} — {MOCK_PLACEMENTS[0].role}
        </h4>
        <div className="flex items-center justify-between text-xs pt-2 border-t border-purple-200/60">
          <span className="text-gray-600">Deadline: Sep 02</span>
          <Link href="/placements" className="font-bold text-purple-950 hover:underline flex items-center">
            Apply Now <ArrowRight className="h-3.5 w-3.5 ml-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
