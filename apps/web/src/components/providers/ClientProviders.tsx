'use client';

import React from 'react';
import { RoleProvider } from '@/context/RoleContext';
import { Navbar } from '@/components/layout/Navbar';
import { BottomDock } from '@/components/layout/BottomDock';
import { RoleSwapperModal } from '@/components/modals/RoleSwapperModal';
import { QRScannerModal } from '@/components/modals/QRScannerModal';

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <RoleProvider>
      <div className="flex flex-col min-h-screen bg-[#F8F9FA] text-gray-900 pb-24">
        <Navbar />
        <main className="flex-1 max-w-md md:max-w-4xl mx-auto w-full p-4 sm:p-6">
          {children}
        </main>
        <BottomDock />
      </div>
      <RoleSwapperModal />
      <QRScannerModal />
    </RoleProvider>
  );
}
