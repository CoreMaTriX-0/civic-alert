'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'
import { AlertCircle, CheckCircle, XCircle, Loader2 } from 'lucide-react'

interface TestResult {
  test: string
  status: 'loading' | 'success' | 'error'
  message: string
  details?: any
}

export function SupabaseProjectDiagnostic() {
  const [tests, setTests] = useState<TestResult[]>([])
  const [running, setRunning] = useState(false)
  const supabase = createClient()

  const updateTest = (testName: string, status: 'loading' | 'success' | 'error', message: string, details?: any) => {
    setTests(prev => {
      const existing = prev.find(t => t.test === testName)
      if (existing) {
        existing.status = status
        existing.message = message
        existing.details = details
        return [...prev]
      } else {
        return [...prev, { test: testName, status, message, details }]
      }
    })
  }

  const runDiagnostics = async () => {
    setRunning(true)
    setTests([])

    // Test 1: Environment Variables
    updateTest('env-vars', 'loading', 'Checking environment variables...')
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      
      if (!supabaseUrl || !supabaseKey) {
        updateTest('env-vars', 'error', 'Missing environment variables', {
          url: supabaseUrl ? 'Present' : 'Missing',
          key: supabaseKey ? 'Present' : 'Missing'
        })
      } else if (!supabaseUrl.includes('supabase.co')) {
        updateTest('env-vars', 'error', 'Invalid Supabase URL format', { url: supabaseUrl })
      } else {
        updateTest('env-vars', 'success', 'Environment variables are properly configured', {
          url: supabaseUrl,
          keyLength: supabaseKey.length
        })
      }
    } catch (error) {
      updateTest('env-vars', 'error', 'Error checking environment variables', error)
    }

    // Test 2: Basic Connection
    updateTest('connection', 'loading', 'Testing basic Supabase connection...')
    try {
      const { error } = await supabase.from('_realtime_heartbeat').select('*').limit(1)
      
      if (error && error.code === 'PGRST116') {
        // This is expected - table doesn't exist but connection works
        updateTest('connection', 'success', 'Supabase connection established', {
          message: 'Basic connection test passed'
        })
      } else if (error) {
        updateTest('connection', 'error', 'Supabase connection failed', {
          code: error.code,
          message: error.message,
          details: error.details
        })
      } else {
        updateTest('connection', 'success', 'Supabase connection established')
      }
    } catch (error: any) {
      updateTest('connection', 'error', 'Connection test failed', {
        message: error.message,
        stack: error.stack
      })
    }

    // Test 3: Auth Service
    updateTest('auth-service', 'loading', 'Testing auth service availability...')
    try {
      const { data, error } = await supabase.auth.getSession()
      
      if (error) {
        updateTest('auth-service', 'error', 'Auth service error', {
          code: error.status,
          message: error.message
        })
      } else {
        updateTest('auth-service', 'success', 'Auth service is available', {
          hasSession: !!data.session,
          user: data.session?.user?.email || 'No user'
        })
      }
    } catch (error: any) {
      updateTest('auth-service', 'error', 'Auth service test failed', error)
    }

    // Test 4: OAuth Providers
    updateTest('oauth-providers', 'loading', 'Testing OAuth provider configuration...')
    try {
      // Try to initiate OAuth (this will fail if provider not enabled)
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
          redirectTo: 'http://localhost:3000/test',  // Dummy URL
          skipBrowserRedirect: true  // Don't actually redirect
        },
      })

      if (error) {
        if (error.message.includes('provider is not enabled')) {
          updateTest('oauth-providers', 'error', 'GitHub provider not enabled in Supabase Dashboard', {
            errorCode: error.message,
            solution: 'Enable GitHub provider in Supabase Auth settings'
          })
        } else {
          updateTest('oauth-providers', 'error', 'OAuth provider configuration issue', {
            message: error.message,
            code: error.status
          })
        }
      } else {
        updateTest('oauth-providers', 'success', 'OAuth providers configured correctly')
      }
    } catch (error: any) {
      updateTest('oauth-providers', 'error', 'OAuth provider test failed', error)
    }

    // Test 5: Project Status
    updateTest('project-status', 'loading', 'Checking project status...')
    try {
      // Try to get project info via API
      const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/`, {
        headers: {
          'apikey': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
          'Authorization': `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!}`
        }
      })

      if (response.ok) {
        updateTest('project-status', 'success', 'Project is active and accessible', {
          status: response.status,
          statusText: response.statusText
        })
      } else if (response.status === 401) {
        updateTest('project-status', 'error', 'Authentication failed - check API key', {
          status: response.status,
          statusText: response.statusText
        })
      } else if (response.status === 404) {
        updateTest('project-status', 'error', 'Project not found - check URL', {
          status: response.status,
          statusText: response.statusText
        })
      } else {
        updateTest('project-status', 'error', 'Project access issue', {
          status: response.status,
          statusText: response.statusText
        })
      }
    } catch (error: any) {
      updateTest('project-status', 'error', 'Project status check failed', {
        message: error.message
      })
    }

    setRunning(false)
  }

  const getStatusIcon = (status: TestResult['status']) => {
    switch (status) {
      case 'loading': return <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
      case 'success': return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'error': return <XCircle className="w-4 h-4 text-red-500" />
    }
  }

  const getStatusColor = (status: TestResult['status']) => {
    switch (status) {
      case 'loading': return 'border-blue-200 bg-blue-50'
      case 'success': return 'border-green-200 bg-green-50'
      case 'error': return 'border-red-200 bg-red-50'
    }
  }

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          Supabase Project Diagnostics
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button 
          onClick={runDiagnostics}
          disabled={running}
          className="w-full"
        >
          {running ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Running Diagnostics...
            </>
          ) : (
            'Run Full Diagnostic'
          )}
        </Button>

        <div className="space-y-3">
          {tests.map((test) => (
            <div 
              key={test.test}
              className={`p-4 rounded-lg border-2 ${getStatusColor(test.status)}`}
            >
              <div className="flex items-center gap-3 mb-2">
                {getStatusIcon(test.status)}
                <span className="font-semibold capitalize">
                  {test.test.replace('-', ' ')}
                </span>
              </div>
              
              <p className="text-sm mb-2">{test.message}</p>
              
              {test.details && (
                <details className="text-xs">
                  <summary className="cursor-pointer font-medium mb-1">
                    View Details
                  </summary>
                  <pre className="bg-white p-2 rounded border overflow-auto">
                    {JSON.stringify(test.details, null, 2)}
                  </pre>
                </details>
              )}
            </div>
          ))}
        </div>

        {tests.length > 0 && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold mb-2">Quick Solutions:</h3>
            <ul className="text-sm space-y-1">
              {tests.some(t => t.status === 'error' && t.test === 'oauth-providers') && (
                <li>• Enable GitHub provider in Supabase Dashboard → Auth → Settings → Auth Providers</li>
              )}
              {tests.some(t => t.status === 'error' && t.test === 'env-vars') && (
                <li>• Check your .env.local file for correct Supabase URL and API key</li>
              )}
              {tests.some(t => t.status === 'error' && t.test === 'connection') && (
                <li>• Verify your Supabase project is active and not paused</li>
              )}
              {tests.some(t => t.status === 'error' && t.test === 'project-status') && (
                <li>• Check if there are billing issues or project suspension</li>
              )}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}