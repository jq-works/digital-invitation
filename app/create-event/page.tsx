"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ChevronLeft, ChevronRight, ChevronDown,
  Calendar, User, LogOut, List, Plus
} from "lucide-react";
import StepIndicator from "@/components/ui/StepIndicator";
import StartStep from "@/components/dashboard/create-event/StartStep";
import PartnerStep from "@/components/dashboard/create-event/PartnerStep";
import EventStep from "@/components/dashboard/create-event/EventStep";
import ThemeStep from "@/components/dashboard/create-event/ThemeStep";
import ShareStep from "@/components/dashboard/create-event/ShareStep";
import PackageStep from "@/components/dashboard/create-event/PackageStep";
import Button from "@/components/ui/Button";

// ── Types ──────────────────────────────────────────────────────────
interface WizardData {
  title: string;
  eventDate: string;
  partners: Array<{
    id: number;
    name: string;
    email: string;
    phone: string;
    role: "admin" | "editor";
    isOwner?: boolean;
    avatarInitials: string;
  }>;
  eventDays: Array<{
    id: number;
    date: string;
    sameLocation: boolean;
    sessions: Array<{
      id: number;
      name: string;
      startTime: string;
      endTime: string;
      location: string;
      isMainEvent: boolean;
      isVisible: boolean;
    }>;
  }>;
  selectedThemeId: string;
  share: {
    subdomain: string;
    publishOption: "now" | "later";
    customDomain: string;
    useCustomDomain: boolean;
  };
  selectedPackageId: string;
}

// ── Constants ──────────────────────────────────────────────────────
const STEPS = [
  { key: "start", label: "Mulai" },
  { key: "partner", label: "Partner" },
  { key: "event", label: "Acara" },
  { key: "theme", label: "Tema" },
  { key: "share", label: "Bagikan" },
  { key: "package", label: "Paket" },
];

const getInitialData = (): WizardData => ({
  title: "",
  eventDate: "",
  partners: [
    {
      id: 1,
      name: "Pengguna OurBigDay",
      email: "user@ourbigday.id",
      phone: "",
      role: "admin",
      isOwner: true,
      avatarInitials: "PO",
    },
  ],
  eventDays: [
    {
      id: 1,
      date: new Date().toISOString().split("T")[0],
      sameLocation: false,
      sessions: [
        {
          id: 1,
          name: "Acara Utama",
          startTime: "10:00",
          endTime: "",
          location: "",
          isMainEvent: true,
          isVisible: true,
        },
      ],
    },
  ],
  selectedThemeId: "minimal-purple",
  share: {
    subdomain: "",
    publishOption: "now",
    customDomain: "",
    useCustomDomain: false,
  },
  selectedPackageId: "starter",
});

export default function CreateEventPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [wizardData, setWizardData] = useState<WizardData>(getInitialData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Dropdown states
  const [eventDropdownOpen, setEventDropdownOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);

  const eventDropdownRef = useRef<HTMLDivElement>(null);
  const accountDropdownRef = useRef<HTMLDivElement>(null);

  const totalSteps = STEPS.length;
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  // ── Click Outside Dropdowns ──────────────────────────────────────
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (eventDropdownRef.current && !eventDropdownRef.current.contains(target)) {
        setEventDropdownOpen(false);
      }
      if (accountDropdownRef.current && !accountDropdownRef.current.contains(target)) {
        setAccountDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // ── Validation per step ────────────────────────────────────────
  const canProceed = (): boolean => {
    switch (currentStep) {
      case 0: return wizardData.title.trim().length > 0;
      case 4: return wizardData.share.subdomain.trim().length > 0;
      default: return true;
    }
  };

  // ── Navigation ─────────────────────────────────────────────────
  const handleNext = async () => {
    if (!canProceed()) return;
    if (isLastStep) {
      await handleSubmit();
      return;
    }
    setCurrentStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    if (isFirstStep) return;
    setCurrentStep((s) => s - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    router.push("/dashboard");
  };

  // ── Data updaters ──────────────────────────────────────────────
  const updateWizard = (partial: Partial<WizardData>) => {
    setWizardData((prev) => ({ ...prev, ...partial }));
  };

  // ── Step renderer ──────────────────────────────────────────────
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <StartStep
            data={{ title: wizardData.title, eventDate: wizardData.eventDate }}
            onChange={(d) => updateWizard(d)}
          />
        );
      case 1:
        return (
          <PartnerStep
            partners={wizardData.partners}
            onChange={(partners) => updateWizard({ partners })}
          />
        );
      case 2:
        return (
          <EventStep
            eventDays={wizardData.eventDays}
            onChange={(eventDays) => updateWizard({ eventDays })}
          />
        );
      case 3:
        return (
          <ThemeStep
            selectedThemeId={wizardData.selectedThemeId}
            onChange={(selectedThemeId) => updateWizard({ selectedThemeId })}
          />
        );
      case 4:
        return (
          <ShareStep
            data={wizardData.share}
            onChange={(d) => updateWizard({ share: { ...wizardData.share, ...d } })}
          />
        );
      case 5:
        return (
          <PackageStep
            selectedPackageId={wizardData.selectedPackageId}
            onChange={(selectedPackageId) => updateWizard({ selectedPackageId })}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-orange-50/40 via-gray-50 to-orange-50/30 flex flex-col relative overflow-hidden">
      
      {/* Decorative Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-br from-orange-200/40 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-[-15%] right-[-10%] w-[60%] h-[60%] bg-gradient-to-tr from-orange-100/40 to-transparent rounded-full blur-3xl" />
      </div>

      {/* ── Topbar (No Sidebar, Simplified Event & Account options) ── */}
      <header className="h-16 bg-white border-b border-gray-100 shadow-sm flex items-center justify-between px-6 z-50 shrink-0">
        
        {/* Left: Brand Logo & Title */}
        <Link href="/dashboard" className="flex items-center gap-3 group transition-transform duration-200 active:scale-95">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-md shadow-orange-200 group-hover:bg-orange-600 transition-colors duration-150">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="16" rx="3" />
              <path d="M16 2v4" />
              <path d="M8 2v4" />
              <path d="M3 9h18" />
              <path d="M12 18.5s-5-2.7-5-5.7c0-1.5 1-2.5 2.5-2.5 1 0 1.8.6 2.5 1.5.7-.9 1.5-1.5 2.5-1.5 1.5 0 2.5 1 2.5 2.5 0 3-5 5.7-5 5.7z" fill="white" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-wide text-gray-900 group-hover:text-orange-500 transition-colors duration-150">
            OURBIGDAY
          </span>
        </Link>

        {/* Right: Dropdowns */}
        <div className="flex items-center gap-4">
          
          {/* Dropdown Acara (Event) */}
          <div className="relative" ref={eventDropdownRef}>
            <button
              onClick={() => setEventDropdownOpen(!eventDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 cursor-pointer"
            >
              <Calendar size={16} className="text-gray-400" />
              <span>Acara</span>
              <ChevronDown size={14} className={`text-gray-400 transition-transform duration-200 ${eventDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {eventDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-100 rounded-2xl shadow-xl shadow-gray-200/60 py-1.5 z-50">
                <Link
                  href="/dashboard"
                  onClick={() => setEventDropdownOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-800 transition-colors duration-150 cursor-pointer"
                >
                  <List size={15} className="text-gray-400" />
                  Daftar Acara Saya
                </Link>
                <button
                  onClick={() => {
                    setWizardData(getInitialData());
                    setCurrentStep(0);
                    setEventDropdownOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-orange-500 hover:bg-orange-50/50 transition-colors duration-150 cursor-pointer text-left"
                >
                  <Plus size={15} />
                  Buat Acara Baru
                </button>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="w-px h-5 bg-gray-200" />

          {/* Dropdown Akun (Account) */}
          <div className="relative" ref={accountDropdownRef}>
            <button
              onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
              className="flex items-center gap-2.5 pl-1 pr-3 py-1.5 rounded-xl hover:bg-gray-50 transition-all duration-200 cursor-pointer"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-xs font-bold shadow-sm shadow-orange-200 select-none">
                BS
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-semibold text-gray-800 leading-tight">Budi Santoso</p>
                <p className="text-[10px] text-gray-400 leading-tight">Admin</p>
              </div>
              <ChevronDown size={14} className={`text-gray-400 transition-transform duration-200 ${accountDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {accountDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-gray-100 rounded-2xl shadow-xl shadow-gray-200/60 py-1.5 z-50">
                <div className="px-4 py-2.5 border-b border-gray-100 mb-1">
                  <p className="text-xs font-semibold text-gray-800">Budi Santoso</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">budi@ourbigday.id</p>
                </div>
                <Link
                  href="/dashboard"
                  onClick={() => setAccountDropdownOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-800 transition-colors duration-150 cursor-pointer"
                >
                  <User size={15} className="text-gray-400" />
                  Edit Profil
                </Link>
                <Link
                  href="/login"
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors duration-150 cursor-pointer rounded-b-2xl"
                >
                  <LogOut size={15} />
                  Keluar
                </Link>
              </div>
            )}
          </div>

        </div>

      </header>

      {/* ── Main content (Event Wizard Card) ── */}
      <div className="flex-1 min-h-0 relative z-10 px-6 pt-6 pb-28 flex flex-col items-center justify-between">
        
        {/* Main Wizard Card */}
        <div 
          className="w-full bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col min-h-0 flex-1 overflow-hidden transition-all duration-300"
          style={{ maxWidth: "1320px", width: "100%" }}
        >
          
          {/* Step indicator area */}
          <div 
            className="border-b border-gray-100 bg-white shrink-0"
            style={{ padding: "24px 40px 20px" }}
          >
            <StepIndicator steps={STEPS} currentStep={currentStep} />
          </div>

          {/* Dynamic Step Content */}
          <div 
            className="flex-1 overflow-y-auto min-h-0 flex flex-col justify-start"
            style={{ padding: "32px 40px" }}
          >
            {renderStep()}
          </div>

        </div>

        {/* Separated Bottom Navigation Bar (Floating/Fixed on top of all elements) */}
        <div 
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full bg-white border-t border-x border-gray-100 shadow-2xl flex items-center gap-4 z-50 rounded-t-2xl"
          style={{ maxWidth: "1320px", padding: "16px 24px" }}
        >
          
          {/* Back button */}
          {!isFirstStep && (
            <button
              onClick={handleBack}
              title="Sebelumnya"
              className="w-12 h-12 flex items-center justify-center rounded-xl border border-gray-200 text-gray-500 bg-white hover:bg-gray-50 hover:border-gray-300 active:bg-gray-100 transition-all duration-200 cursor-pointer shrink-0"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          {/* Next / Submit button */}
          <Button
            loading={isSubmitting}
            disabled={!canProceed()}
            onClick={handleNext}
            icon={!isLastStep && !isSubmitting ? <ChevronRight size={18} /> : undefined}
            className={[
              "flex-1 py-3.5 text-base font-bold tracking-wide cursor-pointer rounded-xl transition-all duration-200 shadow-md shadow-orange-100 hover:shadow-lg hover:shadow-orange-200 flex items-center justify-center gap-2",
              !canProceed() ? "opacity-50 cursor-not-allowed" : "",
            ].join(" ")}
          >
            <span>{isLastStep ? "Selesai & Buat Acara" : "Lanjut"}</span>
          </Button>
        </div>

      </div>

    </div>
  );
}
