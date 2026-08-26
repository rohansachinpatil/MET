'use client';

import React from 'react';
import { useRole } from '@/context/RoleContext';
import { UserRole } from '@met/types';
import { ShieldCheck, Check, X } from 'lucide-react';

export function RoleSwapperModal() {
  const { currentRole, setRole, isRoleModalOpen, setIsRoleModalOpen } = useRole();

  if (!isRoleModalOpen) return null;

  const roles = [
    {
      role: UserRole.STUDENT,
      title: 'Student View',
      dept: 'Computer Engineering (Sem 5)',
      desc: 'View personal timetable, subject attendance analytics, campus events & placement drive applications.',
    },
    {
      role: UserRole.FACULTY,
      title: 'Faculty View',
      dept: 'Dept of Computer Science',
      desc: 'Generate QR attendance sessions, approve correction requests, and upload course marks.',
    },
    {
      role: UserRole.DEPT_ADMIN,
      title: 'Department Admin (HOD)',
      dept: 'Engineering Operations',
      desc: 'Department timetable management, faculty allocation, attendance thresholds & subject oversight.',
    },
    {
      role: UserRole.COLLEGE_ADMIN,
      title: 'College Dean / Director',
      dept: 'MET League of Colleges',
      desc: 'Campus-wide academic metrics, policy enforcement, multi-department analytics & compliance.',
    },
    {
      role: UserRole.PLACEMENT_ADMIN,
      title: 'Training & Placement Officer',
      dept: 'TPO Cell',
      desc: 'Create placement drives, filter student resumes by CGPA, schedule interviews & record offers.',
    },
    {
      role: UserRole.CLUB_ADMIN,
      title: 'Club & Society Lead',
      dept: 'MET Student Council',
      desc: 'Manage club registrations, announce workshops, publish newsletters & budget tracking.',
    },
    {
      role: UserRole.EVENT_ORGANIZER,
      title: 'Event Convener',
      dept: 'MET Cultural & Tech Fest',
      desc: 'Configure event venues, issue digital QR entrance passes, and scan student registrations.',
    },
    {
      role: UserRole.ALUMNI,
      title: 'Alumni Network Persona',
      dept: 'Class of 2022',
      desc: 'Student mentorship sessions, startup advisory, campus recruitment & networking desk.',
    },
    {
      role: UserRole.SUPER_ADMIN,
      title: 'Institutional Super Admin',
      dept: 'MET Digital Infrastructure',
      desc: 'Full system authorization, CSV batch importer, database migrations & security audit logs.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-xl rounded-[28px] border border-gray-100 bg-white p-6 shadow-2xl space-y-5">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-5 w-5 text-[#C8102E]" />
            <h2 className="text-base font-bold text-gray-900 font-display">
              Switch Institutional Persona (RBAC)
            </h2>
          </div>
          <button
            onClick={() => setIsRoleModalOpen(false)}
            className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-900 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto pr-1">
          {roles.map((r) => {
            const isSelected = currentRole === r.role;
            return (
              <button
                key={r.role}
                onClick={() => {
                  setRole(r.role);
                  setIsRoleModalOpen(false);
                }}
                className={`text-left rounded-2xl border p-4 transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#C8102E] bg-red-50/60 ring-2 ring-[#C8102E]/20'
                    : 'border-gray-100 bg-gray-50 hover:border-gray-300 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-900">{r.title}</span>
                    {isSelected && <Check className="h-4 w-4 text-[#C8102E]" />}
                  </div>
                  <p className="text-[10px] text-gray-500 font-medium mt-0.5">{r.dept}</p>
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">{r.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-medium">
          <span>Active Role: <strong className="text-gray-900">{currentRole}</strong></span>
          <button
            onClick={() => setIsRoleModalOpen(false)}
            className="rounded-xl bg-gray-900 px-4 py-2 font-bold text-white hover:bg-black transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
}
