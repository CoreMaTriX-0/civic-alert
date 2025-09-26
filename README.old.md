# Civic Alert - Civic Complaint Management System

A comprehensive civic complaint management system built with Next.js and Supabase, featuring dual storage system (localStorage + Supabase), admin dashboard, and complete user management.

## Features

### 🏛️ **Civic Complaint Management**
- **File Complaints** - Submit civic issues with details, location, and images
- **Track Status** - Real-time complaint status tracking and updates
- **Dual Storage** - localStorage persistence + Supabase cloud storage
- **Image Upload** - Attach photos to complaints for better documentation

### 🔐 **Authentication & Authorization**
- **Email/Password Authentication** - Traditional login and signup with validation
- **Role-Based Access** - Admin and user roles with different permissions
- **Session Management** - Persistent authentication state
- **Protected Routes** - Secure access to admin and user areas

### 👥 **Admin Dashboard**
- **Complaint Management** - View, update, and manage all complaints
- **User Management** - View registered users and manage accounts
- **Status Updates** - Update complaint status and add admin notes
- **Analytics** - Dashboard with complaint statistics and recent activity

### 🎨 **Modern UI/UX**
- **Custom Theme** - #659BB9 (blue) primary color with #FAFAFA off-white accents
- **Brand Logo** - Consistent Civic Alert branding across all pages
- **Responsive Design** - Mobile-first design that works on all devices
- **Accessible** - Built with accessibility best practices

### � **User Experience**
- **Status Tracker** - Dedicated page for users to track their complaints
- **Feedback System** - Users can provide feedback on the system
- **Real-time Updates** - Live status updates and notifications

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **UI**: Tailwind CSS, Radix UI, Lucide Icons
- **Authentication**: Supabase Auth
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS with CSS variables

## Quick Setup

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Supabase Setup

You'll need to provide your Supabase configuration. Please provide:

1. **Supabase Project URL** - Your project URL from the Supabase dashboard
2. **Supabase Anon Key** - Your anonymous/public key from the Supabase dashboard

Update the \`.env.local\` file with your credentials:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
\`\`\`

### 3. Supabase OAuth Setup

For OAuth providers (GitHub & Google), you need to configure them in your Supabase dashboard:

#### GitHub OAuth Setup:
1. Go to your Supabase project dashboard
2. Navigate to Authentication > Settings > Auth Providers
3. Enable GitHub provider
4. Add your GitHub OAuth app credentials
5. Set the redirect URL to: \`https://your-project.supabase.co/auth/v1/callback\`

#### Google OAuth Setup:
1. Go to your Supabase project dashboard
2. Navigate to Authentication > Settings > Auth Providers
3. Enable Google provider
4. Add your Google OAuth app credentials
5. Set the redirect URL to: \`https://your-project.supabase.co/auth/v1/callback\`

### 4. Database Schema

The project works with Supabase's built-in auth schema. No additional tables are required for basic authentication.

### 5. Run the Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

\`\`\`
src/
├── app/                    # Next.js App Router
│   ├── auth/              # Authentication pages
│   │   ├── login/         # Login page
│   │   ├── signup/        # Signup page
│   │   └── callback/      # OAuth callback handler
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home/Dashboard page
├── components/
│   ├── auth/              # Authentication components
│   │   ├── auth-provider.tsx  # Auth context provider
│   │   └── oauth-button.tsx   # OAuth button component
│   └── ui/                # UI components
│       ├── button.tsx
│       ├── card.tsx
│       └── input.tsx
└── lib/
    ├── supabase/          # Supabase configuration
    │   ├── client.ts      # Client-side Supabase client
    │   └── server.ts      # Server-side Supabase client
    └── utils.ts           # Utility functions
\`\`\`

## Usage

### Authentication Flow

1. **Sign Up**: Users can create accounts with email/password or OAuth
2. **Email Verification**: Users receive an email to verify their account
3. **Sign In**: Users can sign in with email/password or OAuth
4. **Dashboard**: Authenticated users see their dashboard with user info
5. **Sign Out**: Users can securely sign out

### OAuth Integration

The OAuth buttons automatically handle:
- Provider authentication
- User creation/linking
- Session management
- Error handling
- Redirect management

### Protected Routes

The main dashboard automatically redirects unauthenticated users to the login page.

## ✅ **Authentication Status: READY!**

Your Supabase authentication is now fully configured and working! 

### **What's Working:**
- ✅ Email/Password authentication  
- ✅ User registration with email verification
- ✅ Password reset functionality  
- ✅ Session management
- ✅ Protected dashboard
- ⚠️ OAuth setup (optional - see AUTHENTICATION_READY.md)

### **Current Configuration:**
- **Supabase URL**: `https://oiwxcztjbrnejpicsxbl.supabase.co` ✅
- **API Key**: Configured ✅  
- **GitHub OAuth**: Not configured (optional)
- **Google OAuth**: Not configured (optional)

### **Next Steps:**
1. **Test the app**: Visit `http://localhost:3000`
2. **Create an account**: Try the signup flow
3. **Setup OAuth**: Follow `AUTHENTICATION_READY.md` for GitHub/Google login (optional)

## Deployment

1. Update the OAuth redirect URLs in your Supabase dashboard to match your production domain
2. Update environment variables in your deployment platform
3. Deploy using your preferred platform (Vercel, Netlify, etc.)

## Support

If you need help with Supabase setup or have questions about the authentication flow, please let me know!