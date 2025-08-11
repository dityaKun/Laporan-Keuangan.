"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp } from 'lucide-react'

interface ChartData {
  name: string;
  totalNilai: number; // Assuming this is total expense
}

interface IncomeExpenseChartProps {
  data: ChartData[];
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value)
}

export function IncomeExpenseChart({ data }: IncomeExpenseChartProps) {
  // Add a mock income for each month for demonstration
  const chartDataWithIncome = data.map(item => ({
    ...item,
    income: 5000000 // Example fixed income per month
  }));

  return (
    <Card className="shadow-2xl border-0 backdrop-blur-md bg-gradient-to-br from-white/95 via-gray-50/90 to-white/95 transform hover:scale-[1.02] transition-all duration-500">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-gray-900">
          <TrendingUp className="h-5 w-5 text-blue-600" />
          Ringkasan Keuangan Bulanan
        </CardTitle>
      </CardHeader>
      <CardContent className="h-[300px] p-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartDataWithIncome}
            margin={{
              top: 20,
              right: 10,
              left: 10,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis stroke="#6b7280" tickFormatter={value => formatCurrency(value)} />
            <Tooltip formatter={(value: number) => formatCurrency(value)} />
            <Bar dataKey="income" fill="#22c55e" name="Pemasukan" /> {/* Green for Income */}
            <Bar dataKey="totalNilai" fill="#ef4444" name="Pengeluaran" /> {/* Red for Expense */}
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
