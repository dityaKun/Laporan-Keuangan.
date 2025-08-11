import mysql, { RowDataPacket, FieldPacket, QueryResult } from "mysql2/promise"

// Create a connection pool for efficient database connections
// This ensures connections are reused and managed properly.
const pool = mysql.createPool(process.env.DATABASE_URL || "")

export async function query(sql: string, values: any[] = []): Promise<[QueryResult, FieldPacket[]]> {
  try {
    const [rows, fields] = await pool.execute(sql, values)
    return [rows, fields]
  } catch (error) {
    console.error("Database query error:", error)
    throw error
  }
}
