"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { List, DollarSign, TrendingUp, Clock } from 'lucide-react'
import { getAllLaporan }
from "@/app/actions"
import { IncomeExpenseChart } from "@/components/dashboard/income-expense-chart"
import { RecentTransactions } from "@/components/dashboard/recent-transactions"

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

export default function DashboardPage() {
  const [laporanData, setLaporanData] = useState<LaporanItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const { success, data, message } = await getAllLaporan()
        if (success) {
          setLaporanData(data as LaporanItem[])
        } else {
          setError(message || "Terjadi kesalahan saat memuat data laporan.")
        }
      } catch (err: any) {
        setError(`Gagal mengambil data: ${err.message || "Unknown error"}`)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const totalExpense = laporanData.reduce((sum, item) => sum + item.nilai, 0)
  const mockIncome = 50000000;
  const totalBalance = mockIncome - totalExpense;

  const chartDataMap = new Map<string, { name: string; totalNilai: number }>();
  laporanData.forEach(item => {
    const date = new Date(item.tanggal);
    const monthYear = `${date.toLocaleString('id-ID', { month: 'short' })} ${date.getFullYear()}`;
    if (!chartDataMap.has(monthYear)) {
      chartDataMap.set(monthYear, { name: monthYear, totalNilai: 0 });
    }
    chartDataMap.get(monthYear)!.totalNilai += item.nilai;
  });
  const chartData = Array.from(chartDataMap.values()).sort((a, b) => {
    const [monthA, yearA] = a.name.split(' ');
    const [monthB, yearB] = b.name.split(' ');
    const dateA = new Date(parseInt(yearA), new Date(Date.parse(monthA + " 1, 2000")).getMonth());
    const dateB = new Date(parseInt(yearB), new Date(Date.parse(monthB + " 1, 2000")).getMonth());
    return dateA.getTime() - dateB.getTime();
  });

  const recentTransactions = laporanData.slice(0, 5);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 text-white">
        <Card className="max-w-md w-full shadow-2xl border-0 backdrop-blur-sm bg-gradient-to-br from-white/90 to-gray-100/80 text-gray-800">
          <CardHeader>
            <CardTitle className="text-blue-600 flex items-center gap-2">
              <List className="h-6 w-6 animate-spin" /> Memuat Dashboard...
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>Sedang mengambil data untuk dashboard.</p>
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
    <div className="p-4 space-y-6">
      <div className="text-center mb-8 transform hover:scale-105 transition-all duration-300">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-cyan-100 to-purple-100 bg-clip-text text-transparent mb-3 drop-shadow-2xl">
          Dashboard Keuangan
        </h1>
        <p className="text-cyan-100 text-lg drop-shadow-lg">Ringkasan aktivitas laporan Anda</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IncomeExpenseChart data={chartData} />
        <RecentTransactions transactions={recentTransactions} />
      </div>
    </div>
  )
}
