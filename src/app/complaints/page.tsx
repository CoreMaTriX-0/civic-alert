'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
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
import { complaintsStorage } from '@/lib/complaints-storage'
import { logUserActivity } from '@/lib/activity-storage'
import { 
  MapPin, 
  Upload, 
  Camera, 
  AlertTriangle, 
  Navigation,
  CheckCircle,
  X,
  Loader2
} from 'lucide-react'

interface LocationData {
  latitude: number
  longitude: number
  accuracy: number
  address?: string
}

interface ComplaintData {
  problemType: string
  customProblem: string
  description: string
  image: File | null
  location: LocationData | null
  status: 'draft' | 'submitting' | 'submitted'
}

const PROBLEM_TYPES = [
  'Road Damage/Potholes',
  'Streetlight Issues',
  'Water Supply Problems',
  'Garbage Collection',
  'Noise Complaints',
  'Traffic Signal Issues',
  'Sidewalk Problems',
  'Drainage Issues',
  'Public Transport',
  'Other (Custom)'
]

// Helper function to convert file to base64
const convertFileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = (error) => reject(error)
  })
}

export default function ComplaintsPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const supabase = createClient()

  const [complaint, setComplaint] = useState<ComplaintData>({
    problemType: '',
    customProblem: '',
    description: '',
    image: null,
    location: null,
    status: 'draft'
  })

  const [locationLoading, setLocationLoading] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login')
    }
  }, [user, authLoading, router])

  const getCurrentLocation = () => {
    setLocationLoading(true)
    setLocationError(null)

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by this browser')
      setLocationLoading(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const locationData: LocationData = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        }

        // Try to get address from coordinates using reverse geocoding
        try {
          const response = await fetch(
            `https://api.opencagedata.com/geocode/v1/json?q=${locationData.latitude}+${locationData.longitude}&key=YOUR_API_KEY`
          )
          // For demo purposes, we'll create a mock address
          locationData.address = `${locationData.latitude.toFixed(4)}, ${locationData.longitude.toFixed(4)}`
        } catch (error) {
          console.error('Error getting address:', error)
          locationData.address = `${locationData.latitude.toFixed(4)}, ${locationData.longitude.toFixed(4)}`
        }

        setComplaint(prev => ({ ...prev, location: locationData }))
        setLocationLoading(false)
      },
      (error) => {
        let errorMessage = 'Unable to retrieve location'
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied by user'
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable'
            break
          case error.TIMEOUT:
            errorMessage = 'Location request timed out'
            break
        }
        setLocationError(errorMessage)
        setLocationLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    )
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log('Image upload triggered', event)
    const file = event.target.files?.[0]
    console.log('Selected file:', file)
    
    if (file) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
      if (!validTypes.includes(file.type.toLowerCase())) {
        alert('Please select a valid image file (JPG, PNG, GIF, WebP)')
        event.target.value = '' // Clear the input
        return
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB')
        event.target.value = '' // Clear the input
        return
      }

      console.log('File validated, setting complaint image')
      setComplaint(prev => ({ ...prev, image: file }))

      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        console.log('File read successfully, setting preview')
        setImagePreview(e.target?.result as string)
      }
      reader.onerror = () => {
        console.error('Error reading the image file')
        alert('Error reading the image file')
        setComplaint(prev => ({ ...prev, image: null }))
        setImagePreview(null)
      }
      reader.readAsDataURL(file)
    } else {
      console.log('No file selected')
    }
  }

  const removeImage = () => {
    setComplaint(prev => ({ ...prev, image: null }))
    setImagePreview(null)
  }

  const validateForm = () => {
    if (!complaint.problemType) {
      alert('Please select a problem type')
      return false
    }

    if (complaint.problemType === 'Other (Custom)' && !complaint.customProblem.trim()) {
      alert('Please specify the custom problem')
      return false
    }

    if (!complaint.description.trim()) {
      alert('Please provide a description of the issue')
      return false
    }

    return true
  }

  const submitComplaint = async () => {
    if (!validateForm()) return

    setSubmitStatus('submitting')
    setComplaint(prev => ({ ...prev, status: 'submitting' }))

    try {
      // Upload simulation delay
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Determine priority based on problem type
      const getPriority = (problemType: string): 'low' | 'medium' | 'high' => {
        const highPriority = ['Water Supply Problems', 'Road Damage/Potholes', 'Electrical Issues']
        const mediumPriority = ['Streetlight Issues', 'Garbage Collection', 'Traffic Issues']
        
        if (highPriority.includes(problemType)) return 'high'
        if (mediumPriority.includes(problemType)) return 'medium'
        return 'low'
      }

      const finalProblemType = complaint.problemType === 'Other (Custom)' ? complaint.customProblem : complaint.problemType

      // Convert image file to base64 string for storage
      let imageData: string | null = null
      if (complaint.image) {
        try {
          imageData = await convertFileToBase64(complaint.image)
        } catch (error) {
          console.error('Error converting image to base64:', error)
          alert('Error processing image. Please try again.')
          setSubmitStatus('error')
          return
        }
      }

      // Save complaint to storage
      const savedComplaint = complaintsStorage.add({
        userId: user?.id || 'anonymous',
        userEmail: user?.email || 'anonymous@example.com',
        problemType: finalProblemType,
        description: complaint.description,
        location: complaint.location,
        image: imageData,
        status: 'pending',
        priority: getPriority(finalProblemType)
      })

      console.log('Complaint saved:', savedComplaint)
      
      // Log complaint submission activity
      logUserActivity.complaintSubmitted(
        user?.email || 'anonymous@example.com',
        finalProblemType
      )
      
      setSubmitStatus('success')
      
      // Redirect to status page after successful submission
      setTimeout(() => {
        router.push('/status-tracker')
      }, 2000)

    } catch (error) {
      console.error('Error submitting complaint:', error)
      setSubmitStatus('error')
      setComplaint(prev => ({ ...prev, status: 'draft' }))
    }
  }

  const openLocationInMaps = () => {
    if (complaint.location) {
      const { latitude, longitude } = complaint.location
      const url = `https://www.google.com/maps?q=${latitude},${longitude}`
      window.open(url, '_blank')
    }
  }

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
            <div className="flex items-center min-w-0 flex-1">
              <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600 mr-2 sm:mr-3 flex-shrink-0" />
              <h1 className="text-lg sm:text-2xl font-bold text-gray-900 truncate">Submit Complaint</h1>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              className="ml-2 sm:ml-4 text-xs sm:text-sm"
              onClick={() => router.push('/')}
            >
              <span className="hidden sm:inline">Back to Dashboard</span>
              <span className="sm:hidden">Back</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
        {submitStatus === 'success' && (
          <Card className="mb-6 border-green-200 bg-green-50">
            <CardContent className="pt-6">
              <div className="flex items-center text-green-800">
                <CheckCircle className="w-5 h-5 mr-2" />
                <span className="font-semibold">Complaint submitted successfully!</span>
              </div>
              <p className="text-green-700 mt-2">
                Your complaint has been received and will be reviewed by the relevant authorities.
              </p>
              <p className="text-green-600 mt-2 text-sm">
                Redirecting to status tracker in 2 seconds...
              </p>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Complaint Details</CardTitle>
            <p className="text-sm text-gray-600">
              Please provide detailed information about the issue you're reporting.
            </p>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6">
            {/* Problem Type Selection */}
            <div className="space-y-2">
              <Label htmlFor="problemType">Problem Type *</Label>
              <Select
                value={complaint.problemType}
                onValueChange={(value: string) => setComplaint(prev => ({ ...prev, problemType: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select the type of problem" />
                </SelectTrigger>
                <SelectContent>
                  {PROBLEM_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Custom Problem Input */}
            {complaint.problemType === 'Other (Custom)' && (
              <div className="space-y-2">
                <Label htmlFor="customProblem">Specify Problem *</Label>
                <Input
                  id="customProblem"
                  placeholder="Please describe the type of problem"
                  value={complaint.customProblem}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setComplaint(prev => ({ ...prev, customProblem: e.target.value }))}
                />
              </div>
            )}

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Please provide a detailed description of the issue, including when you noticed it, how severe it is, and any other relevant information..."
                rows={4}
                value={complaint.description}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setComplaint(prev => ({ ...prev, description: e.target.value }))}
                className="min-h-[100px] text-sm sm:text-base resize-y"
              />
              <p className="text-xs sm:text-sm text-gray-500">
                Be as specific as possible to help authorities understand and address the issue.
              </p>
            </div>

            {/* Image Upload */}
            <div className="space-y-2">
              <Label>Upload Image (Optional)</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6">
                {imagePreview ? (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Upload preview"
                      className="max-w-full h-32 sm:h-48 object-cover rounded-lg mx-auto"
                    />
                    <Button
                      variant="destructive"
                      size="sm"
                      className="absolute top-1 right-1 sm:top-2 sm:right-2 h-6 w-6 sm:h-8 sm:w-8 p-0"
                      onClick={removeImage}
                    >
                      <X className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>
                    {complaint.image && (
                      <p className="text-xs sm:text-sm text-gray-600 mt-2 text-center break-all">
                        File: {complaint.image.name} ({(complaint.image.size / 1024 / 1024).toFixed(2)} MB)
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="text-center">
                    <Camera className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-3 sm:mb-4" />
                    <p className="text-sm sm:text-base text-gray-600 mb-2">
                      Upload a photo of the issue (optional)
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
                      Supports JPG, PNG up to 5MB
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label 
                      htmlFor="image-upload"
                      className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 cursor-pointer"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Choose Image
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Location */}
            <div className="space-y-4">
              <Label>Location Information</Label>
              
              {!complaint.location ? (
                <div className="border border-gray-200 rounded-lg p-3 sm:p-4">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-3 sm:mb-4" />
                    <p className="text-sm sm:text-base text-gray-600 mb-2">
                      Add your current location to help identify the issue
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
                      This will help authorities locate and address the problem quickly
                    </p>
                    
                    <Button
                      onClick={getCurrentLocation}
                      disabled={locationLoading}
                      className="mb-2 w-full sm:w-auto text-sm"
                      size="sm"
                    >
                      {locationLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          <span className="hidden sm:inline">Getting Location...</span>
                          <span className="sm:hidden">Getting...</span>
                        </>
                      ) : (
                        <>
                          <Navigation className="w-4 h-4 mr-2" />
                          <span className="hidden sm:inline">Get Current Location</span>
                          <span className="sm:hidden">Get Location</span>
                        </>
                      )}
                    </Button>
                    
                    {locationError && (
                      <p className="text-red-600 text-sm mt-2">{locationError}</p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="border border-green-200 bg-green-50 rounded-lg p-3 sm:p-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center text-green-800 mb-2">
                        <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span className="font-semibold">Location Added</span>
                      </div>
                      <p className="text-xs sm:text-sm text-green-700 mb-1 break-all">
                        <strong>Coordinates:</strong> {complaint.location.latitude.toFixed(4)}, {complaint.location.longitude.toFixed(4)}
                      </p>
                      <p className="text-xs sm:text-sm text-green-700 mb-1">
                        <strong>Accuracy:</strong> ±{Math.round(complaint.location.accuracy)}m
                      </p>
                      {complaint.location.address && (
                        <p className="text-xs sm:text-sm text-green-700 break-words">
                          <strong>Address:</strong> {complaint.location.address}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-row sm:flex-col gap-2 sm:ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={openLocationInMaps}
                        className="flex-1 sm:flex-none text-xs sm:text-sm"
                      >
                        <span className="hidden sm:inline">View on Maps</span>
                        <span className="sm:hidden">Maps</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setComplaint(prev => ({ ...prev, location: null }))}
                        className="flex-1 sm:flex-none text-xs sm:text-sm"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t">
              <Button
                onClick={submitComplaint}
                disabled={submitStatus === 'submitting'}
                className="w-full text-sm sm:text-base"
                size="lg"
              >
                {submitStatus === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    <span className="hidden sm:inline">Submitting Complaint...</span>
                    <span className="sm:hidden">Submitting...</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Submit Complaint
                  </>
                )}
              </Button>
              
              {submitStatus === 'error' && (
                <p className="text-red-600 text-sm mt-2 text-center">
                  Error submitting complaint. Please try again.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Help Text */}
        <Card className="mt-4 sm:mt-6">
          <CardContent className="pt-4 sm:pt-6">
            <h3 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Tips for Effective Complaints</h3>
            <ul className="text-xs sm:text-sm text-gray-600 space-y-1">
              <li>• Be specific about the location and nature of the problem</li>
              <li>• Include photos when possible to help authorities understand the issue</li>
              <li>• Provide your location to help with quick identification and response</li>
              <li>• Check back regularly for updates on your complaint status</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}