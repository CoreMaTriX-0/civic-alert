'use client'

export function EnvTest() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
      <h3 className="font-semibold text-blue-800 mb-2">Environment Variables Debug</h3>
      <div className="text-sm text-blue-700 space-y-1">
        <p><strong>SUPABASE_URL:</strong> {supabaseUrl || 'undefined'}</p>
        <p><strong>SUPABASE_KEY:</strong> {supabaseKey ? `${supabaseKey.substring(0, 20)}...` : 'undefined'}</p>
        <p><strong>Is Configured:</strong> {
          supabaseUrl && supabaseKey && 
          supabaseUrl !== 'https://placeholder.supabase.co' && 
          supabaseKey !== 'placeholder_key' ? 'YES' : 'NO'
        }</p>
      </div>
    </div>
  )
}