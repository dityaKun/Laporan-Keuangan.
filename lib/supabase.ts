import mysql, { RowDataPacket } from "mysql2/promise" // Import RowDataPacket

// Create a connection pool for efficient database connections
// This ensures connections are reused and managed properly.
const pool = mysql.createPool(process.env.DATABASE_URL || "")

export async function query(sql: string, values: any[] = []): Promise<RowDataPacket[]> {
  try {
    const [rows] = await pool.execute(sql, values)
    // Cast rows to RowDataPacket[] to ensure TypeScript knows it's an array
    return rows as RowDataPacket[]
  } catch (error) {
    console.error("Database query error:", error)
    throw error // Re-throw the error to be handled by the caller
  }
}
