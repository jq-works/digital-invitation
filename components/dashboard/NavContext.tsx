"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type NavId = "home" | "settings" | "guests" | "send-invitation" | "guest-book";

export const navItems = [
  { id: "home" as NavId,             label: "Home",           breadcrumb: null },
  { id: "settings" as NavId,        label: "Pengaturan",     breadcrumb: "Pengaturan" },
  { id: "guests" as NavId,          label: "Tamu",           breadcrumb: "Tamu" },
  { id: "send-invitation" as NavId, label: "Kirim Undangan", breadcrumb: "Kirim Undangan" },
  { id: "guest-book" as NavId,      label: "Buku Tamu",      breadcrumb: "Buku Tamu" },
];

interface NavContextType {
  active: NavId;
  setActive: (id: NavId) => void;
  collapsed: boolean;
  toggleCollapsed: () => void;
}

const NavContext = createContext<NavContextType>({
  active: "home",
  setActive: () => {},
  collapsed: false,
  toggleCollapsed: () => {},
});

export function NavProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<NavId>("home");
  const [collapsed, setCollapsed] = useState(false);

  const toggleCollapsed = () => setCollapsed((prev) => !prev);

  return (
    <NavContext.Provider value={{ active, setActive, collapsed, toggleCollapsed }}>
      {children}
    </NavContext.Provider>
  );
}

export function useNav() {
  return useContext(NavContext);
}