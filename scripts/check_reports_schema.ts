import { createClient } from '@/lib/supabase/client'

const supabase = createClient()

async function checkColumns() {
  const { data, error } = await supabase.from('reports').select('*').limit(1)
  if (error) {
    console.error("Error checking reports table:", error)
  } else {
    console.log("Reports columns found:", Object.keys(data[0] || {}))
  }
}

checkColumns()
