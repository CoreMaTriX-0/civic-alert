'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import AdminAuthProvider from '@/components/auth/admin-auth-provider'
import { complaintsStorage, type Complaint } from '@/lib/complaints-storage'
import { userStorage, type UserProfile } from '@/lib/user-storage'
import { activityStorage } from '@/lib/activity-storage'
import { 
  Users, 
  Settings, 
  Database, 
  Shield, 
  Activity, 
  AlertTriangle,
  FileText,
  BarChart3,
  LogOut,
  Filter,
  Eye,
  Calendar,
  MapPin,
  Camera,
  UserMinus,
  ExternalLink,
  RefreshCw
} from 'lucide-react'

function AdminDashboard() {
  const router = useRouter()
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeToday: 0,
    newThisWeek: 0,
    totalComplaints: 0,
    pendingComplaints: 0,
    resolvedComplaints: 0
  })

  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all')
  const [syncing, setSyncing] = useState(false)

  const [recentActivities, setRecentActivities] = useState<Array<{
    id: string
    type: 'complaint_new' | 'complaint_updated' | 'complaint_resolved' | 'system'
    message: string
    timestamp: string
    color: string
  }>>([]);

  useEffect(() => {
    // Initial load
    fetchStats()
    fetchRecentActivities()

    // Set up periodic refresh every 30 seconds
    const intervalId = setInterval(() => {
      fetchStats()
      fetchRecentActivities()
    }, 30000)

    // Refresh when page becomes visible (user switches back to tab)
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        fetchStats()
        fetchRecentActivities()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    // Cleanup interval and event listener on unmount
    return () => {
      clearInterval(intervalId)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  const fetchStats = () => {
    const allComplaints = complaintsStorage.getAll()
    const userStats = userStorage.getUserStats()
    
    // Update complaints state
    setComplaints(allComplaints)
    
    // Add some demo activity if no activities exist (for demonstration)
    const existingActivities = activityStorage.getAllActivities()
    if (existingActivities.length === 0) {
      // Add some sample activities for today
      activityStorage.logActivity({
        userId: 'demo-1',
        userEmail: 'john.doe@example.com',
        activityType: 'login',
        details: 'User logged in'
      })
      
      activityStorage.logActivity({
        userId: 'demo-2',
        userEmail: 'jane.smith@example.com',
        activityType: 'page_visit',
        details: 'Visited complaints page'
      })
    }
    
    // Debug logging
    console.log('Admin Dashboard - User Stats:', userStats)
    console.log('Admin Dashboard - All Users:', userStorage.getAllUserProfiles())
    console.log('Admin Dashboard - All Complaints:', complaints)
    
    // Calculate date ranges
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    
    // Get today's complaints
    const todaysComplaints = allComplaints.filter(c => {
      const complaintDate = new Date(c.createdAt)
      return complaintDate >= today
    })
    
    // Get users who registered today
    const allUsers = userStorage.getAllUserProfiles()
    const todaysUsers = allUsers.filter(user => {
      const userDate = new Date(user.created_at)
      return userDate >= today
    })
    
    // Get activity-based active users (more comprehensive)
    const activityStats = activityStorage.getActivityStats()
    const todaysActiveUsers = activityStorage.getTodaysActiveUsers()
    
    // Combine all possible active users for today
    const activeUserEmails = new Set([
      ...todaysComplaints.map(c => c.userEmail),
      ...todaysUsers.map(u => u.email),
      ...todaysActiveUsers
    ])
    
    console.log('Admin Dashboard - Todays Complaints:', todaysComplaints)
    console.log('Admin Dashboard - Todays Users:', todaysUsers)
    console.log('Admin Dashboard - Activity Stats:', activityStats)
    console.log('Admin Dashboard - Active User Emails:', Array.from(activeUserEmails))
    
    const newStats = {
      totalUsers: userStats.total,
      activeToday: Math.max(activeUserEmails.size, activityStats.activeUsersToday),
      newThisWeek: userStats.newThisWeek,
      totalComplaints: allComplaints.length,
      pendingComplaints: allComplaints.filter(c => c.status === 'pending').length,
      resolvedComplaints: allComplaints.filter(c => c.status === 'completed').length
    }
    
    console.log('Admin Dashboard - New Stats:', newStats)
    setStats(newStats)
    setLastUpdated(new Date())
  }

  const fetchRecentActivities = () => {
    const complaints = complaintsStorage.getAll()
    const activities: Array<{
      id: string
      type: 'complaint_new' | 'complaint_updated' | 'complaint_resolved' | 'system'
      message: string
      timestamp: string
      color: string
    }> = []

    // Add complaint creation activities
    complaints
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10)
      .forEach(complaint => {
        activities.push({
          id: `new_${complaint.id}`,
          type: 'complaint_new',
          message: `New complaint: ${complaint.problemType} from ${complaint.userEmail}`,
          timestamp: complaint.createdAt,
          color: 'orange'
        })
      })

    // Add status change activities from status history
    complaints.forEach(complaint => {
      complaint.statusHistory.forEach(history => {
        if (history.status === 'completed') {
          activities.push({
            id: `resolved_${complaint.id}_${history.timestamp}`,
            type: 'complaint_resolved',
            message: `Complaint resolved: ${complaint.problemType}`,
            timestamp: history.timestamp,
            color: 'green'
          })
        } else if (history.status === 'in-progress') {
          activities.push({
            id: `updated_${complaint.id}_${history.timestamp}`,
            type: 'complaint_updated',
            message: `Complaint updated: ${complaint.problemType} - now in progress`,
            timestamp: history.timestamp,
            color: 'blue'
          })
        }
      })
    })

    // Sort by timestamp and take recent 8 activities
    const sortedActivities = activities
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 8)

    setRecentActivities(sortedActivities)
  }

  const getRelativeTime = (timestamp: string) => {
    const now = new Date()
    const activityTime = new Date(timestamp)
    const diffInMinutes = Math.floor((now.getTime() - activityTime.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 1) return 'Just now'
    if (diffInMinutes < 60) return `${diffInMinutes} min ago`
    
    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`
    
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`
    
    return activityTime.toLocaleDateString()
  }

  const getActivityColor = (color: string) => {
    const colors = {
      'orange': 'bg-orange-500',
      'green': 'bg-green-500',
      'blue': 'bg-blue-500',
      'gray': 'bg-gray-500',
      'red': 'bg-red-500'
    }
    return colors[color as keyof typeof colors] || 'bg-gray-500'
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

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100/80 text-red-800 border-red-200/50 hover:bg-red-200/60 hover:backdrop-blur-sm hover:border-red-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-red-200/50'
      case 'medium': return 'bg-orange-100/80 text-orange-800 border-orange-200/50 hover:bg-orange-200/60 hover:backdrop-blur-sm hover:border-orange-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-orange-200/50'
      case 'low': return 'bg-gray-100/80 text-gray-800 border-gray-200/50 hover:bg-gray-200/60 hover:backdrop-blur-sm hover:border-gray-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-gray-200/50'
      default: return 'bg-gray-100/80 text-gray-800 border-gray-200/50 hover:bg-gray-200/60 hover:backdrop-blur-sm hover:border-gray-300/60 transition-all duration-200 hover:shadow-lg hover:shadow-gray-200/50'
    }
  }

  const filteredComplaints = priorityFilter === 'all' 
    ? complaints 
    : complaints.filter(complaint => complaint.priority === priorityFilter)

  const openSupabaseDashboard = () => {
    window.open('https://supabase.com/dashboard/project/oiwxcztjbrnejpicsxbl/auth/users', '_blank')
  }

  const handleSyncUsers = async () => {
    setSyncing(true)
    try {
      const result = await userStorage.syncWithSupabase()
      
      if (result.success) {
        // Refresh stats to show newly synced users
        fetchStats()
        
        let message = result.message
        if (result.synced === 0) {
          message += ' All users are already synchronized.'
        } else {
          message += ` ${result.synced} new user(s) added to admin dashboard.`
        }
        
        if (result.errors.length > 0) {
          message += `\n\nWarnings:\n${result.errors.join('\n')}`
        }
        
        alert(`✅ User Synchronization Complete!\n\n${message}`)
      } else {
        alert(`❌ Synchronization Failed\n\n${result.message}\n\nErrors:\n${result.errors.join('\n')}`)
      }
    } catch (error: any) {
      console.error('Sync error:', error)
      alert(`❌ Synchronization Error\n\nFailed to sync users: ${error.message}`)
    } finally {
      setSyncing(false)
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuth')
    sessionStorage.removeItem('adminEmail')
    router.push('/admin/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center min-w-0 flex-1">
              <Image 
                src="/civic-alert-logo.png"
                alt="Civic Alert Logo"
                width={32}
                height={32}
                className="mr-2 sm:mr-3 flex-shrink-0"
              />
              <h1 className="text-lg sm:text-2xl font-bold text-gray-900 truncate">Civic Alert - Admin Dashboard</h1>
            </div>
            <div className="flex items-center space-x-1 sm:space-x-4">
              <Badge variant="outline" className="bg-blue-50 text-xs sm:text-sm hidden sm:inline-flex">
                ankityadav@admin.com
              </Badge>
              <Button 
                onClick={() => { fetchStats(); fetchRecentActivities(); }} 
                variant="outline" 
                size="sm"
                className="text-xs sm:text-sm"
                title="Refresh data"
              >
                <Activity className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Refresh</span>
              </Button>
              <Link href="/" className="hidden sm:inline">
                <Button variant="outline" size="sm">
                  Back to Dashboard
                </Button>
              </Link>
              <Button onClick={handleLogout} variant="outline" size="sm" className="text-xs sm:text-sm">
                <LogOut className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Logout</span>
                <span className="sm:hidden">Exit</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">
                Registered users
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Today</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeToday}</div>
              <p className="text-xs text-muted-foreground">
                Users active today
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Complaints</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalComplaints}</div>
              <p className="text-xs text-muted-foreground">
                {stats.pendingComplaints} pending
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New This Week</CardTitle>
              <Database className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.newThisWeek}</div>
              <p className="text-xs text-muted-foreground">
                New registrations
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Last Updated Indicator */}
        {lastUpdated && (
          <div className="mb-6 text-center">
            <p className="text-xs text-gray-500">
              Last updated: {lastUpdated.toLocaleTimeString()} • Auto-refreshes every 30 seconds
            </p>
          </div>
        )}

        {/* Main Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
                Complaints Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                View and manage user complaints. Track status, assign priorities, and resolve issues.
              </p>
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-gray-500">
                  <span className="text-orange-600 font-semibold">{stats.pendingComplaints}</span> pending
                </div>
                <div className="text-sm text-gray-500">
                  <span className="text-green-600 font-semibold">{stats.resolvedComplaints}</span> resolved
                </div>
              </div>
              <Link href="/admin/complaints">
                <Button className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  Manage Complaints
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2 text-blue-600" />
                User Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Manage user accounts, roles, and permissions. View user activity and statistics.
              </p>
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-gray-500">
                  <span className="text-blue-600 font-semibold">{stats.totalUsers}</span> total users
                </div>
                <div className="text-sm text-gray-500">
                  <span className="text-green-600 font-semibold">{stats.activeToday}</span> active today
                </div>
              </div>
              <Link href="/admin/users">
                <Button variant="outline" className="w-full">
                  <Users className="w-4 h-4 mr-2" />
                  Manage Users
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-green-600" />
                Analytics & Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                View system analytics, generate reports, and monitor platform performance.
              </p>
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-gray-500">
                  Weekly growth: <span className="text-green-600 font-semibold">+12%</span>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                <BarChart3 className="w-4 h-4 mr-2" />
                View Analytics
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* System Tools */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="w-5 h-5 mr-2" />
                System Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Database className="w-4 h-4 mr-2" />
                Database Management
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Shield className="w-4 h-4 mr-2" />
                Security Settings
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Activity className="w-4 h-4 mr-2" />
                System Logs
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Settings className="w-4 h-4 mr-2" />
                Configuration
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                Export User Data
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Send Notifications
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <BarChart3 className="w-4 h-4 mr-2" />
                Generate Reports
              </Button>
              <Button variant="destructive" className="w-full justify-start">
                <Shield className="w-4 h-4 mr-2" />
                Emergency Lockdown
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Users */}
        <Card className="mt-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Recent Users
              </CardTitle>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSyncUsers}
                  disabled={syncing}
                  className="text-xs"
                >
                  <RefreshCw className={`w-4 h-4 mr-1 ${syncing ? 'animate-spin' : ''}`} />
                  {syncing ? 'Syncing...' : 'Sync Users'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={openSupabaseDashboard}
                  className="text-xs"
                >
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Supabase Users
                </Button>
                <Link href="/admin/users">
                  <Button variant="outline" size="sm">
                    <UserMinus className="w-4 h-4 mr-2" />
                    Manage All Users
                  </Button>
                </Link>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {(() => {
                const userStats = userStorage.getUserStats()
                return userStats.recentUsers.length > 0 ? (
                  userStats.recentUsers.map((user, index) => (
                    <div 
                      key={user.id} 
                      className={`flex items-center justify-between py-3 ${index < userStats.recentUsers.length - 1 ? 'border-b' : ''}`}
                    >
                      <div className="flex-1">
                        <div className="font-medium text-sm">{user.full_name}</div>
                        <div className="text-xs text-gray-500">{user.email}</div>
                        <div className="text-xs text-gray-400">{user.contact_number}</div>
                        <div className="text-xs text-gray-400 truncate max-w-xs">{user.address}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-500">
                          {getRelativeTime(user.created_at)}
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          New User
                        </Badge>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>No users visible in admin dashboard</p>
                    <p className="text-sm mb-4">This could mean:</p>
                    <div className="text-xs text-left max-w-sm mx-auto space-y-1 mb-4">
                      <p>• No users have registered yet</p>
                      <p>• Users exist in Supabase but not synced to admin view</p>
                      <p>• Users registered via OAuth or external methods</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 justify-center">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleSyncUsers}
                        disabled={syncing}
                      >
                        <RefreshCw className={`w-4 h-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
                        {syncing ? 'Syncing...' : 'Sync Current User'}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={openSupabaseDashboard}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Check Supabase
                      </Button>
                    </div>
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200 max-w-md mx-auto">
                      <p className="text-xs text-blue-800 mb-2">
                        <strong>Quick Fix:</strong> If you see a user in Supabase but not here:
                      </p>
                      <ol className="text-xs text-blue-700 text-left space-y-1">
                        <li>1. Have the user log in once to the application</li>
                        <li>2. Click "Sync Current User" while they're logged in</li>
                        <li>3. Or use "Manage All Users" to add manually</li>
                      </ol>
                    </div>
                  </div>
                )
              })()}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.length > 0 ? (
                recentActivities.map((activity, index) => (
                  <div 
                    key={activity.id} 
                    className={`flex items-center justify-between py-2 ${index < recentActivities.length - 1 ? 'border-b' : ''}`}
                  >
                    <div className="flex items-center">
                      <div className={`w-2 h-2 ${getActivityColor(activity.color)} rounded-full mr-3`}></div>
                      <span className="text-sm">{activity.message}</span>
                    </div>
                    <span className="text-xs text-gray-500">{getRelativeTime(activity.timestamp)}</span>
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <Activity className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>No recent activity</p>
                  <p className="text-sm">Activity will appear here when complaints are submitted or updated</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Complaints with Priority Filter */}
        <Card className="mt-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Complaints Overview
              </CardTitle>
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <div className="flex gap-1">
                  <Button
                    variant={priorityFilter === 'all' ? 'default' : 'outline'}
                    onClick={() => setPriorityFilter('all')}
                    size="sm"
                    className="text-xs"
                  >
                    All ({complaints.length})
                  </Button>
                  <Button
                    variant={priorityFilter === 'high' ? 'default' : 'outline'}
                    onClick={() => setPriorityFilter('high')}
                    size="sm"
                    className="text-xs bg-red-50 hover:bg-red-100 text-red-700 border-red-200"
                  >
                    High ({complaints.filter(c => c.priority === 'high').length})
                  </Button>
                  <Button
                    variant={priorityFilter === 'medium' ? 'default' : 'outline'}
                    onClick={() => setPriorityFilter('medium')}
                    size="sm"
                    className="text-xs bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-200"
                  >
                    Medium ({complaints.filter(c => c.priority === 'medium').length})
                  </Button>
                  <Button
                    variant={priorityFilter === 'low' ? 'default' : 'outline'}
                    onClick={() => setPriorityFilter('low')}
                    size="sm"
                    className="text-xs bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200"
                  >
                    Low ({complaints.filter(c => c.priority === 'low').length})
                  </Button>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredComplaints.length > 0 ? (
                filteredComplaints.slice(0, 5).map((complaint, index) => (
                  <div 
                    key={complaint.id} 
                    className={`p-4 rounded-lg border ${index < Math.min(filteredComplaints.length, 5) - 1 ? 'border-b' : ''}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-sm">{complaint.problemType}</h4>
                          <Badge className={getStatusColor(complaint.status)} variant="outline">
                            {complaint.status}
                          </Badge>
                          <Badge className={getPriorityColor(complaint.priority)} variant="outline">
                            {complaint.priority.toUpperCase()}
                          </Badge>
                        </div>
                        
                        <p className="text-gray-600 text-sm mb-2 line-clamp-1">
                          {complaint.description}
                        </p>
                        
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <div className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {new Date(complaint.createdAt).toLocaleDateString()}
                          </div>
                          <div className="flex items-center">
                            <span>{complaint.userEmail}</span>
                          </div>
                          {complaint.location && (
                            <div className="flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              Location
                            </div>
                          )}
                          {complaint.image && (
                            <div className="flex items-center text-green-600">
                              <Camera className="w-3 h-3 mr-1" />
                              Image
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <Link href="/admin/complaints">
                        <Button variant="outline" size="sm" className="ml-4">
                          <Eye className="w-3 h-3 mr-1" />
                          View
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>No complaints found</p>
                  <p className="text-sm">
                    {priorityFilter === 'all' 
                      ? 'No complaints have been submitted yet.' 
                      : `No ${priorityFilter} priority complaints found.`
                    }
                  </p>
                </div>
              )}
              
              {filteredComplaints.length > 5 && (
                <div className="pt-4 border-t">
                  <Link href="/admin/complaints">
                    <Button variant="outline" className="w-full">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      View All {filteredComplaints.length} Complaints
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

export default function AdminPage() {
  return (
    <AdminAuthProvider>
      <AdminDashboard />
    </AdminAuthProvider>
  )
}