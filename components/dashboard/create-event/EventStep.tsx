"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import DatePicker from "@/components/ui/DatePicker";

// ── Types ──────────────────────────────────────────────────────────
interface EventSession {
  id: number;
  name: string;
  startTime: string;
  endTime: string;
  location: string;
  isMainEvent: boolean;
  isVisible: boolean;
}

interface EventDay {
  id: number;
  date: string;
  sameLocation: boolean;
  sessions: EventSession[];
}

interface EventStepProps {
  eventDays: EventDay[];
  onChange: (days: EventDay[]) => void;
}

// ── Icons ──────────────────────────────────────────────────────────
const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
const EditIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const TrashIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);
const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);
const MapPinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
  </svg>
);
const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="#f97316" stroke="#f97316" strokeWidth="1">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const EMPTY_SESSION: Omit<EventSession, "id"> = {
  name: "", startTime: "10:00", endTime: "", location: "", isMainEvent: false, isVisible: true,
};

function formatDateDisplay(dateStr: string) {
  if (!dateStr) return "—";
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

export default function EventStep({ eventDays, onChange }: EventStepProps) {
  const [sessionModal, setSessionModal] = useState<{ dayId: number; sessionId?: number } | null>(null);
  const [sessionForm, setSessionForm] = useState(EMPTY_SESSION);
  const [datePickerDayId, setDatePickerDayId] = useState<number | null>(null);

  const openAddSession = (dayId: number) => {
    setSessionModal({ dayId });
    setSessionForm(EMPTY_SESSION);
  };

  const openEditSession = (dayId: number, session: EventSession) => {
    setSessionModal({ dayId, sessionId: session.id });
    setSessionForm({ name: session.name, startTime: session.startTime, endTime: session.endTime, location: session.location, isMainEvent: session.isMainEvent, isVisible: session.isVisible });
  };

  const saveSession = () => {
    if (!sessionForm.name.trim() || !sessionModal) return;
    onChange(eventDays.map((day) => {
      if (day.id !== sessionModal.dayId) return day;
      if (sessionModal.sessionId) {
        return { ...day, sessions: day.sessions.map((s) => s.id === sessionModal.sessionId ? { ...s, ...sessionForm } : s) };
      }
      return { ...day, sessions: [...day.sessions, { id: Date.now(), ...sessionForm }] };
    }));
    setSessionModal(null);
  };

  const deleteSession = (dayId: number, sessionId: number) => {
    onChange(eventDays.map((day) =>
      day.id === dayId ? { ...day, sessions: day.sessions.filter((s) => s.id !== sessionId) } : day
    ));
  };

  const deleteDay = (dayId: number) => {
    onChange(eventDays.filter((d) => d.id !== dayId));
  };

  const updateDayDate = (dayId: number, date: string) => {
    onChange(eventDays.map((d) => d.id === dayId ? { ...d, date } : d));
  };

  const addDay = () => {
    const newDay: EventDay = { id: Date.now(), date: "", sameLocation: false, sessions: [] };
    onChange([...eventDays, newDay]);
  };

  const toggleSameLocation = (dayId: number) => {
    onChange(eventDays.map((d) => d.id === dayId ? { ...d, sameLocation: !d.sameLocation } : d));
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Tentukan Rangkaian Acara</h2>
        <p className="text-gray-400 mt-2 text-sm">
          Informasi ini akan sangat membantu tamu. Jika masih belum pasti nanti masih bisa diubah kok.
        </p>
      </div>

      {/* Days */}
      <div className="w-full flex flex-col gap-6">
        {eventDays.map((day) => (
          <div key={day.id} className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm bg-white">
            {/* Day header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 bg-gray-50/60">
              <span className={`text-sm font-bold ${day.date ? "text-gray-800" : "text-orange-400"}`}>
                {day.date ? formatDateDisplay(day.date) : "Tanggal belum dipilih"}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setDatePickerDayId(day.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-white transition-all duration-150 cursor-pointer"
                >
                  <EditIcon /> Ubah Tanggal
                </button>
                {eventDays.length > 1 && (
                  <button
                    onClick={() => deleteDay(day.id)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-red-50 border border-red-200 text-red-500 hover:bg-red-100 transition-all duration-150 cursor-pointer"
                  >
                    <TrashIcon />
                  </button>
                )}
              </div>
            </div>

            {/* Sessions */}
            <div className="p-4 flex flex-col gap-3">
              {day.sessions.map((session) => (
                <div
                  key={session.id}
                  className={[
                    "rounded-xl border p-4 flex flex-col gap-2.5",
                    session.isMainEvent ? "border-orange-300 bg-orange-50/30" : "border-gray-200 bg-white",
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1">
                      {session.isMainEvent && (
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <StarIcon />
                          <span className="text-[11px] font-semibold text-orange-500">Acara Utama</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm font-bold text-gray-800">{session.name}</span>
                        <span className={["inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold", session.isVisible ? "bg-emerald-50 text-emerald-600 border border-emerald-200" : "bg-gray-100 text-gray-500 border border-gray-200"].join(" ")}>
                          {session.isVisible ? "Ditampilkan" : "Disembunyikan"}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => openEditSession(day.id, session)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 shrink-0 transition-all duration-150 cursor-pointer"
                    >
                      <EditIcon /> Ubah
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <ClockIcon />
                    <span>{session.startTime} - {session.endTime || "end"} WIB</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <MapPinIcon />
                    <span className={session.location ? "text-gray-500" : "text-orange-400 font-medium"}>
                      {session.location || "Lokasi belum ditentukan"}
                    </span>
                  </div>
                </div>
              ))}

              {/* Add session */}
              <button
                onClick={() => openAddSession(day.id)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-orange-300 text-orange-500 text-sm font-semibold hover:bg-orange-50 transition-all duration-200 cursor-pointer w-fit"
              >
                <PlusIcon /> Tambah Acara
              </button>
            </div>

            {/* Same location toggle */}
            <div className="px-5 py-3.5 border-t border-gray-100 bg-gray-50/40 flex items-center gap-3">
              <button
                onClick={() => toggleSameLocation(day.id)}
                className={["w-10 h-6 rounded-full transition-all duration-300 relative shrink-0 cursor-pointer", day.sameLocation ? "bg-orange-500" : "bg-gray-300"].join(" ")}
              >
                <span className={["absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300", day.sameLocation ? "translate-x-[18px] left-0" : "translate-x-0 left-0.5"].join(" ")} />
              </button>
              <div>
                <p className="text-xs font-semibold text-gray-700">Lokasi sama dalam satu hari</p>
                <p className="text-[11px] text-gray-400">Jika lokasi berbeda, maka perlu memasukkan detil lokasi di tiap rangkaian acara.</p>
              </div>
            </div>
          </div>
        ))}

        {/* Add day button */}
        <button
          onClick={addDay}
          className="flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-dashed border-orange-300 text-orange-500 text-sm font-semibold hover:bg-orange-50 transition-all duration-200 cursor-pointer w-fit"
        >
          <PlusIcon /> Tambah Hari
        </button>
      </div>

      {/* Session Modal */}
      <Modal
        isOpen={!!sessionModal}
        onClose={() => setSessionModal(null)}
        title={sessionModal?.sessionId ? "Ubah Acara" : "Tambah Acara"}
      >
        <div className="flex flex-col gap-4">
          <Input label="Nama Acara" placeholder="Contoh: Akad Nikah" value={sessionForm.name} onChange={(e) => setSessionForm((f) => ({ ...f, name: e.target.value }))} />
          <div className="flex gap-3">
            <Input label="Waktu Mulai" type="time" value={sessionForm.startTime} onChange={(e) => setSessionForm((f) => ({ ...f, startTime: e.target.value }))} />
            <Input label="Waktu Selesai" type="time" value={sessionForm.endTime} onChange={(e) => setSessionForm((f) => ({ ...f, endTime: e.target.value }))} />
          </div>
          <Input label="Lokasi" placeholder="Nama gedung / alamat" value={sessionForm.location} onChange={(e) => setSessionForm((f) => ({ ...f, location: e.target.value }))} />

          {/* Toggles */}
          <div className="flex flex-col gap-3 pt-1">
            {[
              { key: "isMainEvent", label: "Tandai sebagai Acara Utama" },
              { key: "isVisible", label: "Tampilkan di undangan" },
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between py-2 px-3.5 rounded-xl bg-gray-50 border border-gray-100">
                <span className="text-sm font-medium text-gray-700">{label}</span>
                <button
                  onClick={() => setSessionForm((f) => ({ ...f, [key]: !f[key as keyof typeof f] }))}
                  className={["w-10 h-6 rounded-full transition-all duration-300 relative cursor-pointer", sessionForm[key as keyof typeof sessionForm] ? "bg-orange-500" : "bg-gray-300"].join(" ")}
                >
                  <span className={["absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300", sessionForm[key as keyof typeof sessionForm] ? "translate-x-[18px] left-0" : "translate-x-0 left-0.5"].join(" ")} />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-3 pt-1">
            <Button variant="outline" onClick={() => setSessionModal(null)} className="flex-1">Batal</Button>
            <Button onClick={saveSession} className="flex-1">Simpan</Button>
          </div>
        </div>
      </Modal>

      {/* Date Picker Modal */}
      <Modal
        isOpen={datePickerDayId !== null}
        onClose={() => setDatePickerDayId(null)}
        title="Pilih Tanggal Acara"
      >
        <div className="flex flex-col gap-5">
          <DatePicker
            label="Tanggal"
            value={eventDays.find((d) => d.id === datePickerDayId)?.date ?? ""}
            onChange={(date) => {
              if (datePickerDayId !== null) updateDayDate(datePickerDayId, date);
            }}
            placeholder="Pilih tanggal acara..."
          />
          <div className="flex gap-3 pt-1">
            <Button variant="outline" onClick={() => setDatePickerDayId(null)} className="flex-1">Batal</Button>
            <Button onClick={() => setDatePickerDayId(null)} className="flex-1">Simpan</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
