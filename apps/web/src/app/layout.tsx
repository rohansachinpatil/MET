import type { Metadata } from 'next';
import './globals.css';
import { ClientProviders } from '@/components/providers/ClientProviders';

export const metadata: Metadata = {
  title: 'MET Digital Campus — Unified University Operating System',
  description: 'Centralized institutional operating system for MET Educational Trust students, faculty, departments, placements, events, and administration.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 font-sans antialiased min-h-screen selection:bg-met-crimson selection:text-white">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
