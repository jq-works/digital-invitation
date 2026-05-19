"use client";

import { ReactNode } from "react";
import Link from "next/link";

interface AuthCardProps {
  activeTab: "login" | "register";
  children: ReactNode;
}

export default function AuthCard({ activeTab, children }: AuthCardProps) {
  return (
    <div className="w-full max-w-[400px]">
      {/* Tab Switcher */}
      <div className="flex border-b border-gray-200 mb-6">
        <Link
          href="/login"
          className={`flex-1 text-center pb-3 text-sm font-semibold transition-all duration-200 ${
            activeTab === "login"
              ? "text-gray-800 border-b-2 border-orange-500 -mb-px"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          Masuk
        </Link>
        <Link
          href="/register"
          className={`flex-1 text-center pb-3 text-sm font-semibold transition-all duration-200 ${
            activeTab === "register"
              ? "text-gray-800 border-b-2 border-orange-500 -mb-px"
              : "text-gray-400 hover:text-gray-600"
          }`}
        >
          Daftar
        </Link>
      </div>

      {children}
    </div>
  );
}
