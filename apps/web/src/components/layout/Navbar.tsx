'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRole } from '@/context/RoleContext';
import { UserRole } from '@met/types';
import { MOCK_STUDENT } from '@/../../apps/api/src/mockData';
import {
  Search,
  Bell,
  ShieldCheck,
  ChevronDown,
  QrCode,
  Trophy,
  SlidersHorizontal,
} from 'lucide-react';

export function Navbar() {
  const { currentRole, setIsRoleModalOpen, setIsQrModalOpen, setQrModalMode } = useRole();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F9FA]/90 backdrop-blur-md px-4 py-3 border-b border-gray-100">
      <div className="max-w-md md:max-w-4xl mx-auto flex items-center justify-between">
        {/* Left: User Avatar & Quick Menu */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsRoleModalOpen(false)}
            className="relative h-11 w-11 rounded-full overflow-hidden border-2 border-white shadow-md bg-gradient-to-br from-amber-200 to-orange-400 p-0.5"
          >
            <img
              src={MOCK_STUDENT.user.avatarUrl}
              alt={MOCK_STUDENT.user.firstName}
              className="h-full w-full rounded-full object-cover"
            />
          </button>

          <div>
            <p className="text-xs text-gray-500 font-medium">Hello, {MOCK_STUDENT.user.firstName}</p>
            <p className="text-sm font-bold text-gray-900 tracking-tight">Today 26 Aug.</p>
          </div>
        </div>

        {/* Center/Right: Points Pill, Notifications, Role Swapper */}
        <div className="flex items-center space-x-2">
          {/* Points Pill (from Screenshot 1) */}
          <div className="flex items-center space-x-1.5 rounded-full bg-white px-2.5 py-1 shadow-sm border border-gray-100 text-xs font-bold text-gray-800">
            <Trophy className="h-3.5 w-3.5 text-amber-500" />
            <span>780 <span className="text-[10px] text-gray-400 font-normal">pts</span></span>
          </div>

          {/* Quick QR Attendance Trigger */}
          <button
            onClick={() => {
              if (currentRole === UserRole.FACULTY || currentRole === UserRole.DEPT_ADMIN) {
                setQrModalMode('GENERATOR');
              } else {
                setQrModalMode('SCANNER');
              }
              setIsQrModalOpen(true);
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm border border-gray-100 text-gray-700 hover:bg-gray-50 transition-all"
            title="Scan QR Attendance"
          >
            <QrCode className="h-4 w-4 text-[#C8102E]" />
          </button>

          {/* Notifications */}
          <button className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm border border-gray-100 text-gray-700 hover:bg-gray-50 transition-all">
            <Bell className="h-4 w-4" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#C8102E]" />
          </button>

          {/* Persona Role Swapper */}
          <button
            onClick={() => setIsRoleModalOpen(true)}
            className="flex items-center space-x-1 rounded-full bg-gray-900 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-black transition-all"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
            <span className="hidden sm:inline">{currentRole ? currentRole.replace(/_/g, ' ') : 'STUDENT'}</span>
            <ChevronDown className="h-3 w-3 opacity-60" />
          </button>
        </div>
      </div>
    </header>
  );
}
