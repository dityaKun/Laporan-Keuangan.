import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/database'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const search = searchParams.get('q') || ''

  try {
    const sql = `
      SELECT id, id_project, kd_project, tahun, kode_iki
      FROM iki_data
      WHERE kode_iki LIKE ?
      ORDER BY kode_iki ASC
      LIMIT 10
    `
    const rows = await query(sql, [`%${search}%`])
    return NextResponse.json(rows)
  } catch (error: any) {
    console.error('Search IKI API error:', error.message || error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
