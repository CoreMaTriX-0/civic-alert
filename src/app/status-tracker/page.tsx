'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/components/auth/auth-provider'
import { complaintsStorage, type Complaint } from '@/lib/complaints-storage'
import { 
  ClipboardList, 
  MapPin, 
  Calendar, 
  User, 
  Eye,
  ArrowLeft,
  Clock,
  CheckCircle,
  AlertCircle,
  Phone,
  Mail,
  Loader2,
  Camera
} from 'lucide-react'

// Using shared Complaint interface from storage

export default function StatusTrackerPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login')
      return
    }
    
    if (user) {
      loadUserComplaints()
    }
  }, [user, authLoading, router])

  const loadUserComplaints = async () => {
    setLoading(true)
    try {
      // Check if localStorage is available
      if (typeof window === 'undefined' || !window.localStorage) {
        console.warn('localStorage not available')
        setComplaints([])
        return
      }

      // Load ALL complaints and filter by user email (more reliable than user ID)
      const allComplaints = complaintsStorage.getAll()
      
      // Debug logging
      console.log('=== STATUS TRACKER DEBUG ===')
      console.log('localStorage available:', !!window.localStorage)
      console.log('Storage key being used:', 'civic_alert_complaints')
      console.log('Raw localStorage data:', localStorage.getItem('civic_alert_complaints'))
      console.log('Current user:', user)
      console.log('User email:', user?.email)
      console.log('All complaints in storage:', allComplaints)
      console.log('Total complaints:', allComplaints.length)
      
      // Additional debug: Check all localStorage keys
      console.log('All localStorage keys:', Object.keys(localStorage))
      
      // Filter complaints by user email instead of user ID for better reliability
      const userComplaints = allComplaints.filter(complaint => {
        console.log(`Checking complaint: ${complaint.userEmail} === ${user?.email}`, complaint.userEmail === user?.email)
        return complaint.userEmail === user?.email
      })
      
      console.log('User complaints found:', userComplaints)
      console.log('User complaints count:', userComplaints.length)
      
      // Sort by creation date (latest first)
      userComplaints.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      
      setComplaints(userComplaints)
      console.log('=== END DEBUG ===')
    } catch (error) {
      console.error('Error loading complaints:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100/80 text-yellow-800 border-yellow-200/50 hover:bg-yellow-200/60 hover:backdrop-blur-sm hover:border-yellow-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-yellow-200/50'
      case 'assigned': return 'bg-blue-100/80 text-blue-800 border-blue-200/50 hover:bg-blue-200/60 hover:backdrop-blur-sm hover:border-blue-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-blue-200/50'
      case 'in-progress': return 'bg-purple-100/80 text-purple-800 border-purple-200/50 hover:bg-purple-200/60 hover:backdrop-blur-sm hover:border-purple-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-purple-200/50'
      case 'completed': return 'bg-green-100/80 text-green-800 border-green-200/50 hover:bg-green-200/60 hover:backdrop-blur-sm hover:border-green-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-green-200/50'
      case 'rejected': return 'bg-red-100/80 text-red-800 border-red-200/50 hover:bg-red-200/60 hover:backdrop-blur-sm hover:border-red-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-red-200/50'
      default: return 'bg-gray-100/80 text-gray-800 border-gray-200/50 hover:bg-gray-200/60 hover:backdrop-blur-sm hover:border-gray-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-gray-200/50'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />
      case 'assigned': return <User className="w-4 h-4" />
      case 'in-progress': return <AlertCircle className="w-4 h-4" />
      case 'completed': return <CheckCircle className="w-4 h-4" />
      case 'rejected': return <AlertCircle className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100/80 text-red-800 border-red-200/50 hover:bg-red-200/60 hover:backdrop-blur-sm hover:border-red-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-red-200/50'
      case 'medium': return 'bg-orange-100/80 text-orange-800 border-orange-200/50 hover:bg-orange-200/60 hover:backdrop-blur-sm hover:border-orange-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-orange-200/50'
      case 'low': return 'bg-gray-100/80 text-gray-800 border-gray-200/50 hover:bg-gray-200/60 hover:backdrop-blur-sm hover:border-gray-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-gray-200/50'
      default: return 'bg-gray-100/80 text-gray-800 border-gray-200/50 hover:bg-gray-200/60 hover:backdrop-blur-sm hover:border-gray-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-gray-200/50'
    }
  }

  const openLocationInMaps = (location: any) => {
    const url = `https://www.google.com/maps?q=${location.latitude},${location.longitude}`
    window.open(url, '_blank')
  }

  const filteredComplaints = filter === 'all' 
    ? complaints 
    : complaints.filter(complaint => complaint.status === filter)

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your complaints...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  // Detail view
  if (selectedComplaint) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Button
                  variant="outline"
                  onClick={() => setSelectedComplaint(null)}
                  className="mr-4"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to List
                </Button>
                <h1 className="text-2xl font-bold text-gray-900">
                  Complaint Details
                </h1>
              </div>
              <Badge className={getStatusColor(selectedComplaint.status)}>
                {getStatusIcon(selectedComplaint.status)}
                <span className="ml-1">{selectedComplaint.status.toUpperCase()}</span>
              </Badge>
            </div>
          </div>
        </header>

        {/* Complaint Details */}
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="space-y-6">
            {/* Status Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Status Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {selectedComplaint.statusHistory.map((entry, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${getStatusColor(entry.status)}`}>
                        {getStatusIcon(entry.status)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold capitalize">{entry.status.replace('-', ' ')}</span>
                          <span className="text-sm text-gray-500">
                            {new Date(entry.timestamp).toLocaleString()}
                          </span>
                        </div>
                        {entry.note && (
                          <p className="text-sm text-gray-600 mt-1">{entry.note}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Assigned Contact */}
            {selectedComplaint.assignedTo && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Assigned Contact Person
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">{selectedComplaint.assignedTo.name}</h4>
                      <p className="text-gray-600">{selectedComplaint.assignedTo.department}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="w-4 h-4 mr-2" />
                        <a href={`tel:${selectedComplaint.assignedTo.phone}`} className="hover:text-blue-600">
                          {selectedComplaint.assignedTo.phone}
                        </a>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Mail className="w-4 h-4 mr-2" />
                        <a href={`mailto:${selectedComplaint.assignedTo.email}`} className="hover:text-blue-600">
                          {selectedComplaint.assignedTo.email}
                        </a>
                      </div>
                    </div>
                  </div>
                  {selectedComplaint.estimatedCompletion && (
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-800">
                        <strong>Estimated Completion:</strong> {new Date(selectedComplaint.estimatedCompletion).toLocaleString()}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Complaint Information */}
            <Card>
              <CardHeader>
                <CardTitle>Complaint Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">Problem Type</h4>
                    <p className="text-gray-600">{selectedComplaint.problemType}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Priority</h4>
                    <Badge className={getPriorityColor(selectedComplaint.priority)}>
                      {selectedComplaint.priority.toUpperCase()}
                    </Badge>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Submitted</h4>
                    <p className="text-gray-600">
                      {new Date(selectedComplaint.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Last Updated</h4>
                    <p className="text-gray-600">
                      {new Date(selectedComplaint.updatedAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                  <p className="text-gray-600 bg-gray-50 p-4 rounded-lg">
                    {selectedComplaint.description}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Location */}
            {selectedComplaint.location && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2" />
                    Location
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p><strong>Address:</strong> {selectedComplaint.location.address}</p>
                    <p><strong>Coordinates:</strong> {selectedComplaint.location.latitude.toFixed(6)}, {selectedComplaint.location.longitude.toFixed(6)}</p>
                    <Button
                      variant="outline"
                      onClick={() => openLocationInMaps(selectedComplaint.location!)}
                      className="mt-2"
                    >
                      <MapPin className="w-4 h-4 mr-2" />
                      View on Google Maps
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Image */}
            {selectedComplaint.image && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Camera className="w-5 h-5 mr-2" />
                    Attached Image
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <img
                      src={selectedComplaint.image}
                      alt="Complaint evidence"
                      className="max-w-full h-auto rounded-lg mx-auto"
                      style={{ maxHeight: '400px' }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none'
                        const errorDiv = document.createElement('div')
                        errorDiv.className = 'text-center text-gray-500 p-4'
                        errorDiv.innerHTML = '<p>Unable to display image</p>'
                        ;(e.target as HTMLImageElement).parentNode?.appendChild(errorDiv)
                      }}
                    />
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    )
  }

  // List view
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center min-w-0 flex-1">
              <div className="flex items-center mr-4">
                <Image
                  src="/civic-alert-logo.png"
                  alt="Civic Alert Logo"
                  width={32}
                  height={32}
                  className="mr-2 flex-shrink-0"
                />
                <span className="text-lg sm:text-xl font-semibold text-foreground mr-4">Civic Alert</span>
              </div>
              <ClipboardList className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 mr-2 sm:mr-3 flex-shrink-0" />
              <h1 className="text-lg sm:text-2xl font-bold text-gray-900 truncate">My Complaints Status</h1>
            </div>
            <div className="flex gap-1 sm:gap-2">
              <Link href="/complaints">
                <Button size="sm" className="text-xs sm:text-sm">
                  <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">New Complaint</span>
                  <span className="sm:hidden">New</span>
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline">
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Summary Stats */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold">{complaints.length}</div>
                <div className="text-sm text-gray-600">Total</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">
                  {complaints.filter(c => c.status === 'pending').length}
                </div>
                <div className="text-sm text-gray-600">Pending</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {complaints.filter(c => c.status === 'assigned').length}
                </div>
                <div className="text-sm text-gray-600">Assigned</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {complaints.filter(c => c.status === 'in-progress').length}
                </div>
                <div className="text-sm text-gray-600">In Progress</div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {complaints.filter(c => c.status === 'completed').length}
                </div>
                <div className="text-sm text-gray-600">Completed</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 pb-4">
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            size="sm"
          >
            All
          </Button>
          <Button
            variant={filter === 'pending' ? 'default' : 'outline'}
            onClick={() => setFilter('pending')}
            size="sm"
          >
            Pending
          </Button>
          <Button
            variant={filter === 'assigned' ? 'default' : 'outline'}
            onClick={() => setFilter('assigned')}
            size="sm"
          >
            Assigned
          </Button>
          <Button
            variant={filter === 'in-progress' ? 'default' : 'outline'}
            onClick={() => setFilter('in-progress')}
            size="sm"
          >
            In Progress
          </Button>
          <Button
            variant={filter === 'completed' ? 'default' : 'outline'}
            onClick={() => setFilter('completed')}
            size="sm"
          >
            Completed
          </Button>
        </div>
      </div>

      {/* Complaints List */}
      <main className="max-w-6xl mx-auto px-4 pb-8">
        <div className="space-y-4">
          {filteredComplaints.map((complaint) => (
            <Card key={complaint.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{complaint.problemType}</h3>
                      <Badge className={getStatusColor(complaint.status)}>
                        {getStatusIcon(complaint.status)}
                        <span className="ml-1">{complaint.status.replace('-', ' ')}</span>
                      </Badge>
                      <Badge className={getPriorityColor(complaint.priority)}>
                        {complaint.priority}
                      </Badge>
                    </div>
                    
                    <p className="text-gray-600 mb-3 line-clamp-2">
                      {complaint.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(complaint.createdAt).toLocaleDateString()}
                      </div>
                      {complaint.location && (
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {complaint.location.address}
                        </div>
                      )}
                      {complaint.image && (
                        <div className="flex items-center text-green-600">
                          <Camera className="w-4 h-4 mr-1" />
                          Image attached
                        </div>
                      )}
                    </div>

                    {complaint.assignedTo && (
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-sm text-blue-800">
                          <strong>Assigned to:</strong> {complaint.assignedTo.name} ({complaint.assignedTo.department})
                        </p>
                      </div>
                    )}
                  </div>
                  
                  <div className="ml-4">
                    <Button
                      variant="outline"
                      onClick={() => setSelectedComplaint(complaint)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {filteredComplaints.length === 0 && (
            <div className="text-center py-12">
              <ClipboardList className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No complaints found
              </h3>
              <p className="text-gray-600 mb-4">
                {filter === 'all' 
                  ? "You haven't submitted any complaints yet." 
                  : `No complaints with status "${filter}" found.`
                }
              </p>
              {/* Only show "Submit Your First Complaint" if user has never registered any complaint */}
              {filter === 'all' && complaints.length === 0 ? (
                <Link href="/complaints">
                  <Button>
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Submit Your First Complaint
                  </Button>
                </Link>
              ) : (
                <Link href="/complaints">
                  <Button>
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Submit New Complaint
                  </Button>
                </Link>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}