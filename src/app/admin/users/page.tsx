'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { userStorage, type UserProfile } from '@/lib/user-storage'
import { 
  Users, 
  Search, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  ArrowLeft,
  Download,
  UserCheck,
  Trash2,
  ExternalLink,
  Shield,
  AlertTriangle,
  RefreshCw
} from 'lucide-react'
import Link from 'next/link'
import AdminAuthProvider from '@/components/auth/admin-auth-provider'

function UsersManagement() {
  const [users, setUsers] = useState<UserProfile[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredUsers, setFilteredUsers] = useState<UserProfile[]>([])
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set())
  const [deletingUsers, setDeletingUsers] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(false)
  const [stats, setStats] = useState({
    total: 0,
    newThisWeek: 0,
    newThisMonth: 0
  })

  useEffect(() => {
    loadUsers()
  }, [])

  useEffect(() => {
    if (searchQuery.trim()) {
      setFilteredUsers(userStorage.searchUsers(searchQuery))
    } else {
      setFilteredUsers(users)
    }
  }, [searchQuery, users])

  const loadUsers = () => {
    setLoading(true)
    const allUsers = userStorage.getAllUserProfiles()
    const userStats = userStorage.getUserStats()
    
    setUsers(allUsers)
    setFilteredUsers(allUsers)
    setStats(userStats)
    setLoading(false)
  }

  const handleDeleteUser = async (userId: string, userEmail: string) => {
    if (!confirm(`⚠️ DELETE USER: ${userEmail}\n\nThis will:\n✅ Remove from localStorage (admin display)\n⚠️ Still allow login until Supabase deletion\n\nContinue?`)) {
      return
    }

    setDeletingUsers(prev => new Set(prev).add(userId))
    
    try {
      const result = await userStorage.deleteUserCompletely(userId, userEmail)
      
      if (result.success) {
        loadUsers()
        setSelectedUsers(prev => {
          const newSet = new Set(prev)
          newSet.delete(userId)
          return newSet
        })
        
        alert(`✅ User "${userEmail}" deleted from localStorage.\n\n🔥 NEXT STEP: Delete from Supabase to prevent login:\n\n1. Click "Open Supabase Dashboard" button\n2. Find user: ${userEmail}\n3. Click user → Delete user → Type "DELETE"`)
      } else {
        alert(`❌ Failed to delete user: ${result.error || 'Unknown error'}`)
      }
    } catch (error: any) {
      console.error('Error deleting user:', error)
      alert(`❌ Error occurred: ${error.message}`)
    } finally {
      setDeletingUsers(prev => {
        const newSet = new Set(prev)
        newSet.delete(userId)
        return newSet
      })
    }
  }

  const handleBulkDelete = async () => {
    if (selectedUsers.size === 0) {
      alert('Please select users to delete.')
      return
    }

    const userEmails = Array.from(selectedUsers).map(id => {
      const user = users.find(u => u.id === id)
      return user ? user.email : 'Unknown'
    }).join(', ')

    if (!confirm(`⚠️ BULK DELETE ${selectedUsers.size} USERS\n\nUsers: ${userEmails}\n\nThis will:\n✅ Remove from localStorage (admin display)\n⚠️ Still allow login until Supabase deletion\n\nContinue?`)) {
      return
    }

    const userIds = Array.from(selectedUsers)
    setDeletingUsers(new Set(userIds))
    
    try {
      let successCount = 0
      const results = []
      
      for (const userId of userIds) {
        const user = users.find(u => u.id === userId)
        if (user) {
          const result = await userStorage.deleteUserCompletely(userId, user.email)
          if (result.success) successCount++
          results.push({ user: user.email, success: result.success })
        }
      }
      
      loadUsers()
      setSelectedUsers(new Set())
      
      const successEmails = results.filter(r => r.success).map(r => r.user).join('\n• ')
      const failedEmails = results.filter(r => !r.success).map(r => r.user).join('\n• ')
      
      let message = `✅ Successfully deleted ${successCount} user(s) from localStorage:\n• ${successEmails}`
      
      if (failedEmails) {
        message += `\n\n❌ Failed to delete:\n• ${failedEmails}`
      }
      
      message += `\n\n🔥 NEXT STEP: Delete from Supabase to prevent login:\n\n1. Click "Open Supabase Dashboard" button\n2. Delete each user manually`
      
      alert(message)
      
    } catch (error: any) {
      console.error('Error during bulk delete:', error)
      alert(`❌ Error during bulk deletion: ${error.message}`)
    } finally {
      setDeletingUsers(new Set())
    }
  }

  const handleSelectUser = (userId: string) => {
    const newSelected = new Set(selectedUsers)
    if (newSelected.has(userId)) {
      newSelected.delete(userId)
    } else {
      newSelected.add(userId)
    }
    setSelectedUsers(newSelected)
  }

  const handleSelectAll = () => {
    if (selectedUsers.size === filteredUsers.length && filteredUsers.length > 0) {
      setSelectedUsers(new Set())
    } else {
      setSelectedUsers(new Set(filteredUsers.map(u => u.id)))
    }
  }

  const openSupabaseDashboard = () => {
    window.open('https://supabase.com/dashboard/project/oiwxcztjbrnejpicsxbl/auth/users', '_blank')
  }

  const handleSyncUsers = async () => {
    setLoading(true)
    try {
      const result = await userStorage.syncWithSupabase()
      
      if (result.success) {
        loadUsers() // Refresh the user list
        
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
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getRelativeTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMs = now.getTime() - date.getTime()
    const diffInHours = diffInMs / (1000 * 60 * 60)
    const diffInDays = diffInMs / (1000 * 60 * 60 * 24)

    if (diffInHours < 1) {
      const minutes = Math.floor(diffInMs / (1000 * 60))
      return `${minutes}m ago`
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`
    } else if (diffInDays < 7) {
      return `${Math.floor(diffInDays)}d ago`
    } else {
      return formatDate(dateString)
    }
  }

  const exportUserData = () => {
    const csvContent = [
      'Full Name,Email,Contact Number,Address,Registration Date',
      ...filteredUsers.map(user => 
        `"${user.full_name}","${user.email}","${user.contact_number}","${user.address}","${formatDate(user.created_at)}"`
      )
    ].join('\\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `users_export_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/10 to-background">
      <div className="container max-w-7xl mx-auto p-4 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div className="flex items-center gap-4">
            <Link href="/admin">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <Image 
                src="/civic-alert-logo.png"
                alt="Civic Alert Logo"
                width={32}
                height={32}
              />
              <div>
                <h1 className="text-2xl font-bold text-foreground">Civic Alert - Users Management</h1>
                <p className="text-muted-foreground">Manage registered users and delete accounts</p>
              </div>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" onClick={loadUsers} size="sm" disabled={loading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button variant="outline" onClick={exportUserData} size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            <Button variant="outline" onClick={handleSyncUsers} disabled={loading} size="sm">
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Sync Users
            </Button>
            <Button variant="outline" onClick={openSupabaseDashboard} size="sm">
              <ExternalLink className="w-4 h-4 mr-2" />
              Supabase Dashboard
            </Button>
            {selectedUsers.size > 0 && (
              <Button 
                variant="destructive" 
                onClick={handleBulkDelete}
                disabled={deletingUsers.size > 0}
                size="sm"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Selected ({selectedUsers.size})
              </Button>
            )}
          </div>
        </div>

        {/* Important Notice */}
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-4">
            <div className="flex items-start">
              <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="text-sm font-medium text-orange-900 mb-2">Complete User Deletion Process</h3>
                <div className="text-sm text-orange-800 space-y-1">
                  <p><strong>Step 1:</strong> Delete from localStorage (this page) - removes from admin display</p>
                  <p><strong>Step 2:</strong> Delete from Supabase Dashboard - prevents login authentication</p>
                  <p><strong>Important:</strong> Users can still login until both steps are completed!</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <Users className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Search Results</p>
                  <p className="text-2xl font-bold">{filteredUsers.length}</p>
                </div>
                <Search className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Selected</p>
                  <p className="text-2xl font-bold">{selectedUsers.size}</p>
                </div>
                <UserCheck className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Deleting</p>
                  <p className="text-2xl font-bold text-red-600">{deletingUsers.size}</p>
                </div>
                <Trash2 className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="p-4">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search users by name, email, phone, or address..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              {filteredUsers.length > 0 && (
                <Button
                  variant="outline"
                  onClick={handleSelectAll}
                  size="sm"
                >
                  {selectedUsers.size === filteredUsers.length && filteredUsers.length > 0 ? 'Deselect All' : 'Select All'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Users List */}
        <Card>
          <CardHeader>
            <CardTitle>
              Registered Users ({filteredUsers.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {filteredUsers.length > 0 ? (
              <div className="space-y-4">
                {filteredUsers.map((user) => (
                  <div 
                    key={user.id} 
                    className={`border rounded-lg p-4 transition-colors ${
                      selectedUsers.has(user.id) ? 'bg-blue-50 border-blue-200' : 'hover:bg-muted/50'
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      {/* Checkbox and User Info */}
                      <div className="flex items-start gap-4 flex-1">
                        <input
                          type="checkbox"
                          checked={selectedUsers.has(user.id)}
                          onChange={() => handleSelectUser(user.id)}
                          disabled={deletingUsers.has(user.id)}
                          className="mt-1 rounded"
                        />
                        
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-lg">{user.full_name}</h3>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Calendar className="w-4 h-4" />
                                Registered {getRelativeTime(user.created_at)}
                              </div>
                            </div>
                            <Badge variant="secondary">
                              User
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                            <div className="flex items-center gap-2">
                              <Mail className="w-4 h-4 text-muted-foreground" />
                              <span>{user.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-muted-foreground" />
                              <span>{user.contact_number}</span>
                            </div>
                            <div className="flex items-start gap-2 md:col-span-2">
                              <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                              <span className="break-words">{user.address}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteUser(user.id, user.email)}
                          disabled={deletingUsers.has(user.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                        >
                          {deletingUsers.has(user.id) ? (
                            <div className="w-4 h-4 border-2 border-red-300 border-t-red-600 rounded-full animate-spin mr-2" />
                          ) : (
                            <Trash2 className="w-4 h-4 mr-2" />
                          )}
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-12">
                <Users className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
                <h3 className="text-lg font-medium mb-2">
                  {searchQuery ? 'No users found' : 'No users registered yet'}
                </h3>
                <p className="text-sm mb-4">
                  {searchQuery 
                    ? 'Try adjusting your search terms' 
                    : 'Users will appear here when they register for accounts'
                  }
                </p>
                {!searchQuery && (
                  <Button variant="outline" onClick={openSupabaseDashboard}>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Check Supabase Users
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Bottom Actions */}
        {filteredUsers.length > 0 && (
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Showing {filteredUsers.length} of {stats.total} users
                  {selectedUsers.size > 0 && ` • ${selectedUsers.size} selected`}
                  {deletingUsers.size > 0 && ` • ${deletingUsers.size} deleting`}
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" onClick={exportUserData} size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export All Data
                  </Button>
                  
                  <Button variant="outline" onClick={openSupabaseDashboard} size="sm">
                    <Shield className="w-4 h-4 mr-2" />
                    Manage Authentication
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default function UsersPage() {
  return (
    <AdminAuthProvider>
      <UsersManagement />
    </AdminAuthProvider>
  )
}