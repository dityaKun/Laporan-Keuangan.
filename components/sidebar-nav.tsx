"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { FileText, List, PlusCircle } from 'lucide-react'

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" side="left">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-white">
          <FileText className="h-6 w-6" />
          <span className="group-data-[collapsible=icon]:hidden">Form Laporan</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="flex-1 overflow-auto">
        <SidebarGroup>
          <SidebarGroupLabel className="text-white/70 group-data-[collapsible=icon]:hidden">Navigasi</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/recap"}>
                  <Link href="/recap">
                    <List className="h-5 w-5" />
                    <span>Rekap Laporan</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/"}>
                  <Link href="/">
                    <PlusCircle className="h-5 w-5" />
                    <span>Buat Laporan Baru</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail /> {/* This adds the draggable rail for collapsing */}
    </Sidebar>
  )
}
