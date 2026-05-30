"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type NavId = "home" | "settings" | "guests" | "send-invitation" | "guest-book";

export const navItems = [
  { id: "home" as NavId,             label: "Home",           breadcrumb: null,             href: "/dashboard" },
  { id: "settings" as NavId,        label: "Pengaturan",     breadcrumb: "Pengaturan",     href: "/dashboard/settings" },
  { id: "guests" as NavId,          label: "Tamu",           breadcrumb: "Tamu",           href: "/dashboard/guests" },
  { id: "send-invitation" as NavId, label: "Kirim Undangan", breadcrumb: "Kirim Undangan", href: "/dashboard/send-invitation" },
  { id: "guest-book" as NavId,      label: "Buku Tamu",      breadcrumb: "Buku Tamu",      href: "/dashboard/guest-book" },
];

interface NavContextType {
  collapsed: boolean;
  toggleCollapsed: () => void;
}

const NavContext = createContext<NavContextType>({
  collapsed: false,
  toggleCollapsed: () => {},
});

export function NavProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapsed = () => setCollapsed((prev) => !prev);

  return (
    <NavContext.Provider value={{ collapsed, toggleCollapsed }}>
      {children}
    </NavContext.Provider>
  );
}

export function useNav() {
  return useContext(NavContext);
}