"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";

interface Partner {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "admin" | "editor";
  isOwner?: boolean;
  avatarInitials: string;
}

interface PartnerStepProps {
  partners: Partner[];
  onChange: (partners: Partner[]) => void;
}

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
const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const EMPTY_FORM = { name: "", email: "", phone: "", role: "editor" as "admin" | "editor" };

export default function PartnerStep({ partners, onChange }: PartnerStepProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(EMPTY_FORM);

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (partner: Partner) => {
    setEditingId(partner.id);
    setFormData({ name: partner.name, email: partner.email, phone: partner.phone, role: partner.role });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.name.trim() || !formData.email.trim()) return;
    const initials = formData.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

    if (editingId !== null) {
      onChange(partners.map((p) =>
        p.id === editingId ? { ...p, ...formData, avatarInitials: initials } : p
      ));
    } else {
      onChange([...partners, { id: Date.now(), ...formData, isOwner: false, avatarInitials: initials }]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: number) => {
    onChange(partners.filter((p) => p.id !== id && !p.isOwner));
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Kolaborasi Lebih Mudah</h2>
        <p className="text-gray-400 mt-2 text-sm">
          Undang partner yang membantu acara ini agar lebih mudah mengelola bersama.
        </p>
      </div>

      {/* Partner table */}
      <div className="w-full border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
        {/* Table header */}
        <div className="bg-gray-50 px-5 py-3 border-b border-gray-100">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Nama</span>
        </div>

        {/* Partner rows */}
        <div className="divide-y divide-gray-50">
          {partners.map((partner) => (
            <div key={partner.id} className="flex items-center gap-4 px-5 py-4 bg-white hover:bg-gray-50/50 transition-colors duration-150">
              {/* Avatar */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-xs font-bold shadow-sm shadow-orange-200 shrink-0">
                {partner.avatarInitials}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-800 truncate">{partner.name}</span>
                  <span className={[
                    "inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide",
                    partner.isOwner
                      ? "bg-orange-50 text-orange-500 border border-orange-200"
                      : partner.role === "admin"
                      ? "bg-blue-50 text-blue-500 border border-blue-200"
                      : "bg-gray-100 text-gray-500 border border-gray-200",
                  ].join(" ")}>
                    {partner.isOwner ? "OWNER" : partner.role === "admin" ? "ADMIN" : "EDITOR"}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5 truncate">
                  {partner.email} {partner.phone && `· ${partner.phone}`}
                </p>
              </div>

              {/* Actions */}
              {!partner.isOwner && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleOpenEdit(partner)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all duration-150 cursor-pointer"
                  >
                    <EditIcon /> Ubah
                  </button>
                  <button
                    onClick={() => handleDelete(partner.id)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-red-50 border border-red-200 text-red-500 hover:bg-red-100 transition-all duration-150 cursor-pointer"
                  >
                    <TrashIcon />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Add button */}
        <div className="px-5 py-4 bg-white border-t border-gray-50">
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-orange-300 text-orange-500 text-sm font-semibold hover:bg-orange-50 transition-all duration-200 cursor-pointer"
          >
            <PlusIcon /> Undang
          </button>
        </div>
      </div>

      {/* Modal invite */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? "Ubah Partner" : "Undang Partner"}
      >
        <div className="flex flex-col gap-4">
          <Input label="Nama" placeholder="Nama lengkap" value={formData.name} onChange={(e) => setFormData((f) => ({ ...f, name: e.target.value }))} />
          <Input label="Email" type="email" placeholder="email@contoh.com" value={formData.email} onChange={(e) => setFormData((f) => ({ ...f, email: e.target.value }))} />
          <Input label="No. Handphone" type="tel" placeholder="08xxxxxxxxxx" value={formData.phone} onChange={(e) => setFormData((f) => ({ ...f, phone: e.target.value }))} />
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-700">Role</label>
            <div className="flex gap-3">
              {(["admin", "editor"] as const).map((role) => (
                <button
                  key={role}
                  onClick={() => setFormData((f) => ({ ...f, role }))}
                  className={[
                    "flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all duration-200 cursor-pointer capitalize",
                    formData.role === role
                      ? "border-orange-500 bg-orange-50 text-orange-600"
                      : "border-gray-200 bg-white text-gray-500 hover:border-gray-300",
                  ].join(" ")}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-1">
            <Button variant="outline" onClick={() => setIsModalOpen(false)} className="flex-1">Batal</Button>
            <Button onClick={handleSave} className="flex-1">{editingId ? "Simpan" : "Undang"}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
