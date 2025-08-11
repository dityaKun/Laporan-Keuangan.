"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { FileText, List, LayoutDashboard } from 'lucide-react' // Import LayoutDashboard icon

export function CustomSidebar() {
  const pathname = usePathname()

  return (
    <nav
      className="relative z-20 w-[100px] min-w-[100px] h-screen p-4 flex flex-col items-center justify-start gap-4
                  backdrop-blur-sm bg-black/20
                  border-r border-white/10
                  shadow-lg"
    >
      <div className="flex flex-col items-center justify-center space-y-4 mt-8">
        {/* Tombol Dashboard */}
        <div className="nav-button-wrapper">
          <Link href="/dashboard" passHref>
            <Button
              variant="ghost"
              className={cn(
                "text-white hover:text-white button-ghost-override",
                pathname === "/dashboard" && "bg-white/20 text-white font-semibold",
              )}
            >
              <div className="button-content">
                <LayoutDashboard className="h-5 w-5" /> {/* Icon untuk Dashboard */}
                <span className="button-text">Dashboard</span>
              </div>
            </Button>
          </Link>
        </div>
        {/* Tombol Rekap Laporan (Sekarang Halaman Utama) */}
        <div className="nav-button-wrapper">
          <Link href="/" passHref>
            <Button
              variant="ghost"
              className={cn(
                "text-white hover:text-white button-ghost-override",
                pathname === "/" && "bg-white/20 text-white font-semibold",
              )}
            >
              <div className="button-content">
                <List className="h-5 w-5" /> {/* Icon untuk Rekap Laporan */}
                <span className="button-text">Rekap Laporan</span>
              </div>
            </Button>
          </Link>
        </div>
        {/* Tombol Buat Laporan Baru */}
        <div className="nav-button-wrapper">
          <Link href="/create-laporan" passHref>
            <Button
              variant="ghost"
              className={cn(
                "text-white hover:text-white button-ghost-override",
                pathname === "/create-laporan" && "bg-white/20 text-white font-semibold",
              )}
            >
              <div className="button-content">
                <FileText className="h-5 w-5" /> {/* Icon untuk Isi Laporan */}
                <span className="button-text">Buat Laporan</span>
              </div>
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}
