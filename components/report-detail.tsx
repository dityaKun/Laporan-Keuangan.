import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, DollarSign, FileText, Hash, Eye } from 'lucide-react'
import { Separator } from "@/components/ui/separator"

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

interface ReportDetailProps {
laporan: LaporanItem | null
}

// Helper function to format currency
const formatCurrency = (value: number) => {
return new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 0,
}).format(value)
}

// Helper function to format date
const formatDate = (dateString: string) => {
if (!dateString) return ""
const date = new Date(dateString)
return new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
}).format(date)
}

// Helper function to get label for sumber_dana (using the same logic as in form)
const getSumberDanaLabel = (value: string) => {
const labels: { [key: string]: string } = {
  "KAS BESAR": "KAS BESAR",
  "KAS KECIL": "KAS KECIL",
  "141-00-6657578-8 / MANDIRI": "141-00-6657578-8 / MANDIRI",
  "018-501-5900 / BCA": "018-501-5900 / BCA",
  "8900-88989 / BNI": "8900-88989 / BNI",
  "8220-420187 / BNI": "8220-420187 / BNI",
  "0261-012731 / BPD JAWA TIMUR": "0261-012731 / BPD JAWA TIMUR",
  "8601-1004053300 / BRI": "8601-1004053300 / BRI",
  "7280561066 / BSI": "7280561066 / BSI",
  "1006997119 / BUKOPIN": "1006997119 / BUKOPIN",
  "8800511128 / BUKOPIN SYARIAH": "8800511128 / BUKOPIN SYARIAH",
}
// Convert input value to uppercase for case-insensitive lookup
const upperCaseValue = (value || "").toUpperCase();
return labels[upperCaseValue] || value;
}

// Helper function to get label for akun (using the same logic as in form)
const getAkunLabel = (value: string) => {
const labels: { [key: string]: string } = {
  "TES MATERIAL": "TES MATERIAL",
  "BEBAN PENYUSUTAN MESIN PROYEK": "BEBAN PENYUSUTAN MESIN PROYEK",
  "BEBAN PENANGANAN LIMBAH": "BEBAN PENANGANAN LIMBAH",
  "BBM PROYEK": "BBM PROYEK",
  "SERVICE ALAT PROYEK": "SERVICE ALAT PROYEK",
  "SPARE PART ALAT PROYEK": "SPARE PART ALAT PROYEK",
  "BEBAN SERTIFIKASI": "BEBAN SERTIFIKASI",
  "PERALATAN PENUNJANG PROYEK": "PERALATAN PENUNJANG PROYEK",
  "BEBAN SEWA ALAT PROYEK": "BEBAN SEWA ALAT PROYEK",
  "BEBAN OVERHEAD LAINNYA": "BEBAN OVERHEAD LAINNYA",
  "BEBAN ANGKUT DAN DISTRIBUSI BARANG": "BEBAN ANGKUT DAN DISTRIBUSI BARANG",
  "GAJI, THR DAN BONUS KARYAWAN": "GAJI, THR DAN BONUS KARYAWAN",
  "GAJI LEMBUR": "GAJI LEMBUR",
  "BEBAN TUNJANGAN LAINNYA": "BEBAN TUNJANGAN LAINNYA",
  "PESANGON": "PESANGON",
  "BEBAN JASA PROFESSIONAL": "BEBAN JASA PROFESSIONAL",
  "GAJI OS": "GAJI OS",
  "BPJS KESEHATAN": "BPJS KESEHATAN",
  "BPJS TENAGA KERJA (JKM)": "BPJS TENAGA KERJA (JKM)",
  "BPJS TENAGA KERJA (JKK)": "BPJS TENAGA KERJA (JKK)",
  "BPJS TENAGA KERJA (JHT)": "BPJS TENAGA KERJA (JHT)",
  "BPJS TENAGA KERJA (JP)": "BPJS TENAGA KERJA (JP)",
  "BEBAN PELATIHAN": "BEBAN PELATIHAN",
  "BEBAN REKRUTMEN": "BEBAN REKRUTMEN",
  "BEBAN TELPHON": "BEBAN TELPHON",
  "BEBAN INTERNET": "BEBAN INTERNET",
  "BEBAN LISTRIK": "BEBAN LISTRIK",
  "BEBAN PDAM": "BEBAN PDAM",
  "BEBAN PULSA": "BEBAN PULSA",
  "IJIN USAHA": "IJIN USAHA",
  "PENGURUSAN SURAT LEGAL": "PENGURUSAN SURAT LEGAL",
  "BEBAN STNK": "BEBAN STNK",
  "BEBAN KIR": "BEBAN KIR",
  "BAYAR PBB": "BAYAR PBB",
  "RETRIBUSI PEMAKAIAN TANAH": "RETRIBUSI PEMAKAIAN TANAH",
  "PAJAK DAERAH LAIN": "PAJAK DAERAH LAIN",
  "IURANG KAMPUNG": "IURANG KAMPUNG",
  "IURAN ANGGOTA (LAIN-LAIN)": "IURAN ANGGOTA (LAIN-LAIN)",
  "IURAN ORGANISASI PROFESI": "IURAN ORGANISASI PROFESI",
  "PPN KMS": "PPN KMS",
  "RETRIBUSI LAIN": "RETRIBUSI LAIN",
  "BBM KENDARAAN": "BBM KENDARAAN",
  "BBM GENSET": "BBM GENSET",
  "BEBAN TIKET DAN PENGINAPAN": "BEBAN TIKET DAN PENGINAPAN",
  "TRANSPORTASI LOKAL": "TRANSPORTASI LOKAL",
  "TRANSPORTASI DAN AKOMODASI TAMU": "TRANSPORTASI DAN AKOMODASI TAMU",
  "PARKIR": "PARKIR",
  "BAYAR TOL": "BAYAR TOL",
  "ALAT TULIS KANTOR": "ALAT TULIS KANTOR",
  "PERALATAN & PERLENGKAPAN KANTOR": "PERALATAN & PERLENGKAPAN KANTOR",
  "MATERAI": "MATERAI",
  "BEBAN ADMINISTRASI KANTOR LAINNYA": "BEBAN ADMINISTRASI KANTOR LAINNYA",
  "PERLENGKAPAN DAN BAHAN DAPUR": "PERLENGKAPAN DAN BAHAN DAPUR",
  "PERALATAN & BAHAN KEBERSIHAN": "PERALATAN & BAHAN KEBERSIHAN",
  "AIR MINUM": "AIR MINUM",
  "PERLENGKAPAN KANTOR LAINNYA": "PERLENGKAPAN KANTOR LAINNYA",
  "MAKAN BERSAMA": "MAKAN BERSAMA",
  "KONSUMSI RAPAT": "KONSUMSI RAPAT",
  "KIRIM DOKUMEN": "KIRIM DOKUMEN",
  "KIRIM BARANG": "KIRIM BARANG",
  "BEBAN SEWA KENDARAAN": "BEBAN SEWA KENDARAAN",
  "BEBAN SEWA GEDUNG": "BEBAN SEWA GEDUNG",
  "BEBAN SEWA LAINYA": "BEBAN SEWA LAINYA",
  "BEBAN PENYUSUTAN BANGUNAN": "BEBAN PENYUSUTAN BANGUNAN",
  "BEBAN PENYUSUTAN INVENTARIS KANTOR": "BEBAN PENYUSUTAN INVENTARIS KANTOR",
  "BEBAN PENYUSUTAN KENDARAAN": "BEBAN PENYUSUTAN KENDARAAN",
  "BEBAN PENYUSUTAN MEUBEL": "BEBAN MEUBEL",
  "BEBAN AMORTISASI HAK PATEN": "BEBAN AMORTISASI HAK PATEN",
  "SERVICE KENDARAAN": "SERVICE KENDARAAN",
  "SPARE PART KENDARAAN": "SPARE PART KENDARAAN",
  "PEMELIHARAAN KENDARAAN LAIN-LAIN": "PEMELIHARAAN KENDARAAN LAIN-LAIN",
  "PERBAIKAN BANGUNAN": "PERBAIKAN BANGUNAN",
  "PEMELIHARAAN GEDUNG LAINNYA": "PEMELIHARAAN GEDUNG LAINNYA",
  "SPARE PART ELEKTRONIK": "SPARE PART ELEKTRONIK",
  "SERVICE ELEKTRONIK": "SERVICE ELEKTRONIK",
  "SERVICE MEUBEL": "SERVICE MEUBEL",
  "SPARE PART MEUBEL": "SPARE PART MEUBEL",
  "BEBAN PINJAMAN BANK": "BEBAN PINJAMAN BANK",
  "BEBAN ASURANSI KENDARAAN": "BEBAN ASURANSI KENDARAAN",
  "BEBAN ASURANSI KEBAKARAN": "BEBAN ASURANSI KEBAKARAN",
  "BEBAN ASURANSI LAINNYA": "BEBAN ASURANSI LAINNYA",
  "TALI ASIH KARYAWAN": "TALI ASIH KARYAWAN",
  "ZAKAT": "ZAKAT",
  "HEWAN QURBAN": "HEWAN QURBAN",
  "SEDEKAH": "SEDEKAH",
  "CSR": "CSR",
  "KEBUTUHAN TAMU": "KEBUTUHAN TAMU",
  "BEBAN KEBUTUHAN DIREKSI": "BEBAN KEBUTUHAN DIREKSI",
  "BEBAN SERAGAM": "BEBAN SERAGAM",
  "KEBUTUHAN UMUM LAINNYA": "KEBUTUHAN UMUM LAINNYA",
}
// Convert input value to uppercase for case-insensitive lookup
const upperCaseValue = (value || "").toUpperCase();
return labels[upperCaseValue] || value;
}

export function ReportDetail({ laporan }: ReportDetailProps) {
if (laporan) {
  console.log("Detail Laporan - Sumber Dana:", laporan.sumber_dana);
  console.log("Detail Laporan - Akun:", laporan.akun);
}
if (!laporan) {
  return (
    <Card className="h-full shadow-2xl border-0 backdrop-blur-md bg-gradient-to-br from-white/95 via-gray-50/90 to-white/95">
      <CardHeader className="bg-gradient-to-r from-black via-indigo-900 to-purple-900 text-white rounded-t-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-white/5 to-black/30" />
        <div className="relative z-10 flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-white/20 to-black/20 rounded-lg">
            <Eye className="h-6 w-6" />
          </div>
          <CardTitle className="text-xl">Detail Laporan</CardTitle>
        </div>
        <CardDescription className="text-indigo-100 mt-2">Pilih laporan dari daftar untuk melihat detailnya.</CardDescription>
      </CardHeader>
      <CardContent className="p-6 text-center text-gray-600">
        <p>Tidak ada laporan yang dipilih.</p>
      </CardContent>
    </Card>
  )
}

return (
  <Card className="h-full shadow-2xl border-0 backdrop-blur-md bg-gradient-to-br from-white/95 via-gray-50/90 to-white/95">
    <CardHeader className="bg-gradient-to-r from-black via-indigo-900 to-purple-900 text-white rounded-t-xl relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-white/5 to-black/30" />
      <div className="relative z-10 flex items-center gap-3">
        <div className="p-2 bg-gradient-to-br from-white/20 to-black/20 rounded-lg">
          <Eye className="h-6 w-6" />
        </div>
        <CardTitle className="text-xl">Detail Laporan</CardTitle>
      </div>
      <CardDescription className="text-indigo-100 mt-2">Detail lengkap laporan yang dipilih.</CardDescription>
    </CardHeader>
    <CardContent className="p-8 bg-gradient-to-br from-white via-gray-50 to-white space-y-8">
      {/* Data Dasar Section */}
      <div className="space-y-6 bg-gradient-to-r from-blue-50 via-gray-100 to-cyan-50 p-6 rounded-2xl border border-blue-200 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-blue-100 to-black/10 rounded-lg">
            <Calendar className="h-5 w-5 text-blue-600" />
          </div>
          <h4 className="font-bold text-gray-900 text-lg">Data Dasar</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-12">
          <div className="space-y-2">
            <p className="text-sm text-gray-900 font-medium">Tanggal Laporan</p>
            <p className="font-semibold text-gray-900">{formatDate(laporan.tanggal)}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-gray-900 font-medium">Sumber Dana</p>
            <Badge className="bg-gradient-to-r from-green-500 via-black to-emerald-500 text-white px-3 py-1">
              {getSumberDanaLabel(laporan.sumber_dana)}
            </Badge>
          </div>
        </div>
      </div>

      <Separator className="my-6" />

      {/* Detail Laporan Section */}
      <div className="space-y-6 bg-gradient-to-r from-purple-50 via-gray-100 to-pink-50 p-6 rounded-2xl border border-purple-200 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-purple-100 to-black/10 rounded-lg">
            <FileText className="h-5 w-5 text-purple-600" />
          </div>
          <h4 className="font-bold text-gray-900 text-lg">Detail Laporan</h4>
        </div>

        <div className="space-y-6 pl-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <p className="text-sm text-gray-900 font-medium">Kategori Akun</p>
              <Badge className="bg-gradient-to-r from-purple-500 via-black to-indigo-500 text-white px-3 py-1">
                {getAkunLabel(laporan.akun)}
              </Badge>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-900 font-medium">No. IKI</p>
              <p className="font-bold font-mono text-gray-900 bg-gradient-to-r from-gray-100 to-gray-200 px-3 py-2 rounded-lg border">
                {laporan.no_iki}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-gray-900 font-medium">Deskripsi</p>
            <div className="bg-gradient-to-br from-white to-gray-100 p-4 rounded-xl border-2 border-gray-100 shadow-sm">
              <p className="text-sm leading-relaxed text-gray-900">{laporan.deskripsi}</p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-gray-900 font-medium">Nilai</p>
            <p className="text-3xl font-bold bg-gradient-to-r from-green-600 via-black to-emerald-600 bg-clip-text text-transparent">
              {formatCurrency(laporan.nilai)}
            </p>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
)
}
