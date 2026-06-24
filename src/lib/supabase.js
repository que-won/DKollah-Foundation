/**
 * Supabase Client for Frontend
 * Uses VITE_SUPABASE_PUBLISHABLE_KEY (safe to expose)
 * For backend operations, use SUPABASE_SERVICE_ROLE_KEY via API endpoints
 */

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Missing Supabase credentials. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.local'
  )
}

export const supabase = createClient(supabaseUrl, supabaseKey)

/**
 * Example Usage:
 * 
 * import { supabase } from '@/lib/supabase'
 * 
 * // Get approved comments (public data)
 * const { data, error } = await supabase
 *   .from('comments')
 *   .select('*')
 *   .eq('post_id', 1)
 *   .eq('approved', true)
 * 
 * if (error) console.error(error)
 * else console.log(data)
 */
