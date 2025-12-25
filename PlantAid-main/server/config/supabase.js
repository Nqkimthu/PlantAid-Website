import 'dotenv/config'
import { createClient } from '@supabase/supabase-js'

// Use environment-specified Supabase URL (fallback to original project URL)
const supabaseUrl = process.env.SUPABASE_URL || 'https://zoutdkuoqlmlwoyutdhy.supabase.co'
const supabaseKey = process.env.SUPABASE_KEY
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY

// Regular client for user operations
export const supabase = createClient(supabaseUrl, supabaseKey)

// Admin client for operations that bypass RLS
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)
