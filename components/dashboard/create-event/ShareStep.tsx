"use client";

import { useState } from "react";

interface ShareStepData {
  subdomain: string;
  publishOption: "now" | "later";
  customDomain: string;
  useCustomDomain: boolean;
}

interface ShareStepProps {
  data: ShareStepData;
  onChange: (data: Partial<ShareStepData>) => void;
}

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);
const GlobeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

export default function ShareStep({ data, onChange }: ShareStepProps) {
  const [isCheckingDomain, setIsCheckingDomain] = useState(false);

  const handleCheckDomain = async () => {
    setIsCheckingDomain(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsCheckingDomain(false);
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Website Sudah Siap</h2>
        <p className="text-gray-400 mt-2 text-sm">
          Pilih alamat yang diinginkan dan pastinya juga mudah diingat.
        </p>
      </div>

      <div className="w-full flex flex-col gap-6">
        {/* Subdomain + Custom domain */}
        <div className="flex flex-col gap-3">
          <label className="text-sm font-semibold text-gray-700">Alamat Website</label>

          {/* Subdomain input */}
          <div className="flex items-center gap-0 rounded-xl border border-gray-200 overflow-hidden focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100 transition-all duration-200 bg-white">
            <input
              type="text"
              placeholder="nama-acara-kamu"
              value={data.subdomain}
              onChange={(e) => onChange({ subdomain: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })}
              className="flex-1 px-4 py-3 text-sm font-medium text-gray-800 placeholder:text-gray-400 outline-none bg-transparent"
            />
            <div className="px-4 py-3 bg-gray-50 border-l border-gray-200 text-sm font-semibold text-gray-500 whitespace-nowrap">
              .ourbigday.id
            </div>
          </div>
          <p className="text-xs text-gray-400">Buat nama domain yang unik.</p>

          {/* Custom domain toggle */}
          <div className="flex items-center gap-3 pt-1">
            <button
              onClick={() => onChange({ useCustomDomain: !data.useCustomDomain })}
              className={["w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0", data.useCustomDomain ? "bg-orange-500 border-orange-500 text-white" : "border-gray-300 bg-white"].join(" ")}
            >
              {data.useCustomDomain && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>}
            </button>
            <span className="text-sm font-medium text-gray-700">Custom Domain (.com)</span>
            <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">Rp 200k</span>
          </div>

          {/* Custom domain input */}
          {data.useCustomDomain && (
            <div className="flex items-center gap-0 rounded-xl border border-gray-200 overflow-hidden focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100 transition-all duration-200 bg-white">
              <div className="px-3 py-3 text-gray-400">
                <GlobeIcon />
              </div>
              <input
                type="text"
                placeholder="domain.com"
                value={data.customDomain}
                onChange={(e) => onChange({ customDomain: e.target.value })}
                className="flex-1 py-3 text-sm font-medium text-gray-800 placeholder:text-gray-400 outline-none bg-transparent"
              />
              <button
                onClick={handleCheckDomain}
                disabled={isCheckingDomain}
                className="px-4 py-3 bg-gray-50 border-l border-gray-200 text-sm font-semibold text-orange-500 hover:bg-orange-50 transition-colors duration-150 cursor-pointer disabled:opacity-50"
              >
                {isCheckingDomain ? "Cek..." : "Cek"}
              </button>
            </div>
          )}
        </div>

        {/* Publish option */}
        <div className="flex flex-col gap-3">
          <label className="text-sm font-semibold text-gray-700">Publikasikan Kapan?</label>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                key: "now" as const,
                icon: <CheckIcon />,
                title: "Publikasikan Sekarang",
                desc: 'Website akan langsung aktif dan dapat dilihat',
              },
              {
                key: "later" as const,
                icon: <ClockIcon />,
                title: "Publikasikan Nanti",
                desc: 'Menampilkan halaman "Coming Soon"',
              },
            ].map((option) => (
              <button
                key={option.key}
                onClick={() => onChange({ publishOption: option.key })}
                className={[
                  "flex items-start gap-3 p-4 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer",
                  data.publishOption === option.key
                    ? "border-orange-500 bg-orange-50/50 shadow-sm"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50",
                ].join(" ")}
              >
                <span className={data.publishOption === option.key ? "text-orange-500" : "text-gray-400"}>
                  {option.icon}
                </span>
                <div>
                  <p className={["text-sm font-bold", data.publishOption === option.key ? "text-gray-900" : "text-gray-700"].join(" ")}>
                    {option.title}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{option.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Preview URL */}
        {data.subdomain && (
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-50 border border-gray-200">
            <GlobeIcon />
            <span className="text-sm text-gray-600 font-medium">
              URL Undanganmu:{" "}
              <span className="text-orange-500 font-semibold">
                {data.subdomain}.ourbigday.id
              </span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
