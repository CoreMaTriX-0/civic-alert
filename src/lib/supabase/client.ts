import { createBrowserClient } from '@supabase/ssr'

export const createClient = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  // Check if credentials are properly configured
  if (!supabaseUrl || !supabaseAnonKey || 
      supabaseUrl === 'your_supabase_url_here' || 
      supabaseUrl === 'https://placeholder.supabase.co' ||
      supabaseAnonKey === 'your_supabase_anon_key_here' ||
      supabaseAnonKey === 'placeholder_key') {
    console.warn('⚠️  Supabase credentials not configured. Please update your .env.local file.')
    // Return a mock client that won't cause errors
    return createBrowserClient(
      'https://placeholder.supabase.co',
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBsYWNlaG9sZGVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE2OTM5MzYwMDAsImV4cCI6MjAwOTUxMjAwMH0.placeholder'
    )
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}