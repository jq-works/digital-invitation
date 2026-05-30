"use client";

import DatePicker from "@/components/ui/DatePicker";

interface StartStepData {
  title: string;
  eventDate: string;
}

interface StartStepProps {
  data: StartStepData;
  onChange: (data: Partial<StartStepData>) => void;
}

export default function StartStep({ data, onChange }: StartStepProps) {
  return (
    <div className="flex flex-col items-center gap-8 w-full">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Selamat Datang</h2>
        <p className="text-gray-400 mt-2 text-sm">
          Mari kita mulai pembuatan undangan digital yang berkesan.
        </p>
      </div>

      {/* Form */}
      <div className="w-full flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-gray-700">
            Judul <span className="text-orange-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Masukkan judul acara"
            value={data.title}
            onChange={(e) => onChange({ title: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium text-gray-800 placeholder:text-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all duration-200 hover:border-gray-300"
          />
        </div>

        <DatePicker
          label="Tanggal Acara"
          placeholder="Pilih tanggal acara..."
          hint="Kosongi jika masih belum ditentukan"
          value={data.eventDate}
          onChange={(dateStr) => onChange({ eventDate: dateStr })}
        />
      </div>
    </div>
  );
}
