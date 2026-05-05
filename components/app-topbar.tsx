"use client"

import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { LogOut, User, ChevronDown } from "lucide-react"

export function AppTopbar() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b px-4 bg-white">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <h1 className="text-sm font-semibold text-slate-700">Panel Dashboard</h1>
      </div>

      {/* Profile Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-2 outline-none hover:bg-[#F78840]/10 p-2 rounded-xl transition-colors">
            <Avatar className="h-8 w-8 rounded-full border border-slate-200">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback className="bg-[#02071E] text-white">US</AvatarFallback>
            </Avatar>
            <div className="hidden md:grid flex-1 text-left text-sm leading-tight ml-1">
              <span className="truncate font-bold text-[#02071E]">User</span>
              <span className="truncate text-xs font-medium text-[#2E3F57]">user@movite.com</span>
            </div>
            <ChevronDown className="h-4 w-4 text-[#2E3F57]/70 hidden md:block" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56 bg-white rounded-xl border border-slate-200 shadow-sm" align="end" sideOffset={8}>
          <DropdownMenuLabel className="font-normal p-3">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-bold leading-none text-[#02071E]">User</p>
              <p className="text-xs leading-none text-[#2E3F57]">user@movite.com</p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="bg-slate-100" />
          <DropdownMenuItem className="font-medium cursor-pointer p-2.5 focus:bg-[#FF683C]/10 focus:text-[#FF683C] text-[#2E3F57] rounded-lg mx-1 my-1">
            <User className="mr-2 h-4 w-4" /> Profil
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-slate-100" />
          <DropdownMenuItem className="text-red-600 font-medium cursor-pointer p-2.5 focus:text-white focus:bg-red-600 rounded-lg mx-1 my-1">
            <LogOut className="mr-2 h-4 w-4" /> Keluar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
