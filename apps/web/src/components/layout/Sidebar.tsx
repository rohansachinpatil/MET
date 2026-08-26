'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRole } from '@/context/RoleContext';
import { UserRole } from '@met/types';
import {
  LayoutDashboard,
  CalendarCheck,
  Clock,
  Ticket,
  Briefcase,
  Users,
  GraduationCap,
  Rocket,
  ShieldAlert,
  Award,
  ChevronRight,
  FileCheck,
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  roles?: UserRole[];
}

export function Sidebar() {
  const pathname = usePathname();
  const { currentRole } = useRole();

  const primaryNav: NavItem[] = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Attendance OS', href: '/academics/attendance', icon: CalendarCheck },
    { label: 'Timetable Matrix', href: '/academics/timetable', icon: Clock },
    { label: 'Campus Events', href: '/events', icon: Ticket, badge: 'LIVE' },
  ];

  const campusNav: NavItem[] = [
    { label: 'Placements & Drives', href: '/placements', icon: Briefcase, badge: 'Drives' },
    { label: 'Clubs & Societies', href: '/clubs', icon: Users },
    { label: 'Alumni Network', href: '/alumni', icon: GraduationCap },
    { label: 'E-Cell Startups', href: '/startups', icon: Rocket },
    { label: 'Verify Certificates', href: '/verify/certificate/MET-CERT-2026-8841', icon: Award },
  ];

  const adminNav: NavItem[] = [
    { label: 'Admin Operations', href: '/admin/dashboard', icon: ShieldAlert, badge: 'HQ' },
  ];

  const isLinkActive = (href: string) => pathname === href;

  const renderNavGroup = (title: string, items: NavItem[]) => (
    <div className="space-y-1 py-2">
      <h3 className="px-3 text-[10px] font-mono font-bold tracking-wider text-slate-500 uppercase">
        {title}
      </h3>
      <div className="space-y-0.5">
        {items.map((item) => {
          const active = isLinkActive(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center justify-between rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                active
                  ? 'bg-[#121417] text-white border-l-2 border-[#C8102E] pl-2.5 font-semibold'
                  : 'text-slate-400 hover:bg-[#121417]/60 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#C8102E]' : 'text-slate-500 group-hover:text-slate-300'}`} />
                <span>{item.label}</span>
              </div>

              {item.badge && (
                <span className="rounded bg-[#1F242C] px-1.5 py-0.5 text-[10px] font-mono text-slate-300 border border-[#262A30]">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );

  return (
    <aside className="w-60 border-r border-[#262A30] bg-[#08090A] min-h-[calc(100vh-3.5rem)] p-3 space-y-4 shrink-0 hidden md:block">
      {renderNavGroup('ACADEMICS', primaryNav)}
      <div className="h-px bg-[#262A30] my-2" />
      {renderNavGroup('CAMPUS ECOSYSTEM', campusNav)}

      {(currentRole === UserRole.SUPER_ADMIN ||
        currentRole === UserRole.DEPT_ADMIN ||
        currentRole === UserRole.COLLEGE_ADMIN) && (
        <>
          <div className="h-px bg-[#262A30] my-2" />
          {renderNavGroup('ADMINISTRATION', adminNav)}
        </>
      )}

      {/* Footer System Info */}
      <div className="pt-6 border-t border-[#262A30] px-3 font-mono text-[10px] text-slate-500 space-y-1">
        <p>MET OS v1.0.0-v1</p>
        <p className="text-slate-600">PostgreSQL • NestJS • Fastify</p>
      </div>
    </aside>
  );
}
