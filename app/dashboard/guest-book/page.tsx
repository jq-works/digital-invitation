"use client";

import { useState, useMemo } from "react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import StatCard from "@/components/ui/StatCard";
import Modal from "@/components/ui/Modal";

import {
  Search as SearchIcon,
  Scan as ScannerIcon,
  Download as ExportIcon,
  Users as UsersIcon,
  CheckCircle as CheckCircleIcon,
  Clock as ClockIcon,
  CheckSquare as ManualCheckIcon
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────
type AttendanceStatus = "attended" | "not-attended" | "cancelled";

interface Guest {
  id: number;
  name: string;
  category: string;
  arrivalTime: string | null;
  status: AttendanceStatus;
  inviteeCount: number;
}

// ── Constants ──────────────────────────────────────────────────────
const INITIAL_GUESTS: Guest[] = [
  { id: 1, name: "Bpk. Ahmad Subarjo", category: "Keluarga Utama", arrivalTime: "09:12", status: "attended", inviteeCount: 2 },
  { id: 2, name: "Ibu Susi Susanti", category: "VIP", arrivalTime: "09:15", status: "attended", inviteeCount: 1 },
  { id: 3, name: "Rian Hermawan", category: "Rekan Kerja", arrivalTime: null, status: "not-attended", inviteeCount: 3 },
  { id: 4, name: "Dr. Budi Santoso", category: "VIP", arrivalTime: "09:30", status: "attended", inviteeCount: 2 },
  { id: 5, name: "Keluarga Pak Harto", category: "Keluarga Utama", arrivalTime: null, status: "not-attended", inviteeCount: 5 },
  { id: 6, name: "Ibu Ratna Dewi", category: "Teman Kampus", arrivalTime: "10:02", status: "attended", inviteeCount: 1 },
  { id: 7, name: "Komunitas Pengajian RT05", category: "Umum", arrivalTime: null, status: "not-attended", inviteeCount: 8 },
  { id: 8, name: "Pak Joko Pratama", category: "Rekan Kerja", arrivalTime: null, status: "cancelled", inviteeCount: 2 },
  { id: 9, name: "Nisa Aulia", category: "Teman Kampus", arrivalTime: "10:45", status: "attended", inviteeCount: 1 },
  { id: 10, name: "Keluarga Besar Soeharto", category: "Keluarga Utama", arrivalTime: "11:00", status: "attended", inviteeCount: 6 },
];

const CATEGORY_OPTIONS = [
  { value: "", label: "Semua Kategori" },
  { value: "Keluarga Utama", label: "Keluarga Utama" },
  { value: "VIP", label: "VIP" },
  { value: "Rekan Kerja", label: "Rekan Kerja" },
  { value: "Teman Kampus", label: "Teman Kampus" },
  { value: "Umum", label: "Umum" },
];

const STATUS_FILTER_OPTIONS = [
  { value: "", label: "Semua Status" },
  { value: "attended", label: "Hadir" },
  { value: "not-attended", label: "Belum Hadir" },
  { value: "cancelled", label: "Dibatalkan" },
];

const ITEMS_PER_PAGE = 5;

// ── Main Page Component ────────────────────────────────────────────
export default function GuestBookPage() {
  const [guestList, setGuestList] = useState<Guest[]>(INITIAL_GUESTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Modal states
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  // ── Stats ──────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const total = guestList.reduce((sum, g) => sum + g.inviteeCount, 0);
    const attended = guestList
      .filter((g) => g.status === "attended")
      .reduce((sum, g) => sum + g.inviteeCount, 0);
    const notAttended = guestList
      .filter((g) => g.status === "not-attended")
      .reduce((sum, g) => sum + g.inviteeCount, 0);
    const attendanceRate = total > 0 ? Math.round((attended / total) * 100) : 0;
    return { total, attended, notAttended, attendanceRate };
  }, [guestList]);

  // ── Filtered list ──────────────────────────────────────────────
  const filteredGuests = useMemo(() => {
    return guestList.filter((guest) => {
      const matchesSearch =
        guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        guest.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !categoryFilter || guest.category === categoryFilter;
      const matchesStatus = !statusFilter || guest.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [guestList, searchQuery, categoryFilter, statusFilter]);

  // ── Pagination calculations ────────────────────────────────────
  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(filteredGuests.length / ITEMS_PER_PAGE));
  }, [filteredGuests]);

  const paginatedGuests = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredGuests.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredGuests, currentPage]);

  // ── Handlers ──────────────────────────────────────────────────
  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  const handleCategoryFilterChange = (val: string) => {
    setCategoryFilter(val);
    setCurrentPage(1);
  };

  const handleStatusFilterChange = (val: string) => {
    setStatusFilter(val);
    setCurrentPage(1);
  };

  const handleMarkAttended = (guest: Guest) => {
    const now = new Date();
    const timeString = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    setGuestList((prev) =>
      prev.map((g) =>
        g.id === guest.id ? { ...g, status: "attended", arrivalTime: timeString } : g
      )
    );
  };

  const handleExportExcel = () => {
    alert("Export Excel akan segera tersedia!");
  };

  const getStatusBadgeVariant = (status: AttendanceStatus) => {
    const map: Record<AttendanceStatus, "attended" | "not-attended" | "cancelled"> = {
      attended: "attended",
      "not-attended": "not-attended",
      cancelled: "cancelled",
    };
    return map[status];
  };

  // ── Render ─────────────────────────────────────────────────────
  return (
    <div className="flex flex-col gap-6">

      {/* ── Page Header ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">
            Buku Tamu
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Pantau dan kelola kehadiran tamu undangan secara real-time.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Button variant="outline" icon={<ExportIcon />} onClick={handleExportExcel}>
            Export Excel
          </Button>
          <Button icon={<ScannerIcon />} onClick={() => setIsScannerOpen(true)}>
            Buka Scanner
          </Button>
        </div>
      </div>

      {/* ── Stats Row ───────────────────────────────────────────── */}
      <div className="flex gap-4 flex-wrap">
        <StatCard
          label="Total Undangan"
          value={stats.total}
          suffix="Orang"
          icon={<UsersIcon />}
        />
        <StatCard
          label="Tamu Hadir"
          value={stats.attended}
          subValue={`(${stats.attendanceRate}%)`}
          valueColor="emerald"
          icon={<CheckCircleIcon />}
        />
        <StatCard
          label="Belum Hadir"
          value={stats.notAttended}
          suffix="Orang"
          valueColor="orange"
          icon={<ClockIcon />}
        />
      </div>

      {/* ── Table Card ──────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        {/* Table Toolbar */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-gray-100 flex-wrap">
          <h2 className="text-base font-semibold text-gray-800 shrink-0">
            Data Kehadiran Terbaru
          </h2>
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Search */}
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <SearchIcon />
              </div>
              <input
                type="text"
                placeholder="Cari nama tamu..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 placeholder:text-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all duration-200 w-48"
              />
            </div>
            {/* Category filter */}
            <select
              value={categoryFilter}
              onChange={(e) => handleCategoryFilterChange(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all duration-200 cursor-pointer bg-white"
            >
              {CATEGORY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            {/* Status filter */}
            <select
              value={statusFilter}
              onChange={(e) => handleStatusFilterChange(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all duration-200 cursor-pointer bg-white"
            >
              {STATUS_FILTER_OPTIONS.map((o) => (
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
                {["Nama Tamu", "Kategori", "Jml. Tamu", "Jam Datang", "Status", "Aksi"].map((heading) => (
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
                  <td colSpan={6} className="px-6 py-12 text-center text-sm text-gray-400">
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
                      <span className="text-sm text-gray-500">{guest.category}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-500">{guest.inviteeCount} orang</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-500">
                        {guest.arrivalTime ? `${guest.arrivalTime} WIB` : "— : —"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={getStatusBadgeVariant(guest.status)} />
                    </td>
                    <td className="px-6 py-4">
                      {guest.status === "not-attended" ? (
                        <button
                          onClick={() => handleMarkAttended(guest)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 active:bg-emerald-200 transition-colors duration-150 cursor-pointer"
                        >
                          <ManualCheckIcon size={14} /> Check-In
                        </button>
                      ) : (
                        <span className="text-xs text-gray-400 font-medium select-none">—</span>
                      )}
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

      {/* ── Modal: QR Scanner ───────────────────────────────────── */}
      <Modal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        title="Scanner QR Code"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-full aspect-square bg-gray-100 rounded-xl flex flex-col items-center justify-center gap-3 border-2 border-dashed border-gray-200">
            <ScannerIcon />
            <p className="text-sm text-gray-400 font-medium text-center">
              Arahkan kamera ke QR Code undangan
            </p>
          </div>
          <p className="text-xs text-gray-400 text-center">
            Pastikan kamera telah diizinkan dan QR code terlihat jelas
          </p>
          <Button variant="outline" fullWidth onClick={() => setIsScannerOpen(false)}>
            Tutup Scanner
          </Button>
        </div>
      </Modal>
    </div>
  );
}