// Activity Tracking System for Admin Dashboard
// Tracks user activity across the application

export interface UserActivity {
  id: string
  userId: string
  userEmail: string
  activityType: 'login' | 'complaint_submitted' | 'registration' | 'page_visit'
  timestamp: string
  details?: string
}

export const activityStorage = {
  // Log a new activity
  logActivity: (activity: Omit<UserActivity, 'id' | 'timestamp'>): UserActivity => {
    const newActivity: UserActivity = {
      ...activity,
      id: `activity_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString()
    }

    try {
      const existingActivities = activityStorage.getAllActivities()
      const updatedActivities = [newActivity, ...existingActivities]
      
      // Keep only last 1000 activities to prevent localStorage bloat
      const limitedActivities = updatedActivities.slice(0, 1000)
      
      localStorage.setItem('civic_alert_user_activities', JSON.stringify(limitedActivities))
      console.log('Activity logged:', newActivity)
      return newActivity
    } catch (error) {
      console.error('Error logging activity:', error)
      return newActivity
    }
  },

  // Get all activities
  getAllActivities: (): UserActivity[] => {
    try {
      const activitiesData = localStorage.getItem('civic_alert_user_activities')
      return activitiesData ? JSON.parse(activitiesData) : []
    } catch (error) {
      console.error('Error retrieving activities:', error)
      return []
    }
  },

  // Get activities for today
  getTodaysActivities: (): UserActivity[] => {
    try {
      const allActivities = activityStorage.getAllActivities()
      const today = new Date()
      const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate())
      
      return allActivities.filter(activity => 
        new Date(activity.timestamp) >= todayStart
      )
    } catch (error) {
      console.error('Error getting today\'s activities:', error)
      return []
    }
  },

  // Get unique active users for today
  getTodaysActiveUsers: (): string[] => {
    try {
      const todaysActivities = activityStorage.getTodaysActivities()
      const activeUserEmails = new Set(todaysActivities.map(activity => activity.userEmail))
      return Array.from(activeUserEmails)
    } catch (error) {
      console.error('Error getting active users:', error)
      return []
    }
  },

  // Get activities by user
  getActivitiesByUser: (userEmail: string): UserActivity[] => {
    try {
      const allActivities = activityStorage.getAllActivities()
      return allActivities.filter(activity => activity.userEmail === userEmail)
    } catch (error) {
      console.error('Error getting user activities:', error)
      return []
    }
  },

  // Get recent activities (for admin dashboard)
  getRecentActivities: (limit: number = 20): UserActivity[] => {
    try {
      const allActivities = activityStorage.getAllActivities()
      return allActivities.slice(0, limit)
    } catch (error) {
      console.error('Error getting recent activities:', error)
      return []
    }
  },

  // Clear old activities (keep only last 30 days)
  cleanupOldActivities: (): void => {
    try {
      const allActivities = activityStorage.getAllActivities()
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      
      const recentActivities = allActivities.filter(activity => 
        new Date(activity.timestamp) >= thirtyDaysAgo
      )
      
      localStorage.setItem('civic_alert_user_activities', JSON.stringify(recentActivities))
      console.log(`Cleaned up old activities. Kept ${recentActivities.length} recent activities.`)
    } catch (error) {
      console.error('Error cleaning up activities:', error)
    }
  },

  // Get activity statistics
  getActivityStats: () => {
    try {
      const allActivities = activityStorage.getAllActivities()
      const todaysActivities = activityStorage.getTodaysActivities()
      
      const now = new Date()
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
      
      const weekActivities = allActivities.filter(a => new Date(a.timestamp) >= weekAgo)
      const monthActivities = allActivities.filter(a => new Date(a.timestamp) >= monthAgo)
      
      return {
        total: allActivities.length,
        today: todaysActivities.length,
        thisWeek: weekActivities.length,
        thisMonth: monthActivities.length,
        activeUsersToday: activityStorage.getTodaysActiveUsers().length,
        activeUsersThisWeek: new Set(weekActivities.map(a => a.userEmail)).size,
        activeUsersThisMonth: new Set(monthActivities.map(a => a.userEmail)).size
      }
    } catch (error) {
      console.error('Error getting activity stats:', error)
      return {
        total: 0,
        today: 0,
        thisWeek: 0,
        thisMonth: 0,
        activeUsersToday: 0,
        activeUsersThisWeek: 0,
        activeUsersThisMonth: 0
      }
    }
  }
}

// Helper function to log common activities
export const logUserActivity = {
  registration: (userEmail: string, details?: string) => {
    return activityStorage.logActivity({
      userId: 'unknown',
      userEmail,
      activityType: 'registration',
      details
    })
  },

  login: (userEmail: string, details?: string) => {
    return activityStorage.logActivity({
      userId: 'unknown',
      userEmail,
      activityType: 'login',
      details
    })
  },

  complaintSubmitted: (userEmail: string, complaintType: string) => {
    return activityStorage.logActivity({
      userId: 'unknown',
      userEmail,
      activityType: 'complaint_submitted',
      details: `Submitted complaint: ${complaintType}`
    })
  },

  pageVisit: (userEmail: string, page: string) => {
    return activityStorage.logActivity({
      userId: 'unknown',
      userEmail,
      activityType: 'page_visit',
      details: `Visited: ${page}`
    })
  }
}