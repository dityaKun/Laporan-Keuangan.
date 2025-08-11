import { query } from '@/lib/supabase'

export interface IkiData {
  id: number
  id_project: string
  kd_project: string
  tahun: number
  kode_iki: string
}

export async function getIkiData(): Promise<IkiData[]> {
  try {
    const sql = 'SELECT id, id_project, kd_project, tahun, kode_iki FROM iki_data ORDER BY kode_iki ASC'
    const rows = await query(sql)
    return rows as IkiData[]
  } catch (error) {
    console.error('Error fetching IKI data:', error)
    return []
  }
}

export async function searchIkiData(searchTerm: string): Promise<IkiData[]> {
  try {
    const sql = 'SELECT id, id_project, kd_project, tahun, kode_iki FROM iki_data WHERE kode_iki LIKE ? ORDER BY kode_iki ASC LIMIT 10'
    const rows = await query(sql, [`%${searchTerm}%`])
    return rows as IkiData[]
  } catch (error) {
    console.error('Error searching IKI data:', error)
    return []
  }
}
