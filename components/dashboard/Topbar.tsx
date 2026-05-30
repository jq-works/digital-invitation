"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  PanelLeft, Globe, Copy, Check, ExternalLink,
  ChevronDown, LogOut, User, Home,
} from "lucide-react";
import { useNav, navItems } from "./NavContext";

export default function Topbar() {
  const { collapsed, toggleCollapsed } = useNav();
  const pathname = usePathname();
  const [published, setPublished] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const invitationUrl = "ourbigday.id/undangan/budi-sinta-2025";

  const currentNav = navItems.find((n) => {
    if (n.href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(n.href);
  });
  const breadcrumb = currentNav?.breadcrumb;

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://${invitationUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="flex flex-col">

      {/* ── Main TopBar ── */}
      <header className="h-14 bg-white border-b border-gray-100 flex items-center justify-between px-4 shadow-sm">

        {/* ── Left: Toggle + Publish + URL ── */}
        <div className="flex items-center gap-3">

          {/* Sidebar Toggle */}
          <button
            onClick={toggleCollapsed}
            title={collapsed ? "Buka sidebar" : "Tutup sidebar"}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-orange-500 hover:bg-orange-50 transition-all duration-200 cursor-pointer"
          >
            <PanelLeft size={18} />
          </button>

          {/* Divider */}
          <div className="w-px h-5 bg-gray-200" />

          {/* Publish Toggle */}
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5">
            <span className={`text-xs font-semibold transition-colors duration-200 ${published ? "text-emerald-600" : "text-gray-400"}`}>
              {published ? "Published" : "Draft"}
            </span>
            <button
              onClick={() => setPublished(!published)}
              className={`relative rounded-full transition-all duration-300 cursor-pointer focus:outline-none ${published ? "bg-emerald-500 shadow-md shadow-emerald-200" : "bg-gray-300"}`}
              style={{ minWidth: "36px", width: "36px", height: "20px" }}
              aria-label="Toggle publish"
            >
              <span className={`absolute top-0.5 left-0.5 w-[16px] h-[16px] bg-white rounded-full shadow-sm transition-transform duration-300 ease-in-out ${published ? "translate-x-[16px]" : "translate-x-0"}`} />
            </button>
          </div>

          {/* Invitation URL */}
          <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 max-w-xs">
            <Globe size={14} className="text-gray-400 shrink-0" />
            <span className="text-xs text-gray-500 font-medium truncate max-w-[180px]">
              {invitationUrl}
            </span>
            <a
              href={`https://${invitationUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-orange-500 transition-colors duration-150 ml-0.5 shrink-0"
              title="Buka website"
            >
              <ExternalLink size={13} />
            </a>
            <button
              onClick={handleCopy}
              className={`transition-all duration-200 cursor-pointer shrink-0 ${copied ? "text-emerald-500" : "text-gray-400 hover:text-orange-500"}`}
              title="Salin URL"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        {/* ── Right: Profile Dropdown ── */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2.5 pl-1 pr-3 py-1.5 rounded-xl hover:bg-gray-50 transition-all duration-200 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-xs font-bold shadow-sm shadow-orange-200 select-none">
              BS
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-xs font-semibold text-gray-800 leading-tight">Budi Santoso</p>
              <p className="text-[10px] text-gray-400 leading-tight">Admin</p>
            </div>
            <ChevronDown
              size={14}
              className={`text-gray-400 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : "rotate-0"}`}
            />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl shadow-gray-200/60 py-1.5 z-50">
              <div className="px-4 py-2.5 border-b border-gray-100 mb-1">
                <p className="text-xs font-semibold text-gray-800">Budi Santoso</p>
                <p className="text-[11px] text-gray-400 mt-0.5">budi@ourbigday.id</p>
              </div>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-800 transition-colors duration-150 cursor-pointer">
                <User size={15} className="text-gray-400" />
                Edit Profil
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors duration-150 cursor-pointer rounded-b-2xl">
                <LogOut size={15} />
                Keluar
              </button>
            </div>
          )}
        </div>

      </header>

      {/* ── Breadcrumb Sub-bar (hanya tampil di luar halaman Home) ── */}
      {breadcrumb && (
        <div className="h-10 bg-white border-b border-gray-100 flex items-center px-5 gap-2">
          <Home size={15} className="text-orange-500" />
          <span className="text-gray-300 font-light text-sm">/</span>
          <span className="text-sm font-medium text-gray-500">{breadcrumb}</span>
        </div>
      )}

    </div>
  );
}