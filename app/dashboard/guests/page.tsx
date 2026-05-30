"use client";

import { useState, useMemo } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Badge from "@/components/ui/Badge";
import StatCard from "@/components/ui/StatCard";
import Modal from "@/components/ui/Modal";
import Select from "@/components/ui/Select";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import {
  Search as SearchIcon,
  Plus as PlusIcon,
  Users as UsersIcon,
  CheckCircle as CheckCircleIcon,
  MoreVertical as DotsVerticalIcon,
  Edit2 as EditIcon,
  Trash2 as TrashIcon
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────
interface Guest {
  id: number;
  name: string;
  category: string;
  inviteeCount: number;
}

interface GuestFormData {
  name: string;
  category: string;
  inviteeCount: string;
}

// ── Constants ──────────────────────────────────────────────────────
const INITIAL_GUESTS: Guest[] = [
  { id: 1, name: "Bpk. Ahmad Subarjo", category: "Keluarga Utama", inviteeCount: 2 },
  { id: 2, name: "Ibu Susi Susanti", category: "VIP", inviteeCount: 1 },
  { id: 3, name: "Rian Hermawan", category: "Rekan Kerja", inviteeCount: 3 },
  { id: 4, name: "Dr. Budi Santoso", category: "VIP", inviteeCount: 2 },
  { id: 5, name: "Keluarga Pak Harto", category: "Keluarga Utama", inviteeCount: 5 },
  { id: 6, name: "Ibu Ratna Dewi", category: "Teman Kampus", inviteeCount: 1 },
  { id: 7, name: "Komunitas Pengajian RT05", category: "Umum", inviteeCount: 8 },
  { id: 8, name: "Pak Joko Pratama", category: "Rekan Kerja", inviteeCount: 2 },
  { id: 9, name: "Nisa Aulia", category: "Teman Kampus", inviteeCount: 1 },
  { id: 10, name: "Keluarga Besar Soeharto", category: "Keluarga Utama", inviteeCount: 6 },
];

const CATEGORY_OPTIONS = [
  { value: "", label: "Semua Kategori" },
  { value: "Keluarga Utama", label: "Keluarga Utama" },
  { value: "VIP", label: "VIP" },
  { value: "Rekan Kerja", label: "Rekan Kerja" },
  { value: "Teman Kampus", label: "Teman Kampus" },
  { value: "Umum", label: "Umum" },
];

const CATEGORY_FORM_OPTIONS = CATEGORY_OPTIONS.filter((o) => o.value !== "");

const EMPTY_FORM: GuestFormData = { name: "", category: "Umum", inviteeCount: "1" };

const ITEMS_PER_PAGE = 5;

// ── Row Action Menu ────────────────────────────────────────────────
interface RowActionMenuProps {
  guest: Guest;
  onEdit: (guest: Guest) => void;
  onDelete: (guest: Guest) => void;
}

function RowActionMenu({ guest, onEdit, onDelete }: RowActionMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all duration-150 cursor-pointer outline-none focus:ring-2 focus:ring-orange-100"
        >
          <DotsVerticalIcon size={16} />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-44 bg-white border border-gray-100 rounded-xl shadow-xl shadow-gray-200/60 p-1.5 overflow-hidden"
      >
        <DropdownMenuItem
          onClick={() => onEdit(guest)}
          className="cursor-pointer px-3 py-2 text-gray-600 focus:bg-gray-50 focus:text-gray-800 rounded-lg"
        >
          <EditIcon />
          <span>Edit Tamu</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => onDelete(guest)}
          variant="destructive"
          className="cursor-pointer px-3 py-2 rounded-lg"
        >
          <TrashIcon />
          <span>Hapus</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ── Guest Form (Add / Edit) ────────────────────────────────────────
interface GuestFormProps {
  formData: GuestFormData;
  onChange: (field: keyof GuestFormData, value: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
  submitLabel: string;
  isLoading: boolean;
}

function GuestForm({ formData, onChange, onSubmit, onCancel, submitLabel, isLoading }: GuestFormProps) {
  return (
    <div className="flex flex-col gap-4">
      <Input
        label="Nama Tamu"
        placeholder="Masukkan nama tamu"
        value={formData.name}
        onChange={(e) => onChange("name", e.target.value)}
      />
      <Select
        label="Kategori"
        options={CATEGORY_FORM_OPTIONS}
        value={formData.category}
        onChange={(e) => onChange("category", e.target.value)}
      />
      <Input
        label="Jumlah Undangan"
        type="number"
        min="1"
        max="50"
        placeholder="1"
        value={formData.inviteeCount}
        onChange={(e) => onChange("inviteeCount", e.target.value)}
      />
      <div className="flex gap-3 pt-2">
        <Button variant="outline" onClick={onCancel} className="flex-1">
          Batal
        </Button>
        <Button onClick={onSubmit} loading={isLoading} className="flex-1">
          {submitLabel}
        </Button>
      </div>
    </div>
  );
}

// ── Main Page Component ────────────────────────────────────────────
export default function GuestsPage() {
  const [guestList, setGuestList] = useState<Guest[]>(INITIAL_GUESTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [deletingGuest, setDeletingGuest] = useState<Guest | null>(null);

  // Form state
  const [formData, setFormData] = useState<GuestFormData>(EMPTY_FORM);

  // ── Stats ──────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const totalGuests = guestList.length;
    const totalInvitees = guestList.reduce((sum, g) => sum + g.inviteeCount, 0);
    const totalVIP = guestList
      .filter((g) => g.category === "VIP")
      .reduce((sum, g) => sum + g.inviteeCount, 0);
    return { totalGuests, totalInvitees, totalVIP };
  }, [guestList]);

  // ── Filtered list ──────────────────────────────────────────────
  const filteredGuests = useMemo(() => {
    return guestList.filter((guest) => {
      const matchesSearch =
        guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        guest.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !categoryFilter || guest.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [guestList, searchQuery, categoryFilter]);

  // ── Pagination calculations ────────────────────────────────────
  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(filteredGuests.length / ITEMS_PER_PAGE));
  }, [filteredGuests]);

  const paginatedGuests = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredGuests.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredGuests, currentPage]);

  // ── Handlers ──────────────────────────────────────────────────
  const handleFormChange = (field: keyof GuestFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddGuest = async () => {
    if (!formData.name.trim()) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const newGuest: Guest = {
      id: Date.now(),
      name: formData.name.trim(),
      category: formData.category,
      inviteeCount: Math.max(1, parseInt(formData.inviteeCount) || 1),
    };
    setGuestList((prev) => [newGuest, ...prev]);
    setFormData(EMPTY_FORM);
    setIsAddModalOpen(false);
    setCurrentPage(1);
    setIsLoading(false);
  };

  const handleOpenEdit = (guest: Guest) => {
    setEditingGuest(guest);
    setFormData({
      name: guest.name,
      category: guest.category,
      inviteeCount: String(guest.inviteeCount),
    });
  };

  const handleSaveEdit = async () => {
    if (!editingGuest || !formData.name.trim()) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setGuestList((prev) =>
      prev.map((g) =>
        g.id === editingGuest.id
          ? { ...g, name: formData.name.trim(), category: formData.category, inviteeCount: Math.max(1, parseInt(formData.inviteeCount) || 1) }
          : g
      )
    );
    setEditingGuest(null);
    setFormData(EMPTY_FORM);
    setIsLoading(false);
  };

  const handleDeleteGuest = async () => {
    if (!deletingGuest) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    
    // Calculate new list and total pages
    const updatedList = guestList.filter((g) => g.id !== deletingGuest.id);
    const nextFiltered = updatedList.filter((guest) => {
      const matchesSearch =
        guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        guest.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !categoryFilter || guest.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
    const nextTotalPages = Math.max(1, Math.ceil(nextFiltered.length / ITEMS_PER_PAGE));
    if (currentPage > nextTotalPages) {
      setCurrentPage(nextTotalPages);
    }
    
    setGuestList(updatedList);
    setDeletingGuest(null);
    setIsLoading(false);
  };

  // ── Render ─────────────────────────────────────────────────────
  return (
    <div className="flex flex-col gap-6">

      {/* ── Page Header ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">
            Tamu
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Kelola daftar tamu undangan kamu.
          </p>
        </div>
        <Button icon={<PlusIcon size={16} />} onClick={() => { setFormData(EMPTY_FORM); setIsAddModalOpen(true); }}>
          Tambah Tamu
        </Button>
      </div>

      {/* ── Stats Row ───────────────────────────────────────────── */}
      <div className="flex gap-4 flex-wrap">
        <StatCard
          label="Total Undangan (Nama)"
          value={stats.totalGuests}
          suffix="Tamu"
          icon={<UsersIcon size={20} />}
        />
        <StatCard
          label="Total Pax / Orang"
          value={stats.totalInvitees}
          suffix="Orang"
          valueColor="emerald"
          icon={<UsersIcon size={20} />}
        />
        <StatCard
          label="Tamu VIP"
          value={stats.totalVIP}
          suffix="Orang"
          valueColor="orange"
          icon={<CheckCircleIcon size={20} />}
        />
      </div>

      {/* ── Table Card ──────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        {/* Table Toolbar */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-gray-100 flex-wrap">
          <h2 className="text-base font-semibold text-gray-800 shrink-0">
            Daftar Tamu Undangan
          </h2>
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Search */}
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <SearchIcon size={16} />
              </div>
              <input
                type="text"
                placeholder="Cari nama tamu..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 placeholder:text-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all duration-200 w-48"
              />
            </div>
            {/* Category filter */}
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all duration-200 cursor-pointer bg-white"
            >
              {CATEGORY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {["Nama Tamu", "Kategori", "Jml. Tamu / Pax", "Aksi"].map((heading) => (
                  <th
                    key={heading}
                    className="px-6 py-3 text-left text-[11px] font-semibold text-gray-400 uppercase tracking-widest whitespace-nowrap"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginatedGuests.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-sm text-gray-400">
                    Tidak ada tamu yang ditemukan
                  </td>
                </tr>
              ) : (
                paginatedGuests.map((guest) => (
                  <tr
                    key={guest.id}
                    className="hover:bg-gray-50/60 transition-colors duration-150 group"
                  >
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-gray-800">
                        {guest.name}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {guest.category === "VIP" ? (
                        <Badge variant="vip" label="VIP" />
                      ) : (
                        <span className="text-sm text-gray-500 font-medium">{guest.category}</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-500 font-semibold">{guest.inviteeCount} orang</span>
                    </td>
                    <td className="px-6 py-4">
                      <RowActionMenu
                        guest={guest}
                        onEdit={handleOpenEdit}
                        onDelete={setDeletingGuest}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-6 py-3.5 border-t border-gray-100 flex items-center justify-between flex-wrap gap-4">
          <span className="text-xs text-gray-400 font-medium">
            Menampilkan {paginatedGuests.length} dari {filteredGuests.length} tamu
          </span>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-2.5 py-1.5 h-8 text-xs font-semibold"
              >
                Sebelumnya
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`
                    w-8 h-8 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer
                    ${currentPage === page
                      ? "bg-orange-500 text-white shadow-sm shadow-orange-200"
                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-700 border border-transparent hover:border-gray-100"
                    }
                  `}
                >
                  {page}
                </button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-2.5 py-1.5 h-8 text-xs font-semibold"
              >
                Selanjutnya
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* ── Modal: Add Guest ────────────────────────────────────── */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Tambah Tamu Baru"
      >
        <GuestForm
          formData={formData}
          onChange={handleFormChange}
          onSubmit={handleAddGuest}
          onCancel={() => setIsAddModalOpen(false)}
          submitLabel="Tambah Tamu"
          isLoading={isLoading}
        />
      </Modal>

      {/* ── Modal: Edit Guest ───────────────────────────────────── */}
      <Modal
        isOpen={!!editingGuest}
        onClose={() => setEditingGuest(null)}
        title="Edit Data Tamu"
      >
        <GuestForm
          formData={formData}
          onChange={handleFormChange}
          onSubmit={handleSaveEdit}
          onCancel={() => setEditingGuest(null)}
          submitLabel="Simpan Perubahan"
          isLoading={isLoading}
        />
      </Modal>

      {/* ── Modal: Delete Confirm ───────────────────────────────── */}
      <Modal
        isOpen={!!deletingGuest}
        onClose={() => setDeletingGuest(null)}
        title="Hapus Tamu"
        maxWidth="max-w-sm"
      >
        <div className="flex flex-col gap-4">
          <p className="text-sm text-gray-600">
            Apakah kamu yakin ingin menghapus{" "}
            <span className="font-semibold text-gray-800">{deletingGuest?.name}</span>?
            Tindakan ini tidak dapat dibatalkan.
          </p>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setDeletingGuest(null)} className="flex-1">
              Batal
            </Button>
            <Button
              loading={isLoading}
              onClick={handleDeleteGuest}
              className="flex-1 bg-red-500 hover:bg-red-600 shadow-red-200"
            >
              Hapus
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
