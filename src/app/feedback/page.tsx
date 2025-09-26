'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useAuth } from '@/components/auth/auth-provider'
import { 
  MessageSquare, 
  Star, 
  CheckCircle, 
  Loader2,
  ThumbsUp,
  ThumbsDown,
  Lightbulb,
  Bug,
  Heart
} from 'lucide-react'

interface FeedbackData {
  category: string
  rating: number
  subject: string
  message: string
  suggestion: string
  anonymous: boolean
}

const FEEDBACK_CATEGORIES = [
  'General Service',
  'Complaint Resolution',
  'Website/App Experience',
  'Staff Behavior',
  'Response Time',
  'Service Quality',
  'Suggestions for Improvement',
  'Technical Issues',
  'Other'
]

export default function FeedbackPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const supabase = createClient()

  const [feedback, setFeedback] = useState<FeedbackData>({
    category: '',
    rating: 0,
    subject: '',
    message: '',
    suggestion: '',
    anonymous: false
  })

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [hoveredStar, setHoveredStar] = useState(0)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login')
    }
  }, [user, authLoading, router])

  const validateForm = () => {
    if (!feedback.category) {
      alert('Please select a feedback category')
      return false
    }

    if (feedback.rating === 0) {
      alert('Please provide a rating')
      return false
    }

    if (!feedback.subject.trim()) {
      alert('Please provide a subject for your feedback')
      return false
    }

    if (!feedback.message.trim()) {
      alert('Please provide your feedback message')
      return false
    }

    return true
  }

  const submitFeedback = async () => {
    if (!validateForm()) return

    setSubmitStatus('submitting')

    try {
      // In a real application, you would save this to your database
      const feedbackSubmission = {
        id: Date.now().toString(),
        userId: feedback.anonymous ? null : user?.id,
        userEmail: feedback.anonymous ? null : user?.email,
        category: feedback.category,
        rating: feedback.rating,
        subject: feedback.subject,
        message: feedback.message,
        suggestion: feedback.suggestion,
        anonymous: feedback.anonymous,
        status: 'submitted',
        createdAt: new Date().toISOString()
      }

      // Mock submission delay
      await new Promise(resolve => setTimeout(resolve, 2000))

      console.log('Feedback submitted:', feedbackSubmission)
      
      setSubmitStatus('success')
      
      // Reset form after successful submission
      setTimeout(() => {
        setFeedback({
          category: '',
          rating: 0,
          subject: '',
          message: '',
          suggestion: '',
          anonymous: false
        })
        setSubmitStatus('idle')
      }, 3000)

    } catch (error) {
      console.error('Error submitting feedback:', error)
      setSubmitStatus('error')
    }
  }

  const StarRating = () => (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={`p-1 transition-colors ${
            star <= (hoveredStar || feedback.rating)
              ? 'text-yellow-400'
              : 'text-gray-300'
          }`}
          onClick={() => setFeedback(prev => ({ ...prev, rating: star }))}
          onMouseEnter={() => setHoveredStar(star)}
          onMouseLeave={() => setHoveredStar(0)}
        >
          <Star className="w-8 h-8 fill-current" />
        </button>
      ))}
      <span className="ml-2 text-sm text-gray-600">
        {feedback.rating > 0 && (
          <>
            {feedback.rating} of 5 stars
            {feedback.rating <= 2 && ' - Poor'}
            {feedback.rating === 3 && ' - Average'}
            {feedback.rating === 4 && ' - Good'}
            {feedback.rating === 5 && ' - Excellent'}
          </>
        )}
      </span>
    </div>
  )

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <MessageSquare className="w-6 h-6 text-purple-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">Share Your Feedback</h1>
            </div>
            <Link href="/">
              <Button variant="outline">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {submitStatus === 'success' && (
          <Card className="mb-6 border-green-200 bg-green-50">
            <CardContent className="pt-6">
              <div className="flex items-center text-green-800">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span className="font-semibold">Thank you for your feedback!</span>
              </div>
              <p className="text-green-700 mt-2">
                Your feedback has been received and will help us improve our services.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Feedback Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center p-4 border-2 border-blue-100 bg-blue-50">
            <ThumbsUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <h3 className="font-semibold text-blue-800">Compliment</h3>
            <p className="text-xs text-blue-600">Share what we did well</p>
          </Card>
          <Card className="text-center p-4 border-2 border-orange-100 bg-orange-50">
            <ThumbsDown className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <h3 className="font-semibold text-orange-800">Complaint</h3>
            <p className="text-xs text-orange-600">Tell us what went wrong</p>
          </Card>
          <Card className="text-center p-4 border-2 border-green-100 bg-green-50">
            <Lightbulb className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <h3 className="font-semibold text-green-800">Suggestion</h3>
            <p className="text-xs text-green-600">Ideas for improvement</p>
          </Card>
          <Card className="text-center p-4 border-2 border-red-100 bg-red-50">
            <Bug className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <h3 className="font-semibold text-red-800">Issue</h3>
            <p className="text-xs text-red-600">Report technical problems</p>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Heart className="w-5 h-5 mr-2 text-purple-600" />
              Your Feedback Matters
            </CardTitle>
            <p className="text-sm text-gray-600">
              Help us serve you better by sharing your experience and suggestions.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Category Selection */}
            <div className="space-y-2">
              <Label htmlFor="category">Feedback Category *</Label>
              <Select
                value={feedback.category}
                onValueChange={(value: string) => setFeedback(prev => ({ ...prev, category: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select the category that best describes your feedback" />
                </SelectTrigger>
                <SelectContent>
                  {FEEDBACK_CATEGORIES.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Rating */}
            <div className="space-y-2">
              <Label>Overall Rating *</Label>
              <div className="flex items-center space-x-4">
                <StarRating />
              </div>
              <p className="text-sm text-gray-500">
                Rate your overall experience with our services
              </p>
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <Label htmlFor="subject">Subject *</Label>
              <Input
                id="subject"
                placeholder="Brief summary of your feedback"
                value={feedback.subject}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                  setFeedback(prev => ({ ...prev, subject: e.target.value }))
                }
              />
            </div>

            {/* Message */}
            <div className="space-y-2">
              <Label htmlFor="message">Your Feedback *</Label>
              <Textarea
                id="message"
                placeholder="Please share your detailed feedback, experience, or concerns. Be as specific as possible to help us understand and improve."
                rows={5}
                value={feedback.message}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => 
                  setFeedback(prev => ({ ...prev, message: e.target.value }))
                }
              />
            </div>

            {/* Suggestions */}
            <div className="space-y-2">
              <Label htmlFor="suggestion">Suggestions for Improvement (Optional)</Label>
              <Textarea
                id="suggestion"
                placeholder="Any specific suggestions on how we can improve our services?"
                rows={3}
                value={feedback.suggestion}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => 
                  setFeedback(prev => ({ ...prev, suggestion: e.target.value }))
                }
              />
            </div>

            {/* Anonymous Option */}
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="anonymous"
                checked={feedback.anonymous}
                onChange={(e) => setFeedback(prev => ({ ...prev, anonymous: e.target.checked }))}
                className="rounded border-gray-300"
              />
              <Label htmlFor="anonymous" className="text-sm">
                Submit anonymously (your identity will not be shared)
              </Label>
            </div>

            {/* User Info Display */}
            {!feedback.anonymous && (
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Feedback will be submitted as:</h4>
                <p className="text-blue-700 text-sm">
                  <strong>Email:</strong> {user.email}
                </p>
                <p className="text-blue-600 text-xs mt-1">
                  This helps us follow up on your feedback if needed.
                </p>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-4 border-t">
              <Button
                onClick={submitFeedback}
                disabled={submitStatus === 'submitting'}
                className="w-full"
                size="lg"
              >
                {submitStatus === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting Feedback...
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Submit Feedback
                  </>
                )}
              </Button>
              
              {submitStatus === 'error' && (
                <p className="text-red-600 text-sm mt-2 text-center">
                  Error submitting feedback. Please try again.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Help Text */}
        <Card className="mt-6">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-gray-900 mb-2">Tips for Effective Feedback</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Be specific about your experience and what could be improved</li>
              <li>• Include details about dates, locations, or specific incidents when relevant</li>
              <li>• Suggest constructive solutions when pointing out problems</li>
              <li>• Let us know what we're doing well so we can continue those practices</li>
              <li>• Your feedback helps us serve the community better</li>
            </ul>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="mt-6">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-gray-900 mb-2">Other Ways to Reach Us</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <strong>Email:</strong> feedback@civicalert.gov
              </div>
              <div>
                <strong>Phone:</strong> +1 (555) 123-4567
              </div>
              <div>
                <strong>Office Hours:</strong> Mon-Fri, 9:00 AM - 5:00 PM
              </div>
              <div>
                <strong>Response Time:</strong> Within 2-3 business days
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}