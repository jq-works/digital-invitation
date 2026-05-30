"use client";

import { ReactNode } from "react";
import Image from "next/image";

// Logo icon inline
const LogoIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {/* Kalender (OurBigDay) */}
    <rect x="3" y="4" width="18" height="16" rx="3" />
    <path d="M16 2v4" />
    <path d="M8 2v4" />
    <path d="M3 9h18" />
    
    {/* Hari Spesial (Tanda Hati) */}
    <path d="M12 18.5s-5-2.7-5-5.7c0-1.5 1-2.5 2.5-2.5 1 0 1.8.6 2.5 1.5.7-.9 1.5-1.5 2.5-1.5 1.5 0 2.5 1 2.5 2.5 0 3-5 5.7-5 5.7z" fill="white" />
  </svg>
);

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex">

      {/* ── Left panel 50% — Illustration ── */}
      <div className="hidden lg:flex w-1/2 bg-gray-100 items-center justify-center relative overflow-hidden">

        {/* Logo pojok kiri atas */}
        <div className="absolute top-8 left-8 flex items-center gap-2.5 z-20">
          <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center shadow-md shadow-orange-200">
            <LogoIcon />
          </div>
          <span className="text-2xl font-bold tracking-wide text-gray-900">
            OURBIGDAY
          </span>
        </div>

        {/* Decorative blobs */}
        <div className="absolute top-24 left-16 w-56 h-56 bg-orange-100 rounded-full opacity-50 blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 right-16 w-72 h-72 bg-orange-50 rounded-full opacity-60 blur-3xl pointer-events-none" />

        {/* Illustration */}
        <div className="relative z-10 flex flex-col items-center gap-6 px-12 text-center">
          <Image
            src="/images/auth-illustration.svg"
            alt="OurBigDay illustration"
            width={380}
            height={380}
            priority
            className="drop-shadow-sm"
          />
          <div>
            <p className="text-base font-semibold text-gray-700">
              Buat Undangan Digital yang Berkesan
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Kirim ke semua tamu dalam hitungan menit
            </p>
          </div>
        </div>
      </div>

      {/* ── Right panel 50% — Form ── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        {children}
      </div>

    </div>
  );
}
