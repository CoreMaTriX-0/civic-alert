// lib/complaints-storage.ts
export interface Complaint {
  id: string
  userId: string
  userEmail: string
  problemType: string
  description: string
  location: {
    latitude: number
    longitude: number
    address?: string
  } | null
  image: string | null
  status: 'pending' | 'assigned' | 'in-progress' | 'completed' | 'rejected'
  priority: 'low' | 'medium' | 'high'
  createdAt: string
  updatedAt: string
  assignedTo?: {
    name: string
    phone: string
    email: string
    department: string
  }
  statusHistory: {
    status: string
    timestamp: string
    note?: string
  }[]
  estimatedCompletion?: string
}

const STORAGE_KEY = 'civic_alert_complaints'

export const complaintsStorage = {
  // Get all complaints (sorted by latest first)
  getAll: (): Complaint[] => {
    if (typeof window === 'undefined') return []
    try {
      // Add extra safety check for localStorage availability
      if (!window.localStorage) return []
      
      const stored = localStorage.getItem(STORAGE_KEY)
      console.log(`[complaintsStorage.getAll] Retrieved from localStorage (${STORAGE_KEY}):`, stored)
      
      const complaints = stored ? JSON.parse(stored) : []
      console.log(`[complaintsStorage.getAll] Parsed complaints:`, complaints)
      
      // Sort by createdAt date, latest first
      const sortedComplaints = complaints.sort((a: Complaint, b: Complaint) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      
      console.log(`[complaintsStorage.getAll] Returning ${sortedComplaints.length} complaints`)
      return sortedComplaints
    } catch (error) {
      console.error('Error reading complaints from storage:', error)
      return []
    }
  },

  // Get complaints for a specific user (sorted by latest first)
  getByUser: (userId: string): Complaint[] => {
    const allComplaints = complaintsStorage.getAll()
    const userComplaints = allComplaints.filter(complaint => complaint.userId === userId)
    // Sort by createdAt date, latest first (double-check sorting)
    return userComplaints.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  },

  // Add a new complaint
  add: (complaint: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt' | 'statusHistory'>): Complaint => {
    console.log(`[complaintsStorage.add] Adding new complaint:`, complaint)
    
    const complaints = complaintsStorage.getAll()
    console.log(`[complaintsStorage.add] Current complaints before adding:`, complaints.length)
    
    const newComplaint: Complaint = {
      ...complaint,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      statusHistory: [{
        status: complaint.status,
        timestamp: new Date().toISOString(),
        note: 'Complaint submitted'
      }]
    }
    
    console.log(`[complaintsStorage.add] New complaint created:`, newComplaint)
    
    complaints.push(newComplaint)
    console.log(`[complaintsStorage.add] Total complaints after adding:`, complaints.length)
    
    complaintsStorage.save(complaints)
    
    // Verify the complaint was saved
    const savedComplaints = complaintsStorage.getAll()
    console.log(`[complaintsStorage.add] Verification - total complaints after save:`, savedComplaints.length)
    
    return newComplaint
  },

  // Update a complaint
  update: (id: string, updates: Partial<Complaint>): Complaint | null => {
    const complaints = complaintsStorage.getAll()
    const index = complaints.findIndex(c => c.id === id)
    
    if (index === -1) return null
    
    const updatedComplaint = {
      ...complaints[index],
      ...updates,
      updatedAt: new Date().toISOString()
    }

    // If status changed, add to history
    if (updates.status && updates.status !== complaints[index].status) {
      updatedComplaint.statusHistory = [
        ...complaints[index].statusHistory,
        {
          status: updates.status,
          timestamp: new Date().toISOString(),
          note: updates.status === 'assigned' ? 'Complaint assigned to team member' :
                updates.status === 'in-progress' ? 'Work in progress' :
                updates.status === 'completed' ? 'Complaint resolved' :
                updates.status === 'rejected' ? 'Complaint rejected' :
                `Status changed to ${updates.status}`
        }
      ]
    }
    
    complaints[index] = updatedComplaint
    complaintsStorage.save(complaints)
    return updatedComplaint
  },

  // Delete a complaint
  delete: (id: string): boolean => {
    const complaints = complaintsStorage.getAll()
    const filteredComplaints = complaints.filter(c => c.id !== id)
    
    if (filteredComplaints.length === complaints.length) return false
    
    complaintsStorage.save(filteredComplaints)
    return true
  },

  // Save complaints to storage
  save: (complaints: Complaint[]) => {
    if (typeof window === 'undefined') return
    try {
      // Add extra safety check for localStorage availability
      if (!window.localStorage) return
      
      console.log(`[complaintsStorage.save] Saving ${complaints.length} complaints to localStorage (${STORAGE_KEY})`)
      console.log(`[complaintsStorage.save] Data being saved:`, complaints)
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints))
      
      // Verify the save was successful
      const saved = localStorage.getItem(STORAGE_KEY)
      console.log(`[complaintsStorage.save] Verification - saved data:`, saved)
    } catch (error) {
      console.error('Error saving complaints to storage:', error)
    }
  },

  // Clear all complaints (for development/testing)
  clear: () => {
    if (typeof window === 'undefined') return
    localStorage.removeItem(STORAGE_KEY)
  },

  // Seed with initial data (for development)
  seedData: () => {
    const existing = complaintsStorage.getAll()
    if (existing.length > 0) return // Don't seed if data already exists

    const mockComplaints: Complaint[] = [
      {
        id: '1',
        userId: 'demo-user',
        userEmail: 'demo@example.com',
        problemType: 'Road Damage/Potholes',
        description: 'Large pothole on Main Street causing vehicle damage. The hole is approximately 2 feet wide and 6 inches deep.',
        location: {
          latitude: 40.7128,
          longitude: -74.0060,
          address: 'Main Street, Downtown'
        },
        image: null,
        status: 'in-progress',
        priority: 'high',
        createdAt: '2024-01-15T10:30:00Z',
        updatedAt: '2024-01-16T09:20:00Z',
        assignedTo: {
          name: 'John Smith',
          phone: '+1-555-0123',
          email: 'john.smith@cityworks.gov',
          department: 'Road Maintenance'
        },
        statusHistory: [
          {
            status: 'pending',
            timestamp: '2024-01-15T10:30:00Z',
            note: 'Complaint submitted'
          },
          {
            status: 'assigned',
            timestamp: '2024-01-15T14:20:00Z',
            note: 'Assigned to Road Maintenance team'
          },
          {
            status: 'in-progress',
            timestamp: '2024-01-16T09:20:00Z',
            note: 'Work crew dispatched to location'
          }
        ],
        estimatedCompletion: '2024-01-18T17:00:00Z'
      },
      {
        id: '2',
        userId: 'demo-user',
        userEmail: 'demo@example.com',
        problemType: 'Streetlight Issues',
        description: 'Street light has been flickering for weeks and is now completely out. Area is very dark at night, creating safety concerns.',
        location: {
          latitude: 40.7589,
          longitude: -73.9851,
          address: 'Oak Avenue, Residential Area'
        },
        image: null,
        status: 'completed',
        priority: 'medium',
        createdAt: '2024-01-14T15:45:00Z',
        updatedAt: '2024-01-18T14:30:00Z',
        assignedTo: {
          name: 'Sarah Johnson',
          phone: '+1-555-0456',
          email: 'sarah.johnson@electricaldept.gov',
          department: 'Electrical Maintenance'
        },
        statusHistory: [
          {
            status: 'pending',
            timestamp: '2024-01-14T15:45:00Z',
            note: 'Complaint submitted'
          },
          {
            status: 'assigned',
            timestamp: '2024-01-15T09:00:00Z',
            note: 'Assigned to Electrical Maintenance team'
          },
          {
            status: 'in-progress',
            timestamp: '2024-01-16T10:30:00Z',
            note: 'Technician dispatched to repair streetlight'
          },
          {
            status: 'completed',
            timestamp: '2024-01-18T14:30:00Z',
            note: 'Streetlight repaired and tested successfully'
          }
        ]
      }
    ]

    complaintsStorage.save(mockComplaints)
  }
}