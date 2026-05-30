import { NavProvider } from "@/components/dashboard/NavContext";
import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NavProvider>
      {/* Outer shell: full viewport, no scroll on body */}
      <div className="flex h-screen overflow-hidden bg-gray-50">

        {/* Sidebar — sticky kiri, full tinggi, tidak ikut scroll */}
        <Sidebar />

        {/* Right column: topbar sticky + scrollable content */}
        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
          {/* Topbar sticky di atas */}
          <Topbar />

          {/* Konten yang bisa di-scroll */}
          <main className="flex-1 overflow-y-auto">
            <div className="p-6">
              {children}
            </div>
          </main>
        </div>

      </div>
    </NavProvider>
  );
}