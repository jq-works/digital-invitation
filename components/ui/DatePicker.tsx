"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

// ── Constants ─────────────────────────────────────────────────────────────────
const MONTHS_ID = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];
const MONTHS_FULL_ID = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];
const DAYS_ID = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

// ── Helpers ───────────────────────────────────────────────────────────────────
function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}
function getYearRange(center: number) {
  const start = center - (center % 12);
  return Array.from({ length: 12 }, (_, i) => start + i);
}

// ── Types ─────────────────────────────────────────────────────────────────────
type View = "day" | "month" | "year";

interface DatePickerPopupProps {
  value: string;
  onChange: (dateStr: string) => void;
  onClose: () => void;
  anchorRect: DOMRect;
  /** Callback so parent can track the popup DOM node for outside-click detection */
  onPopupMount: (el: HTMLDivElement | null) => void;
}

// ── Popup ─────────────────────────────────────────────────────────────────────
function DatePickerPopup({ value, onChange, onClose, anchorRect, onPopupMount }: DatePickerPopupProps) {
  const today = new Date();
  const [view, setView] = useState<View>("day");
  const [viewYear, setViewYear] = useState(value ? +value.split("-")[0] : today.getFullYear());
  const [viewMonth, setViewMonth] = useState(value ? +value.split("-")[1] - 1 : today.getMonth());
  const [selDay, setSelDay] = useState(value ? +value.split("-")[2] : -1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  // ── Positioning ──────────────────────────────────────────────────────────
  const W = 256;
  const H_DAY = 280;
  const H_OTHER = 220;
  const GAP = 6;
  const popH = view === "day" ? H_DAY : H_OTHER;

  let top = anchorRect.bottom + GAP;
  let left = anchorRect.left;
  // Flip above if not enough space below
  if (top + popH > window.innerHeight - 8) top = anchorRect.top - popH - GAP;
  if (left + W > window.innerWidth - 8) left = window.innerWidth - W - 8;
  if (left < 8) left = 8;

  // ── Day view helpers ──────────────────────────────────────────────────────
  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
  const cells = Array(firstDay).fill(null).concat(
    Array.from({ length: daysInMonth }, (_, i) => i + 1)
  );

  const selectDay = (day: number) => {
    setSelDay(day);
    const m = String(viewMonth + 1).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    onChange(`${viewYear}-${m}-${d}`);
    onClose();
  };

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
    setSelDay(-1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
    setSelDay(-1);
  };

  // ── Year range ────────────────────────────────────────────────────────────
  const years = getYearRange(viewYear);

  const popup = (
    <div
      ref={onPopupMount}
      style={{ position: "fixed", top, left, width: W, zIndex: 9999 }}
      className="bg-white rounded-xl shadow-xl shadow-gray-200/70 border border-gray-100 overflow-hidden select-none"
      // Prevent mousedown from bubbling to the document listener
      onMouseDown={(e) => e.stopPropagation()}
    >
      {/* ── Header ───────────────────────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-between px-3 py-2">
        {/* Prev arrow — only in day view */}
        {view === "day" ? (
          <button onClick={prevMonth} className="w-6 h-6 rounded-lg flex items-center justify-center text-orange-100 hover:bg-orange-400/40 transition cursor-pointer">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
        ) : <div className="w-6" />}

        {/* Month + Year selector */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setView(view === "month" ? "day" : "month")}
            className="text-white text-xs font-bold px-1.5 py-0.5 rounded-md hover:bg-orange-400/40 transition cursor-pointer"
          >
            {MONTHS_FULL_ID[viewMonth]}
          </button>
          <button
            onClick={() => setView(view === "year" ? "day" : "year")}
            className="text-white text-xs font-bold px-1.5 py-0.5 rounded-md hover:bg-orange-400/40 transition cursor-pointer"
          >
            {viewYear}
          </button>
        </div>

        {/* Next arrow — only in day view */}
        {view === "day" ? (
          <button onClick={nextMonth} className="w-6 h-6 rounded-lg flex items-center justify-center text-orange-100 hover:bg-orange-400/40 transition cursor-pointer">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        ) : <div className="w-6" />}
      </div>

      {/* ── Day view ─────────────────────────────────────────────────────── */}
      {view === "day" && (
        <div className="p-2">
          {/* Day labels */}
          <div className="grid grid-cols-7 mb-1">
            {DAYS_ID.map(d => (
              <div key={d} className="text-center text-[9px] font-bold text-gray-400 py-0.5">{d}</div>
            ))}
          </div>
          {/* Cells */}
          <div className="grid grid-cols-7 gap-y-0.5">
            {cells.map((day, i) => (
              <div key={i} className="flex items-center justify-center">
                {day ? (
                  <button
                    onClick={() => selectDay(day)}
                    className={[
                      "w-7 h-7 rounded-lg text-[11px] font-semibold transition-all cursor-pointer",
                      day === selDay && viewMonth === (value ? +value.split("-")[1] - 1 : -1) && viewYear === (value ? +value.split("-")[0] : -1)
                        ? "bg-orange-500 text-white shadow-sm"
                        : day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear()
                          ? "bg-orange-50 text-orange-500 border border-orange-200"
                          : "text-gray-700 hover:bg-gray-100",
                    ].join(" ")}
                  >
                    {day}
                  </button>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Month view ───────────────────────────────────────────────────── */}
      {view === "month" && (
        <div className="grid grid-cols-4 gap-1 p-3">
          {MONTHS_ID.map((m, i) => (
            <button
              key={m}
              onClick={() => { setViewMonth(i); setView("day"); setSelDay(-1); }}
              className={[
                "py-2 rounded-lg text-[11px] font-semibold transition-all cursor-pointer",
                i === viewMonth ? "bg-orange-500 text-white shadow-sm" : "text-gray-700 hover:bg-gray-100",
              ].join(" ")}
            >
              {m}
            </button>
          ))}
        </div>
      )}

      {/* ── Year view ────────────────────────────────────────────────────── */}
      {view === "year" && (
        <div>
          <div className="flex items-center justify-between px-3 py-1.5 border-b border-gray-100">
            <button onClick={() => setViewYear(y => y - 12)} className="text-gray-400 hover:text-gray-700 transition cursor-pointer">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <span className="text-[10px] font-bold text-gray-500">{years[0]}–{years[11]}</span>
            <button onClick={() => setViewYear(y => y + 12)} className="text-gray-400 hover:text-gray-700 transition cursor-pointer">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
          <div className="grid grid-cols-4 gap-1 p-3">
            {years.map(y => (
              <button
                key={y}
                onClick={() => { setViewYear(y); setView("day"); setSelDay(-1); }}
                className={[
                  "py-2 rounded-lg text-[11px] font-semibold transition-all cursor-pointer",
                  y === viewYear ? "bg-orange-500 text-white shadow-sm" : "text-gray-700 hover:bg-gray-100",
                ].join(" ")}
              >
                {y}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <div className="border-t border-gray-100 px-3 py-2 flex justify-between items-center">
        <button
          onClick={() => { onChange(""); onClose(); }}
          className="text-[10px] font-semibold text-gray-400 hover:text-gray-600 transition cursor-pointer"
        >
          Kosongkan
        </button>
        <button
          onClick={onClose}
          className="px-2.5 py-1 rounded-lg bg-gray-100 text-[10px] font-semibold text-gray-600 hover:bg-gray-200 transition cursor-pointer"
        >
          Tutup
        </button>
      </div>
    </div>
  );

  return createPortal(popup, document.body);
}

// ── Public Component ──────────────────────────────────────────────────────────
interface DatePickerProps {
  value: string;                          // "YYYY-MM-DD" or ""
  onChange: (dateStr: string) => void;
  placeholder?: string;
  label?: string;
  hint?: string;
  className?: string;
}

function formatDisplay(dateStr: string): string {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}

export default function DatePicker({
  value,
  onChange,
  placeholder = "Pilih tanggal...",
  label,
  hint,
  className = "",
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);
  const [btn, setBtn] = useState<HTMLButtonElement | null>(null);
  // Track the portaled popup DOM node so we can exclude it from outside-click detection
  const [popupEl, setPopupEl] = useState<HTMLDivElement | null>(null);

  const toggle = () => {
    if (!open && btn) setAnchorRect(btn.getBoundingClientRect());
    setOpen(v => !v);
  };

  // Close on outside click — but NOT when clicking inside the portaled popup
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      const insideBtn = btn?.contains(target) ?? false;
      const insidePopup = popupEl?.contains(target) ?? false;
      if (!insideBtn && !insidePopup) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, btn, popupEl]);

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      )}
      <button
        ref={setBtn}
        type="button"
        onClick={toggle}
        className={[
          "w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-medium text-left transition-all duration-200 cursor-pointer bg-white",
          open
            ? "border-orange-400 ring-2 ring-orange-100"
            : "border-gray-200 hover:border-gray-300",
          value ? "text-gray-800" : "text-gray-400",
        ].join(" ")}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          className={value ? "text-orange-500 shrink-0" : "text-gray-400 shrink-0"}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <span className="flex-1 truncate">{value ? formatDisplay(value) : placeholder}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
          className={`text-gray-400 transition-transform duration-200 shrink-0 ${open ? "rotate-180" : ""}`}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}

      {open && anchorRect && (
        <DatePickerPopup
          value={value}
          onChange={onChange}
          onClose={() => setOpen(false)}
          anchorRect={anchorRect}
          onPopupMount={setPopupEl}
        />
      )}
    </div>
  );
}
