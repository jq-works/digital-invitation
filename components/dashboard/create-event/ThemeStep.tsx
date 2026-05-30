"use client";

import { useState } from "react";

interface Theme {
  id: string;
  name: string;
  author: string;
  isPremium: boolean;
  previewBg: string;
  accentColor: string;
}

interface ThemeStepProps {
  selectedThemeId: string;
  onChange: (themeId: string) => void;
}

const THEMES: Theme[] = [
  { id: "minimal-purple", name: "Minimal Leafy Purple", author: "OurBigDay", isPremium: false, previewBg: "from-purple-100 to-pink-100", accentColor: "text-purple-500" },
  { id: "plain-white", name: "Plain White", author: "OurBigDay", isPremium: false, previewBg: "from-gray-50 to-white", accentColor: "text-gray-600" },
  { id: "minimal-green", name: "Minimal Leafy Green", author: "OurBigDay", isPremium: false, previewBg: "from-green-100 to-emerald-50", accentColor: "text-emerald-600" },
  { id: "vintage-elegance", name: "Vintage Elegance", author: "OurBigDay", isPremium: false, previewBg: "from-amber-50 to-yellow-100", accentColor: "text-amber-700" },
  { id: "romantic-sketch", name: "Romantic Sketch", author: "OurBigDay", isPremium: true, previewBg: "from-rose-100 to-pink-200", accentColor: "text-rose-500" },
  { id: "royal-blue", name: "Royal Blue", author: "OurBigDay", isPremium: true, previewBg: "from-blue-800 to-blue-950", accentColor: "text-blue-300" },
  { id: "dark-floral", name: "Dark Floral", author: "OurBigDay", isPremium: true, previewBg: "from-gray-900 to-slate-800", accentColor: "text-gray-300" },
  { id: "golden-luxury", name: "Golden Luxury", author: "OurBigDay", isPremium: true, previewBg: "from-yellow-600 to-amber-800", accentColor: "text-yellow-200" },
];

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const LockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

function ThemePreviewCard({ theme, isSelected, onSelect }: { theme: Theme; isSelected: boolean; onSelect: () => void }) {
  return (
    <div
      onClick={onSelect}
      className={["relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-200 group border-2", isSelected ? "border-orange-500 shadow-lg shadow-orange-100" : "border-transparent hover:border-gray-200 hover:shadow-md"].join(" ")}
    >
      {/* Preview area */}
      <div className={["w-full h-44 bg-gradient-to-br flex items-end justify-start p-3", theme.previewBg].join(" ")}>
        {/* Mock phone mockup visual */}
        <div className="w-16 h-24 bg-white/90 rounded-xl shadow-lg flex flex-col items-center justify-center gap-1 border border-white/50">
          <div className={["text-[8px] font-bold text-center leading-tight", theme.accentColor].join(" ")}>
            The Event<br />of<br />{"{Nama}"}
          </div>
        </div>
      </div>

      {/* Selected overlay */}
      {isSelected && (
        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center shadow-md">
          <CheckIcon />
        </div>
      )}

      {/* Premium badge */}
      {theme.isPremium && (
        <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-gray-900/70 text-white text-[10px] font-bold backdrop-blur-sm">
          <LockIcon /> PREMIUM
        </div>
      )}

      {/* Info */}
      <div className="p-3 bg-white">
        <p className="text-sm font-semibold text-gray-800 truncate">{theme.name}</p>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-gray-400">by {theme.author}</span>
          {!theme.isPremium ? (
            <span className="text-[11px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">GRATIS</span>
          ) : (
            <span className="text-[11px] font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">PREMIUM</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ThemeStep({ selectedThemeId, onChange }: ThemeStepProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | "free" | "premium">("all");

  const filteredThemes = THEMES.filter((t) => {
    if (activeFilter === "free") return !t.isPremium;
    if (activeFilter === "premium") return t.isPremium;
    return true;
  });

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Pilih Tema</h2>
        <p className="text-gray-400 mt-2 text-sm max-w-lg">
          Berbagai pilihan tema sudah kami sediakan secara gratis. Masih belum sesuai? Kami menyediakan berbagai tema premium setelah akun kamu aktif.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
        {([["all", "Semua"], ["free", "Gratis"], ["premium", "Premium"]] as const).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setActiveFilter(key)}
            className={["px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer", activeFilter === key ? "bg-white text-orange-500 shadow-sm" : "text-gray-500 hover:text-gray-700"].join(" ")}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Theme grid */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredThemes.map((theme) => (
          <ThemePreviewCard
            key={theme.id}
            theme={theme}
            isSelected={selectedThemeId === theme.id}
            onSelect={() => onChange(theme.id)}
          />
        ))}
      </div>
    </div>
  );
}
