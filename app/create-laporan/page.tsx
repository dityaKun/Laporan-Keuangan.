"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Calendar, DollarSign, FileText, Hash, ChevronLeft, ChevronRight, CheckCircle, Eye, Edit, Send, List } from 'lucide-react'
import Link from "next/link"
import { submitLaporan, getSumberDanaOptions, getAkunOptions } from "@/app/actions"
import { useRouter } from "next/navigation"
import { IkiAutocomplete } from "@/components/iki-autocomplete"

interface FormDataState {
  tanggal: string
  sumberDanaId: number | null
  akunId: number | null
  deskripsi: string
  nilai: string
  noIki: string
}

interface LaporanDataForSubmission {
  tanggal: string
  sumberDanaId: number
  akunId: number
  deskripsi: string
  nilai: string
  noIki: string
}

interface Option {
  id: number;
  name: string;
}

export default function FormLaporan() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState<FormDataState>({
    tanggal: "",
    sumberDanaId: null,
    akunId: null,
    deskripsi: "",
    nilai: "",
    noIki: "",
  })
  const [sumberDanaOptions, setSumberDanaOptions] = useState<Option[]>([])
  const [akunOptions, setAkunOptions] = useState<Option[]>([])
  const [loadingOptions, setLoadingOptions] = useState(true)
  const [errorOptions, setErrorOptions] = useState<string | null>(null)

  const router = useRouter()

  useEffect(() => {
    const fetchOptions = async () => {
      setLoadingOptions(true)
      setErrorOptions(null)
      try {
        const [sdRes, akunRes] = await Promise.all([
          getSumberDanaOptions(),
          getAkunOptions()
        ])

        if (sdRes.success && sdRes.data) {
          setSumberDanaOptions(sdRes.data.map((item: { id: number; nama_sumber_dana: string }) => ({ id: item.id, name: item.nama_sumber_dana })))
        } else {
          setErrorOptions(sdRes.message || "Gagal memuat opsi sumber dana.")
        }

        if (akunRes.success && akunRes.data) {
          setAkunOptions(akunRes.data.map((item: { id: number; nama_akun: string }) => ({ id: item.id, name: item.nama_akun })))
        } else {
          setErrorOptions(akunRes.message || "Gagal memuat opsi akun.")
        }
      } catch (err: any) {
        setErrorOptions(`Gagal mengambil opsi: ${err.message || "Unknown error"}`)
      } finally {
        setLoadingOptions(false)
      }
    }
    fetchOptions()
  }, [])

  const updateFormData = (field: keyof FormDataState, value: string | number | null) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep === 1 && formData.tanggal && formData.sumberDanaId !== null) {
      setCurrentStep(2)
    } else if (currentStep === 2 && formData.akunId !== null && formData.deskripsi && formData.nilai && formData.noIki) {
      setCurrentStep(3)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    if (!isStep2Valid) {
      alert("Mohon lengkapi semua data detail laporan.")
      return
    }

    console.log("Mengirim data laporan:", formData)

    try {
      const result = await submitLaporan(formData as LaporanDataForSubmission)
      console.log("Hasil submit laporan:", result)

      if (result.success) {
        setIsSubmitted(true)
        console.log("Laporan berhasil disimpan di database:", result.data)
        router.push("/")
        router.refresh()
      } else {
        console.error("Server error:", result.message)
        alert(`❌ Gagal mengirim laporan: ${result.message}`)
      }
    } catch (error) {
      console.error("Fetch error:", error)
      alert("❌ Error saat menghubungi server.")
    }
  }

  const formatCurrency = (value: string) => {
    if (!value) return "Rp 0"
    const number = Number.parseInt(value)
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number)
  }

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

  const getOptionNameById = (options: Option[], id: number | null) => {
    return options.find(opt => opt.id === id)?.name || "N/A";
  }

  const isStep1Valid = formData.tanggal && formData.sumberDanaId !== null
  const isStep2Valid = formData.akunId !== null && formData.deskripsi && formData.nilai && formData.noIki

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return "Data Dasar"
      case 2:
        return "Detail Laporan"
      case 3:
        return "Review Laporan"
      default:
        return ""
    }
  }

  if (loadingOptions) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 text-white">
        <Card className="max-w-md w-full shadow-2xl border-0 backdrop-blur-sm bg-gradient-to-br from-white/90 to-gray-100/80 text-gray-800">
          <CardHeader>
            <CardTitle className="text-blue-600 flex items-center gap-2">
              <List className="h-6 w-6 animate-spin" /> Memuat Opsi...
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>Sedang mengambil data opsi dropdown dari database.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (errorOptions) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4 text-white">
        <Card className="max-w-md w-full shadow-2xl border-0 backdrop-blur-sm bg-gradient-to-br from-white/90 to-gray-100/80 text-gray-800">
          <CardHeader>
            <CardTitle className="text-red-600 flex items-center gap-2">
              <List className="h-6 w-6" /> Error Memuat Opsi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>{errorOptions}</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isSubmitted) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4">
        <Card className="max-w-md w-full shadow-2xl border-0 backdrop-blur-sm bg-gradient-to-br from-white/90 to-gray-100/80 transform hover:scale-105 transition-all duration-500">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-emerald-400 via-black to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <CheckCircle className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 via-black to-cyan-600 bg-clip-text text-transparent mb-3">
              Laporan Terkirim!
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Laporan Anda telah berhasil dikirim dan akan diproses segera.
            </p>
            <div className="space-y-4">
              <Button
                onClick={() => {
                  setIsSubmitted(false)
                  setCurrentStep(1)
                  setFormData({
                    tanggal: "",
                    sumberDanaId: null,
                    akunId: null,
                    deskripsi: "",
                    nilai: "",
                    noIki: "",
                  })
                }}
                className="w-full bg-gradient-to-r from-emerald-500 via-black to-cyan-500 hover:from-emerald-600 hover:via-gray-900 hover:to-cyan-600 transform hover:scale-105 transition-all duration-300 shadow-lg text-white"
              >
                Buat Laporan Baru
              </Button>
              <Link href="/" passHref>
                <Button
                  variant="outline"
                  className="w-full flex items-center gap-2 bg-gradient-to-r from-white to-gray-100 border-2 border-gray-300 hover:border-gray-400 transform hover:scale-105 transition-all duration-300"
                >
                  <Eye className="h-4 w-4" />
                  Lihat Rekap Laporan
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="text-center mb-8 transform hover:scale-105 transition-all duration-300">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-cyan-100 to-purple-100 bg-clip-text text-transparent mb-3 drop-shadow-2xl">
          Form Laporan
        </h1>
        <p className="text-cyan-100 text-lg drop-shadow-lg">Silakan lengkapi data laporan Anda</p>
      </div>
      <div className="mb-8 backdrop-blur-sm bg-gradient-to-r from-black/20 via-white/10 to-black/20 p-4 rounded-2xl border border-white/20">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-medium text-white">Langkah {currentStep} dari 3</span>
          <span className="text-sm text-cyan-100">{getStepTitle()}</span>
        </div>
        <Progress value={(currentStep / 3) * 100} className="h-3 bg-black/30" />
      </div>
      <Card className="shadow-2xl border-0 backdrop-blur-md bg-gradient-to-br from-white/95 via-gray-50/90 to-white/95 transform hover:scale-[1.02] transition-all duration-500">
        <CardHeader className="bg-gradient-to-r from-black via-indigo-900 to-purple-900 text-white rounded-t-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-white/5 to-black/30" />
          <div className="relative z-10">
            <CardTitle className="flex items-center gap-3 text-xl">
              {currentStep === 1 ? (
                <>
                  <div className="p-2 bg-gradient-to-br from-white/20 to-black/20 rounded-lg">
                    <Calendar className="h-6 w-6" />
                  </div>
                  Data Dasar Laporan
                </>
              ) : currentStep === 2 ? (
                <>
                  <div className="p-2 bg-gradient-to-br from-white/20 to-black/20 rounded-lg">
                    <FileText className="h-6 w-6" />
                  </div>
                  Detail Laporan
                </>
              ) : (
                <>
                  <div className="p-2 bg-gradient-to-br from-white/20 to-black/20 rounded-lg">
                    <Eye className="h-6 w-6" />
                  </div>
                  Review Laporan
                </>
              )}
            </CardTitle>
            <CardDescription className="text-indigo-100 mt-2">
              {currentStep === 1
                ? "Masukkan tanggal dan sumber dana laporan"
                : currentStep === 2
                  ? "Lengkapi informasi detail laporan Anda"
                  : "Periksa kembali data laporan sebelum mengirim"}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="p-8 bg-gradient-to-br from-white via-gray-50 to-white">
          {currentStep === 1 ? (
            <div className="space-y-8">
              {/* Tanggal */}
              <div className="space-y-3 transform hover:scale-105 transition-all duration-300">
                <Label htmlFor="tanggal" className="text-sm font-semibold flex items-center gap-3 text-gray-900">
                  <div className="p-2 bg-gradient-to-br from-blue-100 to-black/10 rounded-lg">
                    <Calendar className="h-4 w-4 text-blue-600" />
                  </div>
                  Tanggal Laporan
                </Label>
                <Input
                  id="tanggal"
                  type="date"
                  value={formData.tanggal}
                  onChange={(e) => updateFormData("tanggal", e.target.value)}
                  className="w-full border-2 border-gray-200 focus:border-blue-500 rounded-xl p-3 transition-all duration-300 bg-gradient-to-r from-white to-gray-50 text-gray-900 placeholder-gray-700"
                  required
                />
              </div>

              {/* Sumber Dana */}
              <div className="space-y-3 transform hover:scale-105 transition-all duration-300">
                <Label htmlFor="sumberDana" className="text-sm font-semibold flex items-center gap-3 text-gray-900">
                  <div className="p-2 bg-gradient-to-br from-green-100 to-black/10 rounded-lg">
                    <DollarSign className="h-4 w-4 text-green-600" />
                  </div>
                  Sumber Dana
                </Label>
                <Select
                  value={formData.sumberDanaId?.toString() || ""}
                  onValueChange={(value) => updateFormData("sumberDanaId", Number(value))}
                >
                  <SelectTrigger className="border-2 border-gray-200 focus:border-green-500 rounded-xl p-3 transition-all duration-300 bg-gradient-to-r from-white to-gray-50 text-gray-900 !important">
                    <SelectValue placeholder="Pilih sumber dana" />
                  </SelectTrigger>
                  <SelectContent>
                    {sumberDanaOptions.map((option) => (
                      <SelectItem key={option.id} value={option.id.toString()}>
                        {option.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          ) : currentStep === 2 ? (
            <div className="space-y-8">
              {/* Summary Card with Black Gradient */}
              <div className="bg-gradient-to-r from-blue-50 via-gray-100 to-purple-50 p-6 rounded-2xl border-2 border-blue-100 transform hover:scale-105 transition-all duration-300 shadow-lg">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-black rounded-full animate-pulse" />
                  Ringkasan Data Sebelumnya
                </h3>
                <div className="text-sm text-gray-900 space-y-2">
                  <p className="flex items-center gap-2">
                    <strong>Tanggal:</strong>
                    <Badge className="bg-gradient-to-r from-blue-500 to-black text-white">
                      {formatDate(formData.tanggal)}
                    </Badge>
                  </p>
                  <p className="flex items-center gap-2">
                    <strong>Sumber Dana:</strong>
                    <Badge className="bg-gradient-to-r from-green-500 to-black text-white">
                      {getOptionNameById(sumberDanaOptions, formData.sumberDanaId)}
                    </Badge>
                  </p>
                </div>
              </div>

              {/* Akun */}
              <div className="space-y-3 transform hover:scale-105 transition-all duration-300">
                <Label htmlFor="akun" className="text-sm font-semibold flex items-center gap-3 text-gray-900">
                  <div className="p-2 bg-gradient-to-br from-purple-100 to-black/10 rounded-lg">
                    <FileText className="h-4 w-4 text-purple-600" />
                  </div>
                  Akun
                </Label>
                <Select
                  value={formData.akunId?.toString() || ""}
                  onValueChange={(value) => updateFormData("akunId", Number(value))}
                >
                  <SelectTrigger className="border-2 border-gray-200 focus:border-purple-500 rounded-xl p-3 transition-all duration-300 bg-gradient-to-r from-white to-gray-50 text-gray-900 !important">
                    <SelectValue placeholder="Pilih kategori akun" />
                  </SelectTrigger>
                  <SelectContent>
                    {akunOptions.map((option) => (
                      <SelectItem key={option.id} value={option.id.toString()}>
                        {option.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Deskripsi */}
              <div className="space-y-3 transform hover:scale-105 transition-all duration-300">
                <Label htmlFor="deskripsi" className="text-sm font-semibold text-gray-900">
                  Deskripsi
                </Label>
                <Textarea
                  id="deskripsi"
                  placeholder="Masukkan deskripsi detail laporan..."
                  value={formData.deskripsi}
                  onChange={(e) => updateFormData("deskripsi", e.target.value)}
                  className="min-h-[120px] border-2 border-gray-200 focus:border-indigo-500 rounded-xl p-4 transition-all duration-300 bg-gradient-to-br from-white to-gray-50 text-gray-900 placeholder-gray-700"
                  required
                />
              </div>

              {/* Nilai */}
              <div className="space-y-3 transform hover:scale-105 transition-all duration-300">
                <Label htmlFor="nilai" className="text-sm font-semibold flex items-center gap-3 text-gray-900">
                  <div className="p-2 bg-gradient-to-br from-green-100 to-black/10 rounded-lg">
                    <DollarSign className="h-4 w-4 text-green-600" />
                  </div>
                  Nilai (Rupiah)
                </Label>
                <Input
                  id="nilai"
                  type="number"
                  placeholder="0"
                  value={formData.nilai}
                  onChange={(e) => updateFormData("nilai", e.target.value)}
                  className="w-full border-2 border-gray-200 focus:border-green-500 rounded-xl p-3 transition-all duration-300 bg-gradient-to-r from-white to-gray-50 text-gray-900 placeholder-gray-700"
                  required
                />
              </div>

              {/* No IKI */}
              <div className="space-y-3 transform hover:scale-105 transition-all duration-300">
                <Label htmlFor="noIki" className="text-sm font-semibold flex items-center gap-3 text-gray-900">
                  <div className="p-2 bg-gradient-to-br from-orange-100 to-black/10 rounded-lg">
                    <Hash className="h-4 w-4 text-orange-600" />
                  </div>
                  No. IKI
                </Label>
                <IkiAutocomplete
                  value={formData.noIki}
                  onValueChange={(value) => updateFormData("noIki", value)}
                  placeholder="Pilih nomor IKI"
                />
              </div>
            </div>
          ) : (
            /* Review Page */
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-indigo-50 via-gray-100 to-purple-50 p-6 rounded-2xl border-2 border-indigo-200 transform hover:scale-105 transition-all duration-300 shadow-lg">
                <h3 className="font-bold text-indigo-900 mb-3 flex items-center gap-3 text-lg">
                  <div className="p-2 bg-gradient-to-br from-indigo-100 to-black/10 rounded-lg">
                    <Eye className="h-5 w-5 text-indigo-600" />
                  </div>
                  Review Data Laporan
                </h3>
                <p className="text-indigo-700">Pastikan semua data sudah benar sebelum mengirim laporan.</p>
              </div>

              {/* Data Dasar Section with Black Gradient */}
              <div className="space-y-6 bg-gradient-to-r from-blue-50 via-gray-100 to-cyan-50 p-6 rounded-2xl border border-blue-200 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-blue-100 to-black/10 rounded-lg">
                    <Calendar className="h-5 w-5 text-blue-600" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-lg">Data Dasar</h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-12">
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-900 font-medium">Tanggal Laporan</Label>
                    <p className="font-semibold text-gray-900">{formatDate(formData.tanggal)}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-900 font-medium">Sumber Dana</Label>
                    <Badge className="bg-gradient-to-r from-green-500 via-black to-emerald-500 text-white px-3 py-1">
                      {getOptionNameById(sumberDanaOptions, formData.sumberDanaId)}
                    </Badge>
                  </div>
                </div>
              </div>

              <Separator className="my-6" />

              {/* Detail Laporan Section with Black Gradient */}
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
                      <Label className="text-sm text-gray-900 font-medium">Kategori Akun</Label>
                      <Badge className="bg-gradient-to-r from-purple-500 via-black to-indigo-500 text-white px-3 py-1">
                        {getOptionNameById(akunOptions, formData.akunId)}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm text-gray-900 font-medium">No. IKI</Label>
                      <p className="font-bold font-mono text-gray-900 bg-gradient-to-r from-gray-100 to-gray-200 px-3 py-2 rounded-lg border">
                        {formData.noIki}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm text-gray-900 font-medium">Deskripsi</Label>
                    <div className="bg-gradient-to-br from-white to-gray-100 p-4 rounded-xl border-2 border-gray-100 shadow-sm">
                      <p className="text-sm leading-relaxed text-gray-900">{formData.deskripsi}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm text-gray-900 font-medium">Nilai</Label>
                    <p className="text-3xl font-bold bg-gradient-to-r from-green-600 via-black to-emerald-600 bg-clip-text text-transparent">
                      {formatCurrency(formData.nilai)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>

        {/* Enhanced Navigation Buttons with Black Gradients */}
        <div className="flex justify-between items-center p-8 bg-gradient-to-r from-gray-50 via-gray-100 to-gray-50 rounded-b-xl">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center gap-2 bg-gradient-to-r from-white to-gray-100 border-2 border-gray-300 hover:border-gray-400 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:transform-none"
          >
            <ChevronLeft className="h-4 w-4" />
            Sebelumnya
          </Button>

          {currentStep === 1 ? (
            <Button
              onClick={nextStep}
              disabled={!isStep1Valid}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 via-black to-purple-600 hover:from-blue-700 hover:via-gray-900 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:transform-none text-white"
            >
              Selanjutnya
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : currentStep === 2 ? (
            <Button
              onClick={nextStep}
              disabled={!isStep2Valid}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-600 via-black to-pink-600 hover:from-purple-700 hover:via-gray-900 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:transform-none text-white"
            >
              Review Laporan
              <Eye className="h-4 w-4" />
            </Button>
          ) : (
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setCurrentStep(2)}
                className="flex items-center gap-2 bg-gradient-to-r from-white to-gray-100 border-2 border-orange-300 hover:border-orange-400 text-orange-600 hover:text-orange-700 transform hover:scale-105 transition-all duration-300"
              >
                <Edit className="h-4 w-4" />
                Edit
              </Button>
              <Button
                onClick={handleSubmit}
                className="flex items-center gap-2 bg-gradient-to-r from-green-600 via-black to-emerald-600 hover:from-green-700 hover:via-gray-900 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg text-white"
              >
                <Send className="h-4 w-4" />
                Kirim Laporan
              </Button>
            </div>
          )}
        </div>
      </Card>
      {/* Enhanced Footer */}
      <div className="text-center mt-8 text-cyan-100 drop-shadow-lg">
        <p>© 2025 Form Laporan - Sistem Pelaporan Terintegrasi</p>
      </div>
    </div>
  )
}
