"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Settings, Users, Mail, BookOpen, Plus } from "lucide-react";
import { useNav, navItems } from "./NavContext";
import type { LucideIcon } from "lucide-react";

// ── Logo Icon ──────────────────────────────────────────
const LogoIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {/* Kalender (OurBigDay) */}
    <rect x="3" y="4" width="18" height="16" rx="3" />
    <path d="M16 2v4" />
    <path d="M8 2v4" />
    <path d="M3 9h18" />
    
    {/* Hari Spesial (Tanda Hati) */}
    <path d="M12 18.5s-5-2.7-5-5.7c0-1.5 1-2.5 2.5-2.5 1 0 1.8.6 2.5 1.5.7-.9 1.5-1.5 2.5-1.5 1.5 0 2.5 1 2.5 2.5 0 3-5 5.7-5 5.7z" fill="white" />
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
  const { collapsed } = useNav();
  const pathname = usePathname();

  // Determine active item based on current URL
  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <aside
      className={`
        h-full bg-white border-r border-gray-100 flex flex-col py-6 shadow-sm overflow-y-auto
        transition-all duration-300 ease-in-out shrink-0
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
          OURBIGDAY
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map(({ id, label, href }) => {
          const Icon = iconMap[id];
          const active = isActive(href);
          return (
            <div key={id} className="relative group">
              <Link
                href={href}
                className={`
                  flex items-center py-3 rounded-xl text-sm font-medium
                  transition-all duration-200 w-full
                  ${collapsed ? "justify-center px-0" : "gap-3 px-4"}
                  ${active
                    ? "bg-orange-50 text-orange-500"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                  }
                `}
              >
                <span className="min-w-[20px] flex justify-center">
                  <Icon
                    size={20}
                    className={active ? "text-orange-500" : "text-gray-400"}
                    strokeWidth={active ? 2.5 : 2}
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
              </Link>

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
            <Link href="/create-event" className="
              w-11 h-11 flex items-center justify-center
              bg-orange-500 hover:bg-orange-600 active:bg-orange-700
              text-white rounded-xl
              transition-all duration-200
              shadow-md shadow-orange-200
              hover:shadow-lg hover:shadow-orange-300
              cursor-pointer
            ">
              <Plus size={18} />
            </Link>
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
          <Link href="/create-event" className="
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
          </Link>
        )}
      </div>
    </aside>
  );
}