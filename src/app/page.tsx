'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/components/auth/auth-provider'
import { userStorage, type UserProfile } from '@/lib/user-storage'
import { SupabaseStatus } from '@/components/supabase-status'
import { OAuthStatus } from '@/components/oauth-status'
import { DebugOAuth } from '@/components/debug-oauth'
import { SupabaseProjectDiagnostic } from '@/components/supabase-diagnostic'
import { LogOut, User, Shield, AlertTriangle, FileText, ClipboardList, MessageSquare } from 'lucide-react'

export default function HomePage() {
  const { user, loading, signOut } = useAuth()
  const router = useRouter()
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)

  // Admin access is now secured through separate admin login

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login')
    }
  }, [user, loading, router])

  // Fetch user profile when user is available
  useEffect(() => {
    if (user?.id) {
      const profile = userStorage.getUserProfile(user.id)
      setUserProfile(profile)
    }
  }, [user?.id])

  const handleLogout = async () => {
    await signOut()
    router.push('/auth/login')
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center">
              <Image
                src="/civic-alert-logo.png"
                alt="Civic Alert Logo"
                width={40}
                height={40}
                className="mr-3"
              />
              <h1 className="text-xl font-semibold text-foreground">Civic Alert Platform</h1>
            </div>
            <div className="flex gap-2">
              <Link href="/auth/login">
                <Button variant="outline" size="sm">Sign In</Button>
              </Link>
              <Link href="/auth/signup">
                <Button size="sm">Sign Up</Button>
              </Link>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="text-center max-w-4xl mx-auto">
            <SupabaseStatus />
            <OAuthStatus />
            <div className="mb-8">
              <SupabaseProjectDiagnostic />
            </div>
            <div className="mb-8">
              <DebugOAuth />
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Welcome to Civic Alert
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              A comprehensive civic complaint management system with secure authentication
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/auth/login">
                <Button size="lg">Get Started</Button>
              </Link>
              <Link href="/auth/signup">
                <Button variant="outline" size="lg">Create Account</Button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <Image
              src="/civic-alert-logo.png"
              alt="Civic Alert Logo"
              width={40}
              height={40}
              className="mr-3"
            />
            <h1 className="text-xl font-semibold text-foreground">Civic Alert</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground flex items-center gap-2">
              <User className="w-4 h-4" />
              {user.email}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Welcome back, {userProfile?.full_name || user.email?.split('@')[0]}!
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            You are successfully authenticated. This is your secure dashboard.
          </p>
          
          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
                Submit Complaint
              </h3>
              <p className="text-muted-foreground mb-4">
                Report issues like road damage, streetlight problems, or other civic concerns.
              </p>
              <Link href="/complaints">
                <Button className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  File a Complaint
                </Button>
              </Link>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <ClipboardList className="w-5 h-5 mr-2 text-green-600" />
                Status Tracker
              </h3>
              <p className="text-muted-foreground mb-4">
                Track your submitted complaints and view their current status and updates.
              </p>
              <Link href="/status-tracker">
                <Button variant="outline" className="w-full">
                  <ClipboardList className="w-4 h-4 mr-2" />
                  Track Status
                </Button>
              </Link>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <MessageSquare className="w-5 h-5 mr-2 text-purple-600" />
                Feedback
              </h3>
              <p className="text-muted-foreground mb-4">
                Share your experience and provide feedback to help us improve our services.
              </p>
              <Link href="/feedback">
                <Button variant="outline" className="w-full">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Give Feedback
                </Button>
              </Link>
            </div>

            {/* Admin access is now secured through separate admin login at /admin/login */}
          </div>

          <div className="bg-card border border-border rounded-lg p-6 text-left">
            <h3 className="text-lg font-semibold mb-4">User Information</h3>
            <div className="space-y-2">
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>User ID:</strong> {user.id}</p>
              <p><strong>Confirmed:</strong> {user.email_confirmed_at ? 'Yes' : 'No'}</p>
              <p><strong>Last Sign In:</strong> {user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : 'N/A'}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}