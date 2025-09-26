'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { Github, Mail, Loader2 } from 'lucide-react'

interface OAuthButtonProps {
  provider: 'github' | 'google'
  variant?: 'outline' | 'default'
  size?: 'sm' | 'default' | 'lg'
  className?: string
  redirectTo?: string
}

const providerConfig = {
  github: {
    icon: Github,
    label: 'GitHub',
  },
  google: {
    icon: Mail,
    label: 'Google',
  },
}

export function OAuthButton({ 
  provider, 
  variant = 'outline',
  size = 'default',
  className = '',
  redirectTo = `${typeof window !== 'undefined' ? window.location.origin : ''}/auth/callback`
}: OAuthButtonProps) {
  const [loading, setLoading] = useState(false)
  const config = providerConfig[provider]
  const Icon = config.icon
  const supabase = createClient()

  const handleOAuth = async () => {
    try {
      setLoading(true)
      
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      })

      if (error) {
        console.error(`${config.label} OAuth error:`, error)
        alert(`${config.label} authentication failed: ${error.message}`)
      }
    } catch (error) {
      console.error(`${config.label} OAuth error:`, error)
      alert(`${config.label} authentication failed`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button 
      variant={variant}
      size={size}
      className={`w-full ${className}`}
      onClick={handleOAuth}
      disabled={loading}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
      ) : (
        <Icon className="w-4 h-4 mr-2" />
      )}
      {loading ? 'Connecting...' : `Continue with ${config.label}`}
    </Button>
  )
}