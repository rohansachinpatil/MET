'use client';

import React, { useState } from 'react';
import { useRole } from '@/context/RoleContext';
import { MOCK_EVENTS } from '@/../../apps/api/src/mockData';
import { Ticket, Calendar, MapPin, Users, QrCode, CheckCircle2, Search, ArrowUpRight } from 'lucide-react';

export default function EventsPage() {
  const { setIsQrModalOpen, setQrModalMode } = useRole();
  const [registeredMap, setRegisteredMap] = useState<Record<string, boolean>>({
    'evt-hackathon-2026': true,
    'evt-placement-bootcamp': true,
  });

  const handleRegister = (id: string) => {
    setRegisteredMap((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-[28px] bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100 p-6 border border-purple-100/60 shadow-sm space-y-2">
        <span className="rounded-full bg-purple-200/80 px-2.5 py-0.5 text-[10px] font-bold text-purple-900">
          CAMPUS LIFE & CULTURE
        </span>
        <h1 className="text-xl font-extrabold text-gray-900 font-display">
          Events & Digital QR Passes
        </h1>
        <p className="text-xs text-gray-600 font-medium">
          Hackathons, Workshops, Cultural Fests, & QR Venue Tickets
        </p>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {MOCK_EVENTS.map((evt) => {
          const isReg = registeredMap[evt.id];

          return (
            <div
              key={evt.id}
              className="flex flex-col rounded-[24px] bg-white border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all"
            >
              <div className="relative h-40 w-full">
                <img
                  src={evt.bannerUrl}
                  alt={evt.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 right-3 rounded-full bg-white/90 backdrop-blur-xs px-3 py-1 text-[10px] font-bold text-gray-900 shadow-xs">
                  {evt.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-gray-900 font-display leading-snug">
                    {evt.title}
                  </h3>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {evt.description}
                  </p>

                  <div className="space-y-1 pt-2 text-xs text-gray-700">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-3.5 w-3.5 text-[#C8102E]" />
                      <span>{evt.date} • {evt.startTime}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-3.5 w-3.5 text-gray-400" />
                      <span>{evt.venue}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-3.5 w-3.5 text-amber-500" />
                      <span>{evt.registeredCount} / {evt.capacity} Registered</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  {isReg ? (
                    <button
                      onClick={() => {
                        setQrModalMode('SCANNER');
                        setIsQrModalOpen(true);
                      }}
                      className="w-full flex items-center justify-center space-x-2 rounded-2xl bg-emerald-50 border border-emerald-200 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-colors shadow-xs"
                    >
                      <QrCode className="h-4 w-4 text-emerald-600" />
                      <span>View Pass ({evt.qrPassCode})</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleRegister(evt.id)}
                      className="w-full rounded-2xl bg-[#C8102E] py-2.5 text-xs font-bold text-white hover:bg-red-700 transition-colors shadow-xs"
                    >
                      Register Pass (Free)
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
