"use server"

import { query } from "@/lib/db"
import { RowDataPacket } from "mysql2/promise"

interface LaporanData {
  tanggal: string
  sumberDanaId: number
  akunId: number
  deskripsi: string
  nilai: string
  noIki: string
}

// Fungsi untuk submit laporan
export async function submitLaporan(data: LaporanData) {
  try {
    const { tanggal, sumberDanaId, akunId, deskripsi, nilai, noIki } = data

    if (!tanggal || !sumberDanaId || !akunId || !nilai) {
      return { success: false, message: "Data wajib (tanggal, sumber dana, akun, nilai) tidak boleh kosong." }
    }

    const parsedNilai = Number.parseFloat(nilai)
    if (isNaN(parsedNilai)) {
      return { success: false, message: "Nilai harus berupa angka yang valid." }
    }

    const sql = `
      INSERT INTO laporan (tanggal, sumber_dana_id, akun_id, deskripsi, nilai, no_iki)
      VALUES (?, ?, ?, ?, ?, ?)
    `
    const values = [tanggal, sumberDanaId, akunId, deskripsi, parsedNilai, noIki]

    const [result, fields] = await query(sql, values)

    if ('affectedRows' in result && 'insertId' in result) {
      return { 
        success: true, 
        message: "Laporan berhasil disimpan!", 
        data: {
          id: result.insertId,
          affectedRows: result.affectedRows
        }
      }
    } else {
      return { success: false, message: "Laporan berhasil disimpan, namun respons tidak sesuai format yang diharapkan." }
    }
  } catch (error: any) {
    console.error("Terjadi kesalahan saat menyimpan laporan:", String(error.message || error))
    return { success: false, message: `Terjadi kesalahan tak terduga: ${String(error.message || "Unknown error")}` }
  }
}

// Fungsi untuk mengambil semua laporan
export async function getAllLaporan() {
  try {
    const sql = `
      SELECT
        l.id,
        l.tanggal,
        l.deskripsi,
        l.nilai,
        l.no_iki,
        l.created_at,
        sd.keterangan AS sumber_dana_nama,
        a.keterangan AS akun_nama
      FROM laporan l
      JOIN sumber_dana sd ON l.sumber_dana_id = sd.id
      JOIN akun a ON l.akun_id = a.id
      ORDER BY l.created_at DESC
    `
    
    const [laporan, fields] = await query(sql)
    const plainData = JSON.parse(JSON.stringify(laporan))
    return { success: true, data: plainData }
  } catch (error: any) {
    console.error("Terjadi kesalahan saat mengambil laporan:", String(error.message || error))
    return { success: false, message: `Gagal mengambil laporan: ${String(error.message || "Unknown error")}` }
  }
}

// Fungsi untuk mengambil opsi sumber dana
export async function getSumberDanaOptions() {
  try {
    const sql = `SELECT id, keterangan AS nama_sumber_dana FROM sumber_dana ORDER BY keterangan ASC`
    const [options, fields] = await query(sql)
    const plainData = JSON.parse(JSON.stringify(options))
    return { success: true, data: plainData }
  } catch (error: any) {
    console.error("Terjadi kesalahan saat mengambil sumber dana options:", String(error.message || error))
    return { success: false, message: `Gagal mengambil sumber dana: ${String(error.message || "Unknown error")}` }
  }
}

// Fungsi untuk mengambil opsi akun
export async function getAkunOptions() {
  try {
    const sql = `SELECT id, keterangan AS nama_akun FROM akun ORDER BY keterangan ASC`
    const [options, fields] = await query(sql)
    const plainData = JSON.parse(JSON.stringify(options))
    return { success: true, data: plainData }
  } catch (error: any) {
    console.error("Terjadi kesalahan saat mengambil akun options:", String(error.message || error))
    return { success: false, message: `Gagal mengambil akun: ${String(error.message || "Unknown error")}` }
  }
}

// Fungsi untuk autocomplete search no IKI
export async function searchNoIKI(query: string) {
  try {
    if (!query || query.trim() === '') {
      return { success: true, data: [] }
    }

    const searchTerm = `%${query.trim()}%`
    const sql = `
      SELECT DISTINCT no_iki 
      FROM laporan 
      WHERE no_iki LIKE ? 
      ORDER BY no_iki ASC 
      LIMIT 10
    `
    
    const [results, fields] = await query(sql, [searchTerm])
    const plainData = JSON.parse(JSON.stringify(results))
    
    // Extract only no_iki values
    const noIKIList = plainData.map((item: any) => item.no_iki)
    
    return { success: true, data: noIKIList }
  } catch (error: any) {
    console.error("Terjadi kesalahan saat search no IKI:", String(error.message || error))
    return { success: false, message: `Gagal search no IKI: ${String(error.message || "Unknown error")}` }
  }
}

// Fungsi untuk mendapatkan semua no IKI yang unik
export async function getAllNoIKI() {
  try {
    const sql = `
      SELECT DISTINCT no_iki 
      FROM laporan 
      WHERE no_iki IS NOT NULL AND no_iki != ''
      ORDER BY no_iki ASC
    `
    
    const [results, fields] = await query(sql)
    const plainData = JSON.parse(JSON.stringify(results))
    
    // Extract only no_iki values
    const noIKIList = plainData.map((item: any) => item.no_iki)
    
    return { success: true, data: noIKIList }
  } catch (error: any) {
    console.error("Terjadi kesalahan saat mengambil semua no IKI:", String(error.message || error))
    return { success: false, message: `Gagal mengambil no IKI: ${String(error.message || "Unknown error")}` }
  }
}
