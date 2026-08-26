'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRole } from '@/context/RoleContext';
import { UserRole } from '@met/types';
import {
  Home,
  Clock,
  Ticket,
  Briefcase,
  ShieldAlert,
  GraduationCap,
  MessageSquare,
  BookOpen,
} from 'lucide-react';

export function BottomDock() {
  const pathname = usePathname();
  const { currentRole } = useRole();

  const isFaculty = currentRole === UserRole.FACULTY || currentRole === UserRole.DEPT_ADMIN;

  const navItems = isFaculty
    ? [
        { label: 'Faculty Hub', href: '/faculty/dashboard', icon: GraduationCap },
        { label: 'Dept Chat', href: '/chat', icon: MessageSquare },
        { label: 'Classroom', href: '/classroom/assignments', icon: BookOpen },
        { label: 'Student View', href: '/dashboard', icon: Home },
      ]
    : [
        { label: 'Home', href: '/dashboard', icon: Home },
        { label: 'Classes', href: '/academics/timetable', icon: Clock },
        { label: 'Dept Chat', href: '/chat', icon: MessageSquare },
        { label: 'Classroom', href: '/classroom/assignments', icon: BookOpen },
        { label: 'Careers', href: '/placements', icon: Briefcase },
      ];

  if (
    currentRole === UserRole.SUPER_ADMIN ||
    currentRole === UserRole.DEPT_ADMIN ||
    currentRole === UserRole.COLLEGE_ADMIN
  ) {
    navItems.push({ label: 'Admin', href: '/admin/dashboard', icon: ShieldAlert });
  }

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-auto">
      <div className="flex items-center space-x-2 rounded-full bg-gray-950/90 backdrop-blur-lg p-2 shadow-2xl border border-gray-800 text-white">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-all ${
                active
                  ? 'bg-[#C8102E] text-white shadow-md scale-105'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
              }`}
              title={item.label}
            >
              <Icon className="h-5 w-5" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
