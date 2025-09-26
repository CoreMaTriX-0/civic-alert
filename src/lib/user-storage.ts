// User Storage System for managing user profile data
// This extends the basic Supabase auth with additional profile information

export interface UserProfile {
  id: string
  full_name: string
  contact_number: string
  email: string
  address: string
  created_at: string
  updated_at?: string
}

const USER_STORAGE_KEY = 'civic_alert_user_profiles'

// Store user profile data in localStorage (centralized approach)
export const userStorage = {
  // Save user profile
  saveUserProfile: (profile: UserProfile): void => {
    try {
      const users = userStorage.getAllUserProfiles()
      const existingIndex = users.findIndex(u => u.id === profile.id)
      
      if (existingIndex >= 0) {
        users[existingIndex] = profile
      } else {
        users.push(profile)
      }
      
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(users))
      console.log('User profile saved:', profile.email)
    } catch (error) {
      console.error('Error saving user profile:', error)
    }
  },

  // Get user profile by ID
  getUserProfile: (userId: string): UserProfile | null => {
    try {
      const users = userStorage.getAllUserProfiles()
      return users.find(u => u.id === userId) || null
    } catch (error) {
      console.error('Error retrieving user profile:', error)
      return null
    }
  },

  // Update user profile
  updateUserProfile: (userId: string, updates: Partial<UserProfile>): boolean => {
    try {
      const existingProfile = userStorage.getUserProfile(userId)
      if (!existingProfile) return false

      const updatedProfile = {
        ...existingProfile,
        ...updates,
        updated_at: new Date().toISOString()
      }

      userStorage.saveUserProfile(updatedProfile)
      return true
    } catch (error) {
      console.error('Error updating user profile:', error)
      return false
    }
  },

  // Get all user profiles (for admin purposes)
  getAllUserProfiles: (): UserProfile[] => {
    try {
      const usersData = localStorage.getItem(USER_STORAGE_KEY)
      if (!usersData) return []
      
      const users = JSON.parse(usersData)
      return users.sort((a: UserProfile, b: UserProfile) => 
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      )
    } catch (error) {
      console.error('Error retrieving all user profiles:', error)
      return []
    }
  },

  // Delete user profile from localStorage
  deleteUserProfile: (userId: string): boolean => {
    try {
      const users = userStorage.getAllUserProfiles()
      const updatedUsers = users.filter(u => u.id !== userId)
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updatedUsers))
      console.log('User profile deleted from localStorage:', userId)
      return true
    } catch (error) {
      console.error('Error deleting user profile:', error)
      return false
    }
  },

  // Complete user deletion (localStorage + provides guidance for Supabase)
  deleteUserCompletely: async (userId: string, userEmail: string): Promise<{
    success: boolean
    localStorageDeleted: boolean
    supabaseGuidance: string
    error?: string
  }> => {
    try {
      // Delete from localStorage
      const localStorageSuccess = userStorage.deleteUserProfile(userId)
      
      return {
        success: localStorageSuccess,
        localStorageDeleted: localStorageSuccess,
        supabaseGuidance: localStorageSuccess 
          ? `✅ User ${userEmail} deleted from localStorage. To complete deletion, remove from Supabase Dashboard: https://supabase.com/dashboard/project/oiwxcztjbrnejpicsxbl/auth/users`
          : `❌ Failed to delete ${userEmail} from localStorage. Please try again.`
      }
    } catch (error: any) {
      console.error('Error in complete user deletion:', error)
      return {
        success: false,
        localStorageDeleted: false,
        supabaseGuidance: `❌ Error occurred during deletion: ${error.message}`,
        error: error.message
      }
    }
  },

  // Manual user creation (for when Supabase user exists but localStorage profile doesn't)
  createMissingUserProfile: (userData: {
    id?: string
    full_name: string
    contact_number: string
    email: string
    address: string
  }): UserProfile => {
    try {
      const userProfile: UserProfile = {
        id: userData.id || `manual_${Date.now()}`,
        full_name: userData.full_name.trim(),
        contact_number: userData.contact_number.trim(),
        email: userData.email.trim().toLowerCase(),
        address: userData.address.trim(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }

      // Save to localStorage
      userStorage.saveUserProfile(userProfile)
      console.log('Manual user profile created:', userProfile.email)
      
      return userProfile
    } catch (error) {
      console.error('Error creating manual user profile:', error)
      throw error
    }
  },

  // Simple sync function that doesn't require admin privileges
  syncWithSupabase: async (): Promise<{
    success: boolean
    synced: number
    errors: string[]
    message: string
  }> => {
    try {
      // Import Supabase client dynamically to avoid SSR issues
      const { createClient } = await import('@/lib/supabase/client')
      const supabase = createClient()
      
      // Check if we can get the current user (basic approach)
      const { data: { user }, error } = await supabase.auth.getUser()
      
      if (error) {
        return {
          success: false,
          synced: 0,
          errors: [error.message],
          message: 'Unable to connect to Supabase. Please check your connection.'
        }
      }

      // If no user is logged in, we can't sync (this approach requires login)
      if (!user) {
        return {
          success: true,
          synced: 0,
          errors: [],
          message: 'No authenticated user found. Please ensure users are logged in for sync to work automatically.'
        }
      }

      // Check if current user exists in localStorage
      const existingProfile = userStorage.getUserProfile(user.id)
      
      if (existingProfile) {
        return {
          success: true,
          synced: 0,
          errors: [],
          message: 'Current user is already synced. For full sync, please provide user details manually or use Supabase Dashboard.'
        }
      }

      // Create profile for current user if missing
      const userProfile: UserProfile = {
        id: user.id,
        full_name: user.user_metadata?.full_name || 
                  user.user_metadata?.name || 
                  user.email?.split('@')[0] || 'Unknown User',
        contact_number: user.user_metadata?.contact_number || 
                       user.user_metadata?.phone || 'Not provided',
        email: user.email || 'No email',
        address: user.user_metadata?.address || 'Not provided',
        created_at: user.created_at || new Date().toISOString(),
        updated_at: new Date().toISOString()
      }

      userStorage.saveUserProfile(userProfile)

      return {
        success: true,
        synced: 1,
        errors: [],
        message: 'Successfully synced current user to admin dashboard.'
      }

    } catch (error: any) {
      console.error('Error in Supabase sync:', error)
      return {
        success: false,
        synced: 0,
        errors: [error.message],
        message: 'Failed to sync with Supabase. Check console for details.'
      }
    }
  },

  // Search users by name or email
  searchUsers: (query: string): UserProfile[] => {
    try {
      const allProfiles = userStorage.getAllUserProfiles()
      const searchTerm = query.toLowerCase()
      
      return allProfiles.filter(profile => 
        profile.full_name.toLowerCase().includes(searchTerm) ||
        profile.email.toLowerCase().includes(searchTerm) ||
        profile.contact_number.includes(searchTerm)
      )
    } catch (error) {
      console.error('Error searching users:', error)
      return []
    }
  },

  // Get user statistics
  getUserStats: () => {
    try {
      const allProfiles = userStorage.getAllUserProfiles()
      const now = new Date()
      const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

      return {
        total: allProfiles.length,
        newThisWeek: allProfiles.filter(p => new Date(p.created_at) > oneWeekAgo).length,
        newThisMonth: allProfiles.filter(p => new Date(p.created_at) > oneMonthAgo).length,
        recentUsers: allProfiles.slice(0, 5)
      }
    } catch (error) {
      console.error('Error getting user stats:', error)
      return {
        total: 0,
        newThisWeek: 0,
        newThisMonth: 0,
        recentUsers: []
      }
    }
  }
}

// Validation utilities
export const validateUserData = {
  fullName: (name: string): string | null => {
    if (!name.trim()) return 'Full name is required'
    if (name.trim().length < 2) return 'Full name must be at least 2 characters'
    if (name.trim().length > 100) return 'Full name must be less than 100 characters'
    return null
  },

  contactNumber: (phone: string): string | null => {
    if (!phone.trim()) return 'Contact number is required'
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
    if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
      return 'Please enter a valid contact number'
    }
    return null
  },

  email: (email: string): string | null => {
    if (!email.trim()) return 'Email address is required'
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) return 'Please enter a valid email address'
    return null
  },

  address: (address: string): string | null => {
    if (!address.trim()) return 'Address is required'
    if (address.trim().length < 10) return 'Please enter a complete address'
    if (address.trim().length > 500) return 'Address must be less than 500 characters'
    return null
  },

  password: (password: string): string | null => {
    if (!password) return 'Password is required'
    if (password.length < 6) return 'Password must be at least 6 characters'
    if (password.length > 100) return 'Password must be less than 100 characters'
    return null
  },

  confirmPassword: (password: string, confirmPassword: string): string | null => {
    if (!confirmPassword) return 'Please confirm your password'
    if (password !== confirmPassword) return 'Passwords do not match'
    return null
  }
}