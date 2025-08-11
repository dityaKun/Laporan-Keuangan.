import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Clock } from 'lucide-react'

interface LaporanItem {
id: string
tanggal: string
sumber_dana: string
akun: string
deskripsi: string
nilai: number
no_iki: string
created_at: string
}

interface RecentTransactionsProps {
transactions: LaporanItem[]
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
  day: "numeric",
  month: "short",
}).format(date)
}

const getSumberDanaLabel = (value: string) => {
const labels: { [key: string]: string } = {
  "KAS BESAR": "KAS BESAR",
  "KAS KECIL": "KAS KECIL",
  "141-00-6657578-8 / MANDIRI": "MANDIRI",
  "018-501-5900 / BCA": "BCA",
  "8900-88989 / BNI": "BNI",
  "8220-420187 / BNI": "BNI",
  "0261-012731 / BPD JAWA TIMUR": "BPD JATIM",
  "8601-1004053300 / BRI": "BRI",
  "7280561066 / BSI": "BSI",
  "1006997119 / BUKOPIN": "BUKOPIN",
  "8800511128 / BUKOPIN SYARIAH": "BUKOPIN SYARIAH",
}
const upperCaseValue = (value || "").toUpperCase();
return labels[upperCaseValue] || value;
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
return (
  <Card className="shadow-2xl border-0 backdrop-blur-md bg-gradient-to-br from-white/95 via-gray-50/90 to-white/95 transform hover:scale-[1.02] transition-all duration-500">
    <CardHeader>
      <CardTitle className="flex items-center gap-2 text-gray-900">
        <Clock className="h-5 w-5 text-purple-600" />
        Transaksi Terbaru
      </CardTitle>
    </CardHeader>
    <CardContent className="p-0">
      {transactions.length === 0 ? (
        <div className="text-center py-8 text-gray-600">Tidak ada transaksi terbaru.</div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="text-gray-900">Tanggal</TableHead>
              <TableHead className="text-gray-900">Sumber</TableHead>
              <TableHead className="text-right text-gray-900">Nilai</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium text-gray-900">{formatDate(item.tanggal)}</TableCell>
                <TableCell>
                  <Badge className="bg-gradient-to-r from-green-500 via-black to-emerald-500 text-white">
                    {getSumberDanaLabel(item.sumber_dana)}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-semibold text-red-600">
                  -{formatCurrency(item.nilai)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </CardContent>
  </Card>
)
}
