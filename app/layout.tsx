import type React from "react"
import type { Metadata } from "next"
import { Inter } from 'next/font/google'
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { CustomSidebar } from "@/components/custom-sidebar"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Form Laporan",
  description: "Aplikasi Form Laporan Terintegrasi",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {/* Dynamic Animated Background with Black Gradients */}
          <div className="fixed inset-0 bg-gradient-to-br from-black via-violet-900 to-purple-900 -z-10">
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 via-black/30 to-cyan-500/20" />
            <div className="absolute inset-0 bg-gradient-to-bl from-black/40 via-transparent to-blue-800/30" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.3),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,119,198,0.3),transparent_50%)]" />
          </div>

          {/* Floating 3D Elements with Black Gradients */}
          <div className="fixed inset-0 overflow-hidden -z-10">
            {/* Large floating shapes */}
            <div
              className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-r from-pink-400/30 via-black/20 to-purple-400/30 rounded-3xl transform rotate-45 animate-spin"
              style={{ animationDuration: "20s" }}
            />
            <div
              className="absolute top-1/3 right-10 w-32 h-32 bg-gradient-to-r from-cyan-400/30 via-black/40 to-blue-400/30 rounded-2xl transform -rotate-12 animate-pulse"
              style={{ animationDuration: "4s" }}
            />
            <div
              className="absolute bottom-1/4 left-10 w-28 h-28 bg-gradient-to-r from-yellow-400/30 via-black/30 to-orange-400/30 rounded-full animate-bounce"
              style={{ animationDelay: "1s", animationDuration: "6s" }}
            />

            {/* Small floating particles with black accents */}
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-4 h-4 bg-gradient-to-br from-white/20 to-black/40 rounded-full animate-ping`}
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 3}s`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10 flex min-h-screen">
            <CustomSidebar />
            <div className="flex-grow flex flex-col">
              <header className="flex h-16 shrink-0 items-center gap-2 px-4">
                <h1 className="text-xl font-bold bg-gradient-to-r from-white via-cyan-100 to-purple-100 bg-clip-text text-transparent drop-shadow-lg">
                  FORM LAPORAN KEUANGAN HARIAN
                </h1>
              </header>
              <main className="flex-grow p-4">{children}</main>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
