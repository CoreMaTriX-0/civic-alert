# 🚀 Supabase Setup Guide

Your Civic Alert application is ready! Follow these steps to configure Supabase authentication:

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or sign in to your account
3. Click "New Project"
4. Choose your organization
5. Fill in your project details:
   - **Name**: SIC-V3-Auth (or any name you prefer)
   - **Database Password**: Create a strong password
   - **Region**: Choose the closest region to your users
6. Click "Create new project"

## Step 2: Get Your Project Credentials

Once your project is created:

1. Go to your project dashboard
2. Click on "Settings" in the left sidebar
3. Click on "API" in the settings menu
4. Copy these two values:
   - **Project URL** (something like `https://abcdefgh.supabase.co`)
   - **anon public key** (a long JWT token starting with `eyJ...`)

## Step 3: Update Your Environment File

1. Open the `.env.local` file in your project root
2. Replace the placeholder values:

```env
# Replace these with your actual Supabase values
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Step 4: Configure OAuth Providers (Optional)

### For GitHub OAuth:
1. In your Supabase dashboard, go to **Authentication > Settings > Auth Providers**
2. Find **GitHub** and toggle it on
3. You'll need to create a GitHub OAuth App:
   - Go to GitHub Settings > Developer settings > OAuth Apps
   - Click "New OAuth App"
   - **Authorization callback URL**: `https://your-project-ref.supabase.co/auth/v1/callback`
4. Copy your GitHub Client ID and Client Secret to Supabase

### For Google OAuth:
1. In your Supabase dashboard, go to **Authentication > Settings > Auth Providers**
2. Find **Google** and toggle it on
3. You'll need to create a Google OAuth App:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - **Authorized redirect URI**: `https://your-project-ref.supabase.co/auth/v1/callback`
4. Copy your Google Client ID and Client Secret to Supabase

## Step 5: Configure Site URL

1. In Supabase dashboard, go to **Authentication > Settings > General**
2. Set your **Site URL** to:
   - Development: `http://localhost:3003`
   - Production: Your actual domain

## Step 6: Test Your Setup

1. Save your `.env.local` file
2. Restart your development server
3. Visit `http://localhost:3003`
4. You should see a green "✅ Supabase is configured and ready!" message
5. Try signing up with email or OAuth

## Troubleshooting

- **Still seeing warnings?** Make sure you've saved the `.env.local` file and restarted the server
- **OAuth not working?** Double-check your callback URLs in both Supabase and your OAuth provider
- **Email signup not working?** Check your email confirmation settings in Supabase Authentication settings

## Security Notes

- Never commit your `.env.local` file to version control
- Use different Supabase projects for development and production
- Enable RLS (Row Level Security) policies if you plan to store user data

---

**Need help?** The application will show configuration status and helpful warnings to guide you through the setup process!