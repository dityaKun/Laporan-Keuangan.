"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CardDescription } from "@/components/ui/card"
import { getAllLaporan } from "@/app/actions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { List, PlusCircle, ChevronRight } from 'lucide-react'
import { ReportDetail } from "@/components/report-detail"

interface LaporanItem {
  id: string
  tanggal: string
  sumber_dana_nama: string
  akun_nama: string
  deskripsi: string
  nilai: number
  no_iki: string
  created_at: string
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value)
}

const formatDate = (dateString: string) => {
  if (!dateString) return ""
  const date = new Date(dateString)
  return new Intl.DateTimeFormat("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date)
}

export default function RecapPage() {
  const [laporan, setLaporan] = useState<LaporanItem[]>([])
  const [selectedLaporan, setSelectedLaporan] = useState<LaporanItem | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchLaporan = async () => {
      setLoading(true)
      setError(null)
      try {
        const { success, data, message } = await getAllLaporan()
        if (success) {
          setLaporan(data as LaporanItem[])
          if (data && data.length > 0) {
            setSelectedLaporan(data[0] as LaporanItem)
          }
        } else {
          setError(message || "Terjadi kesalahan saat memuat data laporan.")
        }
      } catch (err: any) {
        setError(`Gagal mengambil laporan: ${err.message || "Unknown error"}`)
      } finally {
        setLoading(false)
      }
    }
    fetchLaporan()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 text-white">
        <Card className="max-w-md w-full shadow-2xl border-0 backdrop-blur-sm bg-gradient-to-br from-white/90 to-gray-100/80 text-gray-800">
          <CardHeader>
            <CardTitle className="text-blue-600 flex items-center gap-2">
              <List className="h-6 w-6 animate-spin" /> Memuat Laporan...
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>Sedang mengambil data laporan dari database.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 text-white">
        <Card className="max-w-md w-full shadow-2xl border-0 backdrop-blur-sm bg-gradient-to-br from-white/90 to-gray-100/80 text-gray-800">
          <CardHeader>
            <CardTitle className="text-red-600 flex items-center gap-2">
              <List className="h-6 w-6" /> Error
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error}</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex h-[calc(100vh-80px)] gap-4 p-4">
      {/* Left Column: List of Reports */}
      <div className="w-1/2 min-w-[400px] max-w-[600px] flex flex-col">
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white via-cyan-100 to-purple-100 bg-clip-text text-transparent mb-2 drop-shadow-2xl">
            Rekap Laporan
          </h1>
          <p className="text-cyan-100 text-md drop-shadow-lg">Daftar semua laporan yang telah disubmit</p>
        </div>
        <Card className="flex-grow shadow-2xl border-0 backdrop-blur-md bg-gradient-to-br from-white/95 via-gray-50/90 to-white/95 overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-black via-indigo-900 to-purple-900 text-white rounded-t-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-white/5 to-black/30" />
            <div className="relative z-10 flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-white/20 to-black/20 rounded-lg">
                <List className="h-6 w-6" />
              </div>
              <CardTitle className="text-xl">Daftar Laporan</CardTitle>
            </div>
            <CardDescription className="text-indigo-100 mt-2">Total {laporan.length} laporan ditemukan.</CardDescription>
          </CardHeader>
          <CardContent className="p-0 h-[calc(100%-120px)] overflow-y-auto">
            {laporan.length === 0 ? (
              <div className="text-center py-10 text-gray-900">
                <p className="text-lg font-semibold mb-2">Belum ada laporan yang disubmit.</p>
                <p>Silakan buat laporan baru.</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="w-[120px] text-gray-900">Tanggal</TableHead>
                    <TableHead className="text-gray-900">Sumber Dana</TableHead>
                    <TableHead className="text-gray-900">Akun</TableHead>
                    <TableHead className="text-right text-gray-900">Nilai</TableHead>
                    <TableHead className="text-gray-900">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {laporan.map((item) => (
                    <TableRow
                      key={item.id}
                      onClick={() => setSelectedLaporan(item)}
                      className={
                        selectedLaporan?.id === item.id
                          ? "bg-blue-500/20 cursor-pointer hover:bg-blue-500/30 transition-colors"
                          : "hover:bg-gray-100/50 cursor-pointer transition-colors"
                      }
                    >
                      <TableCell className="font-medium text-gray-900">{formatDate(item.tanggal)}</TableCell>
                      <TableCell>
                        <Badge className="bg-gradient-to-r from-green-500 via-black to-emerald-500 text-white">
                          {item.sumber_dana_nama}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-gradient-to-r from-purple-500 via-black to-indigo-500 text-white">
                          {item.akun_nama}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-semibold text-green-700">
                        {formatCurrency(item.nilai)}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedLaporan(item)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
          <div className="p-6 border-t border-gray-200 bg-gradient-to-r from-gray-50 via-gray-100 to-gray-50 rounded-b-xl">
            <Link href="/create-laporan" passHref>
              <Button className="w-full flex items-center gap-2 bg-gradient-to-r from-emerald-500 via-black to-cyan-500 hover:from-emerald-600 hover:via-gray-900 hover:to-cyan-600 text-white shadow-lg transform hover:scale-105 transition-all duration-300">
                <PlusCircle className="h-4 w-4" />
                Buat Laporan Baru
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Right Column: Report Detail */}
      <div className="flex-grow">
        <ReportDetail laporan={selectedLaporan} />
      </div>
    </div>
  )
}
