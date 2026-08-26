'use client';

import React from 'react';
import { MOCK_STARTUPS } from '@/../../apps/api/src/mockData';
import { Rocket, ExternalLink } from 'lucide-react';

export default function StartupsPage() {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-[28px] bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 p-6 border border-amber-100/60 shadow-sm space-y-2">
        <span className="rounded-full bg-amber-200/80 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">
          INCUBATION & E-CELL
        </span>
        <h1 className="text-xl font-extrabold text-gray-900 font-display">
          MET E-Cell Startups
        </h1>
        <p className="text-xs text-gray-600 font-medium">
          Student & Alumni Founded Ventures Incubated at MET Center of Excellence
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_STARTUPS.map((stp) => (
          <div
            key={stp.id}
            className="rounded-[24px] bg-white p-5 border border-gray-100 shadow-sm space-y-4 hover:shadow-md transition-all"
          >
            <div className="flex items-start space-x-3.5">
              <img
                src={stp.logoUrl}
                alt={stp.name}
                className="h-12 w-12 rounded-2xl border border-gray-100 object-cover shrink-0 shadow-xs"
              />
              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-gray-900 font-display">{stp.name}</h2>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900">
                    {stp.stage}
                  </span>
                </div>
                <p className="text-xs font-bold text-emerald-600">{stp.tagline}</p>
              </div>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed font-medium">{stp.description}</p>

            <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-gray-500 gap-2">
              <span>Incubated: <strong className="text-gray-900">{stp.incubatedAt}</strong></span>
              {stp.website && (
                <a
                  href={stp.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#C8102E] hover:underline flex items-center font-bold"
                >
                  Venture Portal <ExternalLink className="h-3.5 w-3.5 ml-1" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
