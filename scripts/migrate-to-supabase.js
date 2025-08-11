// Migration script untuk Supabase
const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

async function createTables() {
  try {
    // Create laporan table
    await supabase.rpc('create_laporan_table')
    
    // Create iki table
    await supabase.rpc('create_iki_table')
    
    console.log('✅ Tables created successfully')
  } catch (error) {
    console.error('❌ Error creating tables:', error)
  }
}

createTables()
