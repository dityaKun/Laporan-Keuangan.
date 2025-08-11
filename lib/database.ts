import mysql from 'mysql2/promise'

const pool = mysql.createPool({
  uri: process.env.DATABASE_URL,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

export async function query(sql: string, params: any[] = []) {
  try {
    const [rows] = await pool.execute(sql, params)
    return rows
  } catch (error) {
    console.error('Database query error:', error)
    throw error
  }
}

export async function transaction(queries: { sql: string; params?: any[] }[]) {
  const connection = await pool.getConnection()
  try {
    await connection.beginTransaction()
    const results = []
    for (const q of queries) {
      const [rows] = await connection.execute(q.sql, q.params || [])
      results.push(rows)
    }
    await connection.commit()
    return results
  } catch (error) {
    await connection.rollback()
    throw error
  } finally {
    connection.release()
  }
}
