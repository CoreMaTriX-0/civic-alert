'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { OAuthButton } from '@/components/auth/oauth-button'
import { createClient } from '@/lib/supabase/client'
import { userStorage, validateUserData, type UserProfile } from '@/lib/user-storage'
import { logUserActivity } from '@/lib/activity-storage'

export default function SignupPage() {
  const [fullName, setFullName] = useState('')
  const [contactNumber, setContactNumber] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  // Check if passwords match in real-time
  const passwordsMatch = password && confirmPassword && password === confirmPassword
  const passwordLengthValid = password && password.length >= 6
  const confirmPasswordFilled = confirmPassword && confirmPassword.length > 0

  const validateAllFields = () => {
    const errors = []
    
    const nameError = validateUserData.fullName(fullName)
    if (nameError) errors.push(nameError)
    
    const phoneError = validateUserData.contactNumber(contactNumber)
    if (phoneError) errors.push(phoneError)
    
    const emailError = validateUserData.email(email)
    if (emailError) errors.push(emailError)
    
    const addressError = validateUserData.address(address)
    if (addressError) errors.push(addressError)
    
    if (errors.length > 0) {
      setError(errors[0]) // Show first error
      return false
    }
    
    return true
  }

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    // Validate all fields
    if (!validateAllFields()) {
      setLoading(false)
      return
    }

    // Final password validation
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters long')
      setLoading(false)
      return
    }

    if (!passwordsMatch) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    try {
      const redirectUrl = `${window.location.origin}/auth/callback`
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            full_name: fullName,
            contact_number: contactNumber,
            address: address
          }
        }
      })

      if (error) {
        setError(error.message)
      } else {
        // Store user profile data
        if (data.user?.id) {
          const userProfile: UserProfile = {
            id: data.user.id,
            full_name: fullName.trim(),
            contact_number: contactNumber.trim(),
            email: email.trim().toLowerCase(),
            address: address.trim(),
            created_at: new Date().toISOString()
          }
          
          userStorage.saveUserProfile(userProfile)
          
          // Log registration activity
          logUserActivity.registration(
            userProfile.email, 
            `New user registered: ${userProfile.full_name}`
          )
        }
        
        setSuccess('Account created successfully! Please check your email to confirm your account.')
        setTimeout(() => router.push('/auth/login'), 3000)
      }
    } catch (error) {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/10 to-background p-4">
      <Card className="w-full max-w-lg border-border shadow-lg my-8">
        <CardHeader className="space-y-1 text-center pb-6">
          <CardTitle className="text-2xl font-semibold text-foreground">
            Create your account
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Sign up to get started with our platform
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <OAuthButton provider="github" />
            <OAuthButton provider="google" />
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>

          <form onSubmit={handleEmailSignup} className="space-y-4">
            {/* Full Name */}
            <div className="space-y-2">
              <label htmlFor="fullName" className="text-sm font-medium text-foreground">
                Full Name *
              </label>
              <Input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="h-10"
                placeholder="Enter your full name"
                required
              />
            </div>

            {/* Contact Number */}
            <div className="space-y-2">
              <label htmlFor="contactNumber" className="text-sm font-medium text-foreground">
                Contact Number *
              </label>
              <Input
                id="contactNumber"
                type="tel"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                className="h-10"
                placeholder="+1 234 567 8900"
                required
              />
            </div>

            {/* Email Address */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Email Address *
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10"
                placeholder="Enter your email address"
                required
              />
            </div>

            {/* Address */}
            <div className="space-y-2">
              <label htmlFor="address" className="text-sm font-medium text-foreground">
                Address *
              </label>
              <Input
                id="address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="h-10"
                placeholder="Enter your full address"
                required
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-foreground">
                Password *
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  // Clear any existing password error when user types
                  if (passwordError) setPasswordError('')
                }}
                className="h-10"
                placeholder="Enter your password"
                minLength={6}
                required
              />
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                Confirm Password *
              </label>
              <Input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value)
                  // Clear any existing password error when user types
                  if (passwordError) setPasswordError('')
                }}
                className="h-10"
                placeholder="Confirm your password"
                minLength={6}
                required
              />
              
              {/* Show error only if both fields have content and passwords don't match */}
              {confirmPasswordFilled && !passwordsMatch && (
                <p className="text-xs text-destructive">
                  Passwords do not match
                </p>
              )}
              
              {/* Show success message when passwords match and are valid */}
              {passwordsMatch && passwordLengthValid && (
                <p className="text-xs text-green-600">
                  ✓ Passwords match
                </p>
              )}
              
              {/* Show length requirement if password is too short */}
              {password && password.length > 0 && password.length < 6 && (
                <p className="text-xs text-destructive">
                  Password must be at least 6 characters
                </p>
              )}
            </div>
            
            {error && (
              <div className="text-sm text-destructive text-center bg-red-50 p-3 rounded-md border border-red-200">
                {error}
              </div>
            )}

            {success && (
              <div className="text-sm text-green-600 text-center bg-green-50 p-3 rounded-md border border-green-200">
                {success}
              </div>
            )}

            <div className="pt-2">
              <Button 
                type="submit" 
                className="w-full h-10"
                disabled={loading || !passwordsMatch || !passwordLengthValid}
              >
                {loading ? "Creating account..." : "Create account"}
              </Button>
            </div>
          </form>

          <div className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-[#659BB9] hover:underline hover:text-[#5a87a0]">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}