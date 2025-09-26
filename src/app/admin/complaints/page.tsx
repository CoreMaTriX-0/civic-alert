'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { 
  AlertTriangle, 
  MapPin, 
  Calendar, 
  User, 
  Eye,
  ArrowLeft,
  Camera,
  Filter,
  UserPlus,
  Edit,
  Save,
  X
} from 'lucide-react'
import Link from 'next/link'
import { complaintsStorage, type Complaint } from '@/lib/complaints-storage'
import AdminAuthProvider from '@/components/auth/admin-auth-provider'

function AdminComplaintsContent() {
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null)
  const [filter, setFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all')
  const [showAssignmentForm, setShowAssignmentForm] = useState(false)
  const [assignmentForm, setAssignmentForm] = useState({
    name: '',
    phone: '',
    email: '',
    department: ''
  })

  useEffect(() => {
    // Load all complaints for admin view (already sorted by latest first)
    const allComplaints = complaintsStorage.getAll()
    console.log('Admin panel - all complaints:', allComplaints)
    setComplaints(allComplaints)
  }, [])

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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100/80 text-red-800 border-red-200/50 hover:bg-red-200/60 hover:backdrop-blur-sm hover:border-red-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-red-200/50'
      case 'medium': return 'bg-orange-100/80 text-orange-800 border-orange-200/50 hover:bg-orange-200/60 hover:backdrop-blur-sm hover:border-orange-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-orange-200/50'
      case 'low': return 'bg-gray-100/80 text-gray-800 border-gray-200/50 hover:bg-gray-200/60 hover:backdrop-blur-sm hover:border-gray-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-gray-200/50'
      default: return 'bg-gray-100/80 text-gray-800 border-gray-200/50 hover:bg-gray-200/60 hover:backdrop-blur-sm hover:border-gray-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-gray-200/50'
    }
  }

  const updateComplaintStatus = (complaintId: string, newStatus: 'pending' | 'assigned' | 'in-progress' | 'completed' | 'rejected') => {
    // Update in storage
    const updatedComplaint = complaintsStorage.update(complaintId, { status: newStatus })
    
    if (updatedComplaint) {
      // Update local state
      setComplaints(prev => 
        prev.map(complaint => 
          complaint.id === complaintId ? updatedComplaint : complaint
        )
      )
      
      // Update selected complaint if it's the one being updated
      if (selectedComplaint?.id === complaintId) {
        setSelectedComplaint(updatedComplaint)
      }
    }
  }

  const filteredComplaints = complaints
    .filter(complaint => {
      // Filter by status
      if (filter !== 'all' && complaint.status !== filter) {
        return false
      }
      // Filter by priority
      if (priorityFilter !== 'all' && complaint.priority !== priorityFilter) {
        return false
      }
      return true
    })

  const openLocationInMaps = (location: any) => {
    const url = `https://www.google.com/maps?q=${location.latitude},${location.longitude}`
    window.open(url, '_blank')
  }

  const handleAssignComplaint = () => {
    if (!selectedComplaint) return
    
    // Validate form
    if (!assignmentForm.name || !assignmentForm.phone || !assignmentForm.email || !assignmentForm.department) {
      alert('Please fill in all fields')
      return
    }
    
    // Only auto-change status to assigned if current status is pending
    const newStatus = selectedComplaint.status === 'pending' ? 'assigned' : selectedComplaint.status
    
    // Update complaint with assignment
    const updatedComplaint = complaintsStorage.update(selectedComplaint.id, {
      assignedTo: {
        name: assignmentForm.name,
        phone: assignmentForm.phone,
        email: assignmentForm.email,
        department: assignmentForm.department
      },
      status: newStatus
    })
    
    if (updatedComplaint) {
      // Update local state
      setComplaints(prev => 
        prev.map(complaint => 
          complaint.id === selectedComplaint.id ? updatedComplaint : complaint
        )
      )
      
      // Update selected complaint
      setSelectedComplaint(updatedComplaint)
      
      // Close form and reset
      setShowAssignmentForm(false)
      setAssignmentForm({ name: '', phone: '', email: '', department: '' })
      
      const message = selectedComplaint.status === 'pending' 
        ? 'Complaint assigned successfully! Status changed to "Assigned".'
        : 'Company assignment updated successfully!'
      alert(message)
    }
  }

  const handleEditAssignment = () => {
    if (selectedComplaint?.assignedTo) {
      setAssignmentForm({
        name: selectedComplaint.assignedTo.name,
        phone: selectedComplaint.assignedTo.phone,
        email: selectedComplaint.assignedTo.email,
        department: selectedComplaint.assignedTo.department
      })
    }
    setShowAssignmentForm(true)
  }

  const cancelAssignment = () => {
    setShowAssignmentForm(false)
    setAssignmentForm({ name: '', phone: '', email: '', department: '' })
  }

  if (selectedComplaint) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-4">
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
              <Badge className={getPriorityColor(selectedComplaint.priority)}>
                {selectedComplaint.priority.toUpperCase()} PRIORITY
              </Badge>
            </div>
          </div>
        </header>

        {/* Complaint Details */}
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="space-y-6">
            {/* Status and Actions */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Status & Actions</CardTitle>
                  <Badge className={getStatusColor(selectedComplaint.status)}>
                    {selectedComplaint.status.toUpperCase()}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Current Status Display */}
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">
                      <strong>Current Status:</strong> {selectedComplaint.status.replace('-', ' ').toUpperCase()}
                    </p>
                  </div>

                  {/* Status Actions based on current status */}
                  <div className="flex gap-2 flex-wrap">
                    {selectedComplaint.status === 'pending' && (
                      <>
                        <div className="bg-blue-50 p-3 rounded-lg w-full mb-4">
                          <p className="text-sm text-blue-800">
                            📋 <strong>Pending Complaint:</strong> Assign to a company first, then status can progress to Assigned → In Progress → Completed
                          </p>
                        </div>
                        
                        {/* Only show Reject option for pending complaints */}
                        <Button
                          variant="destructive"
                          onClick={() => updateComplaintStatus(selectedComplaint.id, 'rejected')}
                          size="sm"
                        >
                          Reject Complaint
                        </Button>
                      </>
                    )}

                    {selectedComplaint.status === 'assigned' && (
                      <>
                        <div className="bg-green-50 p-3 rounded-lg w-full mb-4">
                          <p className="text-sm text-green-800">
                            ✅ <strong>Assigned:</strong> Company details are set. Ready to start work.
                          </p>
                        </div>
                        
                        <Button
                          variant="default"
                          onClick={() => updateComplaintStatus(selectedComplaint.id, 'in-progress')}
                          size="sm"
                        >
                          Start Work (In Progress)
                        </Button>
                      </>
                    )}

                    {selectedComplaint.status === 'in-progress' && (
                      <>
                        <div className="bg-purple-50 p-3 rounded-lg w-full mb-4">
                          <p className="text-sm text-purple-800">
                            🔧 <strong>In Progress:</strong> Work is ongoing. Mark as completed when finished.
                          </p>
                        </div>
                        
                        <Button
                          variant="default"
                          onClick={() => updateComplaintStatus(selectedComplaint.id, 'completed')}
                          size="sm"
                        >
                          Mark as Completed
                        </Button>
                      </>
                    )}

                    {selectedComplaint.status === 'completed' && (
                      <div className="bg-green-50 p-3 rounded-lg w-full">
                        <p className="text-sm text-green-800">
                          🎉 <strong>Completed:</strong> This complaint has been resolved successfully.
                        </p>
                      </div>
                    )}

                    {selectedComplaint.status === 'rejected' && (
                      <div className="bg-red-50 p-3 rounded-lg w-full">
                        <p className="text-sm text-red-800">
                          ❌ <strong>Rejected:</strong> This complaint has been rejected and will not be processed.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Assignment Management - Only show for pending or assigned complaints */}
            {(selectedComplaint.status === 'pending' || selectedComplaint.assignedTo) && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      <UserPlus className="w-5 h-5 mr-2" />
                      Company Assignment
                      {selectedComplaint.status === 'pending' && !selectedComplaint.assignedTo && (
                        <Badge variant="outline" className="ml-2 bg-yellow-50 text-yellow-800">
                          Required
                        </Badge>
                      )}
                    </CardTitle>
                    {!showAssignmentForm && selectedComplaint.status === 'pending' && (
                      <div className="flex gap-2">
                        {selectedComplaint.assignedTo ? (
                          <Button
                            variant="outline"
                            onClick={handleEditAssignment}
                            size="sm"
                          >
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Assignment
                          </Button>
                        ) : (
                          <Button
                            onClick={() => setShowAssignmentForm(true)}
                            size="sm"
                          >
                            <UserPlus className="w-4 h-4 mr-2" />
                            Assign to Company
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </CardHeader>
              <CardContent>
                {showAssignmentForm ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="companyName">Company/Contact Name *</Label>
                        <Input
                          id="companyName"
                          value={assignmentForm.name}
                          onChange={(e) => setAssignmentForm(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="e.g., ABC Construction Ltd."
                        />
                      </div>
                      <div>
                        <Label htmlFor="contactPhone">Contact Phone *</Label>
                        <Input
                          id="contactPhone"
                          value={assignmentForm.phone}
                          onChange={(e) => setAssignmentForm(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="e.g., +1-555-0123"
                        />
                      </div>
                      <div>
                        <Label htmlFor="contactEmail">Contact Email *</Label>
                        <Input
                          id="contactEmail"
                          type="email"
                          value={assignmentForm.email}
                          onChange={(e) => setAssignmentForm(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="e.g., contact@abcconstruction.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="department">Department/Service Type *</Label>
                        <Input
                          id="department"
                          value={assignmentForm.department}
                          onChange={(e) => setAssignmentForm(prev => ({ ...prev, department: e.target.value }))}
                          placeholder="e.g., Road Maintenance, Electrical"
                        />
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-4 border-t">
                      <Button onClick={handleAssignComplaint}>
                        <Save className="w-4 h-4 mr-2" />
                        {selectedComplaint.status === 'pending' 
                          ? 'Assign & Change Status to "Assigned"' 
                          : 'Update Assignment'
                        }
                      </Button>
                      <Button variant="outline" onClick={cancelAssignment}>
                        <X className="w-4 h-4 mr-2" />
                        Cancel
                      </Button>
                    </div>
                    
                    {selectedComplaint.status === 'pending' && (
                      <div className="bg-blue-50 p-3 rounded-lg mt-4">
                        <p className="text-sm text-blue-800">
                          💡 <strong>Note:</strong> Assigning a company will automatically change the complaint status from "Pending" to "Assigned"
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    {selectedComplaint.assignedTo ? (
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold text-gray-900">Company/Contact</h4>
                            <p className="text-gray-600">{selectedComplaint.assignedTo.name}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">Department</h4>
                            <p className="text-gray-600">{selectedComplaint.assignedTo.department}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">Phone</h4>
                            <p className="text-gray-600">
                              <a href={`tel:${selectedComplaint.assignedTo.phone}`} className="text-blue-600 hover:underline">
                                {selectedComplaint.assignedTo.phone}
                              </a>
                            </p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">Email</h4>
                            <p className="text-gray-600">
                              <a href={`mailto:${selectedComplaint.assignedTo.email}`} className="text-blue-600 hover:underline">
                                {selectedComplaint.assignedTo.email}
                              </a>
                            </p>
                          </div>
                        </div>
                        <div className="bg-green-50 p-3 rounded-lg">
                          <p className="text-sm text-green-800">
                            ✅ This complaint has been assigned to <strong>{selectedComplaint.assignedTo.name}</strong>
                            {selectedComplaint.status === 'pending' && (
                              <span className="block mt-1">Status will change to "Assigned" after saving.</span>
                            )}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8 bg-yellow-50 rounded-lg border-2 border-yellow-200">
                        <UserPlus className="w-12 h-12 mx-auto mb-4 text-yellow-600" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          Assignment Required
                        </h3>
                        <p className="text-gray-600 mb-4">
                          This complaint must be assigned to a company before it can progress to "Assigned" status.
                        </p>
                        <Button
                          onClick={() => setShowAssignmentForm(true)}
                          size="sm"
                        >
                          <UserPlus className="w-4 h-4 mr-2" />
                          Assign to Company
                        </Button>
                      </div>
                    )}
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
                    <h4 className="font-semibold text-gray-900">Complaint ID</h4>
                    <p className="text-gray-600">#{selectedComplaint.id}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Submitted By</h4>
                    <p className="text-gray-600">{selectedComplaint.userEmail}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Date Submitted</h4>
                    <p className="text-gray-600">
                      {new Date(selectedComplaint.createdAt).toLocaleString()}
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
                      onClick={() => openLocationInMaps(selectedComplaint.location)}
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
                  <CardTitle>Attached Image</CardTitle>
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

            {/* Status History */}
            {selectedComplaint.statusHistory && selectedComplaint.statusHistory.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Status History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedComplaint.statusHistory.map((history, index) => (
                      <div key={index} className="flex items-start gap-3 pb-3 border-b last:border-b-0">
                        <div className="flex-shrink-0">
                          <Badge className={getStatusColor(history.status)} variant="outline">
                            {history.status}
                          </Badge>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-600">{history.note}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(history.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}


          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Image 
                src="/civic-alert-logo.png"
                alt="Civic Alert Logo"
                width={32}
                height={32}
                className="mr-3"
              />
              <h1 className="text-2xl font-bold text-gray-900">Civic Alert - Complaints Management</h1>
            </div>
            <Link href="/admin">
              <Button variant="outline">
                Back to Admin Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="space-y-4">
          {/* Status Filters */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filter by Status:</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                onClick={() => setFilter('all')}
                size="sm"
              >
                All ({complaints.length})
              </Button>
              <Button
                variant={filter === 'pending' ? 'default' : 'outline'}
                onClick={() => setFilter('pending')}
                size="sm"
              >
                Pending ({complaints.filter(c => c.status === 'pending').length})
              </Button>
              <Button
                variant={filter === 'assigned' ? 'default' : 'outline'}
                onClick={() => setFilter('assigned')}
                size="sm"
              >
                Assigned ({complaints.filter(c => c.status === 'assigned').length})
              </Button>
              <Button
                variant={filter === 'in-progress' ? 'default' : 'outline'}
                onClick={() => setFilter('in-progress')}
                size="sm"
              >
                In Progress ({complaints.filter(c => c.status === 'in-progress').length})
              </Button>
              <Button
                variant={filter === 'completed' ? 'default' : 'outline'}
                onClick={() => setFilter('completed')}
                size="sm"
              >
                Completed ({complaints.filter(c => c.status === 'completed').length})
              </Button>
              <Button
                variant={filter === 'rejected' ? 'default' : 'outline'}
                onClick={() => setFilter('rejected')}
                size="sm"
              >
                Rejected ({complaints.filter(c => c.status === 'rejected').length})
              </Button>
            </div>
          </div>

          {/* Priority Filters */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filter by Priority:</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={priorityFilter === 'all' ? 'default' : 'outline'}
                onClick={() => setPriorityFilter('all')}
                size="sm"
              >
                All Priorities ({complaints.length})
              </Button>
              <Button
                variant={priorityFilter === 'high' ? 'default' : 'outline'}
                onClick={() => setPriorityFilter('high')}
                size="sm"
                className="bg-red-50 hover:bg-red-100 text-red-700 border-red-200 data-[state=open]:bg-red-100"
              >
                High Priority ({complaints.filter(c => c.priority === 'high').length})
              </Button>
              <Button
                variant={priorityFilter === 'medium' ? 'default' : 'outline'}
                onClick={() => setPriorityFilter('medium')}
                size="sm"
                className="bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200 data-[state=open]:bg-orange-100"
              >
                Medium Priority ({complaints.filter(c => c.priority === 'medium').length})
              </Button>
              <Button
                variant={priorityFilter === 'low' ? 'default' : 'outline'}
                onClick={() => setPriorityFilter('low')}
                size="sm"
                className="bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200 data-[state=open]:bg-gray-100"
              >
                Low Priority ({complaints.filter(c => c.priority === 'low').length})
              </Button>
            </div>
          </div>

          {/* Active Filters Summary */}
          {(filter !== 'all' || priorityFilter !== 'all') && (
            <div className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
              <span className="font-medium">Active Filters:</span>
              {filter !== 'all' && <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">Status: {filter}</span>}
              {priorityFilter !== 'all' && <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">Priority: {priorityFilter}</span>}
              <span className="ml-2">({filteredComplaints.length} complaints shown)</span>
            </div>
          )}
        </div>
      </div>

      {/* Complaints List */}
      <main className="max-w-7xl mx-auto px-4 py-4">
        <div className="space-y-4">
          {filteredComplaints.map((complaint) => (
            <Card key={complaint.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{complaint.problemType}</h3>
                      <Badge className={getStatusColor(complaint.status)}>
                        {complaint.status}
                      </Badge>
                      <Badge className={getPriorityColor(complaint.priority)}>
                        {complaint.priority}
                      </Badge>
                    </div>
                    
                    <p className="text-gray-600 mb-3 line-clamp-2">
                      {complaint.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {complaint.userEmail}
                      </div>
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
                          Image
                        </div>
                      )}
                    </div>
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
              <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No complaints found
              </h3>
              <p className="text-gray-600">
                {filter === 'all' 
                  ? 'No complaints have been submitted yet.' 
                  : `No complaints with status "${filter}" found.`
                }
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default function AdminComplaintsPage() {
  return (
    <AdminAuthProvider>
      <AdminComplaintsContent />
    </AdminAuthProvider>
  )
}