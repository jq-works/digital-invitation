"use client";

import * as React from "react";
import {
  Home,
  Users,
  Settings,
  Send,
  BookOpen,
  Inbox,
  Gift,
  Diamond,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Beranda", url: "/dashboard", icon: Home },
  { title: "Pengaturan", url: "/dashboard/pengaturan", icon: Settings },
  { title: "Tamu", url: "/dashboard/tamu", icon: Users },
  { title: "Kirim Undangan", url: "/dashboard/kirim", icon: Send },
  { title: "Buku Tamu", url: "/dashboard/buku-tamu", icon: BookOpen },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="border-r border-slate-200 bg-white">
      {/* HEADER: Logo App */}
      <SidebarHeader className="h-20 flex items-center justify-center pt-4">
        <div className="flex items-center gap-2 px-4 group-data-[collapsible=icon]:px-0 w-full group-data-[collapsible=icon]:justify-center">
          {/* Logo Shapes */}
          <div className="flex items-center -space-x-2 shrink-0">
            <div className="h-6 w-8 rounded-full bg-[#02071E] opacity-90 mix-blend-multiply" />
            <div className="h-6 w-8 rounded-full bg-[#FF683C] opacity-90 mix-blend-multiply" />
          </div>
          <span className="font-extrabold text-2xl tracking-tight text-[#02071E] group-data-[collapsible=icon]:hidden">
            MOVITE
          </span>
        </div>
      </SidebarHeader>

      {/* CONTENT: Menu Navigasi */}
      <SidebarContent className="py-6">
        <SidebarGroup>
          <SidebarMenu className="space-y-2">
            {navItems.map((item) => {
              const isActive =
                pathname === item.url ||
                (item.url !== "/dashboard" && pathname.startsWith(item.url));

              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.title}
                    className={cn(
                      "h-12 px-4 hover:bg-[#FF683C]/10 hover:text-[#FF683C] transition-colors",
                      "group-data-[collapsible=icon]:!h-12 group-data-[collapsible=icon]:!w-12 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:!mx-auto",
                      "[&_svg]:!size-6 group-data-[collapsible=icon]:[&_svg]:!size-7",
                      isActive ? "bg-[#FF683C]/10 text-[#FF683C]" : "text-[#2E3F57]"
                    )}
                  >
                    <Link href={item.url} className="flex items-center justify-start w-full group-data-[collapsible=icon]:justify-center">
                      <item.icon
                        className={cn(
                          "h-5 w-5 shrink-0 transition-all",
                          "mr-4 group-data-[collapsible=icon]:mr-0",
                          isActive ? "text-[#FF683C]" : "text-[#2E3F57]/80"
                        )}
                      />
                      <span
                        className={cn(
                          "font-bold text-[15px] group-data-[collapsible=icon]:hidden",
                          isActive ? "text-[#FF683C]" : "text-[#2E3F57]"
                        )}
                      >
                        {item.title}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
