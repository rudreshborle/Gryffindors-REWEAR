import React from 'react';
import { Outlet } from 'react-router';
import { Toaster } from 'sonner';
import { Navbar } from './Navbar';

export function RootLayout() {
  return (
    <div className="min-h-screen bg-[#FAFAF9] font-[Inter,sans-serif] text-[#1C1917]">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Toaster
        position="top-right"
        richColors
        closeButton
        toastOptions={{
          style: {
            fontFamily: 'Inter, sans-serif',
          },
        }}
      />
    </div>
  );
}
