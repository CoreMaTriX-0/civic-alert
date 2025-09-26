'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'

export function DebugOAuth() {
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const testGitHubOAuth = async () => {
    setLoading(true)
    setResult(null)
    
    try {
      console.log('🔍 Testing GitHub OAuth...')
      console.log('Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)
      console.log('Supabase Key:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'Present' : 'Missing')
      
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      if (error) {
        console.error('❌ GitHub OAuth Error:', error)
        setResult({
          success: false,
          error: error,
          details: {
            code: error.code,
            message: error.message,
            status: error.status,
          }
        })
      } else {
        console.log('✅ GitHub OAuth Success:', data)
        setResult({
          success: true,
          data: data
        })
      }
    } catch (err) {
      console.error('❌ Unexpected Error:', err)
      setResult({
        success: false,
        error: err,
        details: 'Unexpected error occurred'
      })
    } finally {
      setLoading(false)
    }
  }

  const checkSupabaseConnection = async () => {
    setLoading(true)
    setResult(null)
    
    try {
      console.log('🔍 Testing Supabase Connection...')
      
      // Test basic connection
      const { data, error } = await supabase.from('auth.users').select('count').limit(1)
      
      if (error) {
        console.error('❌ Supabase Connection Error:', error)
        setResult({
          success: false,
          test: 'supabase_connection',
          error: error,
          details: error.message
        })
      } else {
        console.log('✅ Supabase Connection Success')
        setResult({
          success: true,
          test: 'supabase_connection',
          message: 'Supabase connection is working'
        })
      }
    } catch (err) {
      console.error('❌ Connection Test Error:', err)
      setResult({
        success: false,
        test: 'supabase_connection',
        error: err,
        details: 'Connection test failed'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>🐛 OAuth Debug Tool</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button 
            onClick={testGitHubOAuth}
            disabled={loading}
            variant="outline"
          >
            {loading ? 'Testing...' : 'Test GitHub OAuth'}
          </Button>
          
          <Button 
            onClick={checkSupabaseConnection}
            disabled={loading}
            variant="outline"
          >
            {loading ? 'Testing...' : 'Test Supabase Connection'}
          </Button>
        </div>

        <div className="bg-gray-100 p-4 rounded-lg text-sm">
          <strong>Environment Check:</strong>
          <ul className="mt-2 space-y-1">
            <li>Supabase URL: {process.env.NEXT_PUBLIC_SUPABASE_URL || 'Missing'}</li>
            <li>Supabase Key: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'Present' : 'Missing'}</li>
            <li>Current URL: {typeof window !== 'undefined' ? window.location.origin : 'Server-side'}</li>
          </ul>
        </div>

        {result && (
          <div className={`p-4 rounded-lg ${result.success ? 'bg-green-100' : 'bg-red-100'}`}>
            <h3 className="font-semibold mb-2">
              {result.success ? '✅ Success' : '❌ Error'}
            </h3>
            <pre className="text-xs overflow-auto">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  )
}