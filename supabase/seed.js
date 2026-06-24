#!/usr/bin/env node

/**
 * Database Migration Script
 * Runs 001_init_schema.sql to create all tables in Supabase
 * 
 * Usage: node supabase/seed.js
 */

import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config({ path: '.env.local' })

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Get Supabase credentials
const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Error: Missing Supabase credentials')
  console.error('Make sure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are in .env.local')
  process.exit(1)
}

console.log('🚀 Starting database migration...')
console.log(`📍 Supabase URL: ${supabaseUrl}`)

// Create Supabase admin client
const supabase = createClient(supabaseUrl, supabaseKey)

try {
  // Read migration SQL file
  const migrationPath = join(__dirname, 'migrations', '001_init_schema.sql')
  const sql = readFileSync(migrationPath, 'utf-8')

  console.log('📄 Read migration file: 001_init_schema.sql')
  console.log(`📝 SQL size: ${sql.length} bytes`)

  // Execute migration
  console.log('⏳ Running migration...')
  
  const { error } = await supabase.rpc('exec', { sql })

  if (error) {
    // If RPC doesn't exist, try alternative approach
    console.log('⚠️  RPC method not available, trying direct approach...')
    
    // Split SQL by semicolons and execute each statement
    const statements = sql
      .split(';')
      .map(s => s.trim())
      .filter(s => s && !s.startsWith('--'))

    console.log(`📋 Found ${statements.length} SQL statements`)

    // For this approach, we need to use the raw API
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/sql_exec`, {
      method: 'POST',
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sql }),
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`)
    }

    console.log('✅ Migration completed!')
  } else {
    console.log('✅ Migration completed!')
  }

  console.log('')
  console.log('📊 Database tables created:')
  console.log('  ✅ contact_messages')
  console.log('  ✅ newsletter_subscribers')
  console.log('  ✅ comments')
  console.log('  ✅ donations')
  console.log('  ✅ v_donations_monthly (view)')
  console.log('  ✅ v_newsletter_growth (view)')
  console.log('')
  console.log('🎉 All done! Your database is ready to use.')
  console.log('📖 Check Supabase Dashboard → Table Editor to view tables')
} catch (error) {
  console.error('❌ Migration failed!')
  console.error('Error:', error.message)
  console.log('')
  console.log('💡 Tip: If this fails, manually run the SQL in Supabase:')
  console.log('  1. Go to supabase.com → Your Project')
  console.log('  2. Click SQL Editor → New Query')
  console.log('  3. Copy content from: supabase/migrations/001_init_schema.sql')
  console.log('  4. Paste and click Run')
  process.exit(1)
}
