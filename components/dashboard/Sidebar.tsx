"use client";

import { Home, Settings, Users, Mail, BookOpen, Plus } from "lucide-react";
import { useNav, navItems } from "./NavContext";
import type { LucideIcon } from "lucide-react";

// ── Logo Icon (brand mark, tetap custom SVG) ──────────
const LogoIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <path d="M2 7l10 7 10-7" />
  </svg>
);

// ── Nav icon map ───────────────────────────────────────
const iconMap: Record<string, LucideIcon> = {
  home: Home,
  settings: Settings,
  guests: Users,
  "send-invitation": Mail,
  "guest-book": BookOpen,
};

export default function Sidebar() {
  const { active, setActive, collapsed } = useNav();

  return (
    <aside
      className={`
        relative min-h-screen bg-white border-r border-gray-100 flex flex-col py-6 shadow-sm
        transition-all duration-300 ease-in-out
        ${collapsed ? "w-20 px-3" : "w-64 px-4"}
      `}
    >
      {/* Logo */}
      <div className={`flex items-center mb-8 overflow-hidden ${collapsed ? "justify-center px-0" : "gap-3 px-2"}`}>
        <div className="w-10 h-10 min-w-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-md shadow-orange-200">
          <LogoIcon />
        </div>
        <span
          className={`
            text-xl font-bold tracking-wide text-gray-900
            transition-all duration-300 whitespace-nowrap overflow-hidden
            ${collapsed ? "w-0 opacity-0" : "w-auto opacity-100"}
          `}
        >
          MOVITE
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map(({ id, label }) => {
          const Icon = iconMap[id];
          const isActive = active === id;
          return (
            <div key={id} className="relative group">
              <button
                onClick={() => setActive(id)}
                className={`
                  flex items-center py-3 rounded-xl text-sm font-medium
                  transition-all duration-200 w-full cursor-pointer
                  ${collapsed ? "justify-center px-0" : "gap-3 px-4"}
                  ${isActive
                    ? "bg-orange-50 text-orange-500"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                  }
                `}
              >
                <span className="min-w-[20px] flex justify-center">
                  <Icon
                    size={20}
                    className={isActive ? "text-orange-500" : "text-gray-400"}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                </span>
                <span
                  className={`
                    whitespace-nowrap overflow-hidden transition-all duration-300
                    ${collapsed ? "w-0 opacity-0" : "w-auto opacity-100"}
                  `}
                >
                  {label}
                </span>
              </button>

              {/* Tooltip saat collapsed */}
              {collapsed && (
                <div className="
                  absolute left-full top-1/2 -translate-y-1/2 ml-3
                  bg-gray-800 text-white text-xs font-medium
                  px-2.5 py-1.5 rounded-lg whitespace-nowrap
                  opacity-0 group-hover:opacity-100 pointer-events-none
                  transition-opacity duration-200 z-50 shadow-lg
                ">
                  {label}
                  <span className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-800" />
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* CTA Button */}
      <div className="mt-4">
        {collapsed ? (
          <div className="relative group flex justify-center">
            <button className="
              w-11 h-11 flex items-center justify-center
              bg-orange-500 hover:bg-orange-600 active:bg-orange-700
              text-white rounded-xl
              transition-all duration-200
              shadow-md shadow-orange-200
              hover:shadow-lg hover:shadow-orange-300
              cursor-pointer
            ">
              <Plus size={18} />
            </button>
            <div className="
              absolute left-full top-1/2 -translate-y-1/2 ml-3
              bg-gray-800 text-white text-xs font-medium
              px-2.5 py-1.5 rounded-lg whitespace-nowrap
              opacity-0 group-hover:opacity-100 pointer-events-none
              transition-opacity duration-200 z-50 shadow-lg
            ">
              Buat Acara Baru
              <span className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-800" />
            </div>
          </div>
        ) : (
          <button className="
            w-full flex items-center justify-center gap-2
            bg-orange-500 hover:bg-orange-600 active:bg-orange-700
            text-white text-sm font-semibold
            py-3.5 rounded-xl
            transition-all duration-200
            shadow-md shadow-orange-200
            hover:shadow-lg hover:shadow-orange-300
            cursor-pointer
          ">
            <Plus size={18} />
            <span>Buat Acara Baru</span>
          </button>
        )}
      </div>
    </aside>
  );
}