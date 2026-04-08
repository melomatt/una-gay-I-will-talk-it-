import { createClient } from './supabase/client'

export interface MiningReport {
  _id: string
  category: string
  description: string
  threatType: 'health' | 'environment' | 'both'
  operatorType: 'illegal' | 'legal_violating'
  impactLevel?: 'low' | 'medium' | 'high'
  licenseNumber?: string
  location: {
    lat: number
    lng: number
  } | null
  timestamp: string
  status: 'pending' | 'synced' | 'error'
  images: string[] // Base64 or local paths
  isAnonymous: boolean
  supabaseId?: string
}

let dbInstance: any = null;

const getDB = async () => {
  if (typeof window === 'undefined') return null;
  if (dbInstance) return dbInstance;
  
  const PouchDB = (await import('pouchdb-browser')).default;
  dbInstance = new PouchDB('mme_reports');
  return dbInstance;
}

export const saveReportLocally = async (report: Omit<MiningReport, '_id' | 'status' | 'timestamp'>) => {
  const db = await getDB();
  if (!db) return;
  
  const newReport: MiningReport = {
    ...report,
    _id: `report_${Date.now()}`,
    status: 'pending',
    timestamp: new Date().toISOString()
  }
  
  try {
    const response = await db.put(newReport)
    // Trigger sync immediately if online
    triggerSync()
    return response
  } catch (err) {
    console.error('Error saving report locally:', err)
    throw err
  }
}

export const getPendingReports = async (): Promise<MiningReport[]> => {
  const db = await getDB();
  if (!db) return [];
  
  try {
    const result = await db.allDocs({
      include_docs: true,
      startkey: 'report_',
      endkey: 'report_\uffff'
    })
    return result.rows.map((row: any) => row.doc as unknown as MiningReport)
  } catch (err) {
    console.error('Error fetching reports:', err)
    return []
  }
}

export const syncReportToSupabase = async (report: MiningReport) => {
  const supabase = createClient()
  
  // 0. Force Session Refresh (Ensures JWT is valid)
  const { data: { session }, error: refreshError } = await supabase.auth.refreshSession()
  if (refreshError) {
    console.error("[SYNC FAILED] Session refresh failed:", refreshError.message)
    throw new Error("AUTH_SESSION_EXPIRED")
  }

  const user = session?.user

  if (!user || !session?.access_token) {
    console.error("[SYNC DENIED] Valid authentication token missing.")
    throw new Error("AUTH_REQUIRED")
  }

  console.log(`[SYNC INITIATED] Archiving report ${report._id} with token starting: ${session.access_token.substring(0, 10)}...`)
  // 1. Upload Images to Bucket (Simplified Base64 to Blob)
  const imageUrls: string[] = []
  for (const imgBase64 of report.images) {
    try {
      const fileName = `${user?.id}/${report._id}/${Math.random()}.jpg`
      const blob = await (await fetch(imgBase64)).blob()
      
      const { data, error } = await supabase.storage
        .from('evidence_media')
        .upload(fileName, blob)
      
      if (data) {
        const { data: { publicUrl } } = supabase.storage
          .from('evidence_media')
          .getPublicUrl(data.path)
        imageUrls.push(publicUrl)
      }
    } catch (e) {
      console.warn('Image upload failed during sync:', e)
    }
  }

  // 2. Insert Record into Reports Table
  const { data, error } = await supabase
    .from('reports')
    .insert({
      reporter_id: user.id,
      category: report.category,
      description: report.description,
      threat_type: report.threatType,
      operator_type: report.operatorType,
      impact_level: report.impactLevel,
      license_number: report.licenseNumber,
      location: report.location,
      media_urls: imageUrls,
      is_anonymous: report.isAnonymous,
      status: 'pending' // Initial status
    })
    .select()
    .single()

  if (error) throw error

  const db = await getDB();
  if (db) {
    // 3. Update PouchDB status
    const doc = await db.get(report._id)
    await db.put({
      ...doc,
      status: 'synced',
      supabaseId: data.id
    })
  }

  return data
}

export const triggerSync = async () => {
  if (typeof window === 'undefined' || !navigator.onLine) return
  
  const pending = await getPendingReports()
  const unsynced = pending.filter((r: MiningReport) => r.status === 'pending')
  
  for (const report of unsynced) {
    try {
      await syncReportToSupabase(report)
      console.log(`[SYNC SUCCESS] Report ${report._id} archived in Supabase Command Center.`)
    } catch (err: any) {
      console.error(`[SYNC FAILED] Report ${report._id}:`, {
        message: err.message || "Unknown error",
        details: err.details || "No details provided",
        hint: err.hint || "No hint available",
        code: err.code || "N/A"
      })
    }
  }
}

// Global Sync Listeners
if (typeof window !== 'undefined') {
  window.addEventListener('online', triggerSync)
}
