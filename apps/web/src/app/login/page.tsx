'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useRole } from '@/context/RoleContext';
import { ShieldCheck, User, Lock, Mail, Phone, Building, ArrowRight, CheckCircle2 } from 'lucide-react';
import { UserRole } from '@met/types';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useRole();

  const [activeTab, setActiveTab] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [registerRole, setRegisterRole] = useState<'STUDENT' | 'FACULTY'>('STUDENT');

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setErrorMsg('Please enter a username, email, or phone number');
      return;
    }

    const result = login(username, password);
    if (result.role === UserRole.SUPER_ADMIN) {
      router.push('/admin/dashboard');
    } else if (result.role === UserRole.FACULTY) {
      router.push('/faculty/dashboard');
    } else {
      router.push('/dashboard');
    }
  };

  const handleQuickDemo = (user: string, pass: string) => {
    setUsername(user);
    setPassword(pass);
    const result = login(user, pass);
    if (result.role === UserRole.SUPER_ADMIN) {
      router.push('/admin/dashboard');
    } else if (result.role === UserRole.FACULTY) {
      router.push('/faculty/dashboard');
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#F8F9FA]">
      <div className="w-full max-w-md space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-[#C8102E] text-white font-extrabold text-xl font-mono shadow-md">
            MET
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 font-display tracking-tight">
            MET Digital Campus OS
          </h1>
          <p className="text-xs text-gray-500 font-medium">
            Mumbai Educational Trust Institutional Portal
          </p>
        </div>

        {/* Card Container */}
        <div className="rounded-[32px] bg-white p-7 shadow-xl border border-gray-100 space-y-6">
          {/* Segmented Tab Switcher */}
          <div className="grid grid-cols-2 gap-1 rounded-2xl bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('LOGIN')}
              className={`py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'LOGIN' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('REGISTER')}
              className={`py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'REGISTER' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500'
              }`}
            >
              New Registration
            </button>
          </div>

          {activeTab === 'LOGIN' ? (
            /* Login Form */
            <form onSubmit={handleLogin} className="space-y-4">
              {errorMsg && (
                <div className="rounded-2xl bg-red-50 p-3 text-xs text-[#C8102E] font-medium border border-red-100">
                  {errorMsg}
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Username / Email / Phone</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    required
                    placeholder="Enter student / faculty / admin"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-xs font-semibold text-gray-900 focus:border-[#C8102E] focus:bg-white focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="password"
                    required
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 pl-10 pr-4 py-2.5 text-xs font-semibold text-gray-900 focus:border-[#C8102E] focus:bg-white focus:outline-none transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 rounded-2xl bg-[#C8102E] py-3 text-xs font-bold text-white hover:bg-red-700 transition-colors shadow-md"
              >
                <span>Authenticate & Login</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {/* Quick Demo Accounts Helper */}
              <div className="pt-3 border-t border-gray-100 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 text-center">
                  Quick Demo Accounts
                </p>
                <div className="grid grid-cols-3 gap-2 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('student', 'student')}
                    className="rounded-xl bg-red-50 text-red-900 py-2 border border-red-100 hover:bg-red-100"
                  >
                    Student
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('faculty', 'faculty')}
                    className="rounded-xl bg-purple-50 text-purple-900 py-2 border border-purple-100 hover:bg-purple-100"
                  >
                    Faculty
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('admin', 'admin')}
                    className="rounded-xl bg-gray-900 text-white py-2 hover:bg-black"
                  >
                    Admin
                  </button>
                </div>
              </div>
            </form>
          ) : (
            /* Register Form */
            <form onSubmit={(e) => { e.preventDefault(); handleQuickDemo(registerRole.toLowerCase(), registerRole.toLowerCase()); }} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Account Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRegisterRole('STUDENT')}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                      registerRole === 'STUDENT'
                        ? 'border-[#C8102E] bg-red-50 text-[#C8102E]'
                        : 'border-gray-200 bg-gray-50 text-gray-600'
                    }`}
                  >
                    Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegisterRole('FACULTY')}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                      registerRole === 'FACULTY'
                        ? 'border-[#C8102E] bg-red-50 text-[#C8102E]'
                        : 'border-gray-200 bg-gray-50 text-gray-600'
                    }`}
                  >
                    Faculty
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter full name"
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-semibold text-gray-900 focus:border-[#C8102E] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Institutional Email / Phone</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. rohan.patil@met.edu"
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-semibold text-gray-900 focus:border-[#C8102E] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#C8102E] py-3 text-xs font-bold text-white hover:bg-red-700 transition-colors shadow-md"
              >
                Create Account & Proceed
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
