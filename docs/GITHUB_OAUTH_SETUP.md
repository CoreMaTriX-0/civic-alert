# 🔧 **GitHub OAuth Configuration Guide**

You have the GitHub OAuth credentials ready! Now follow these steps to enable GitHub authentication:

## 📋 **Your GitHub OAuth Credentials:**
- **Client ID**: `Ov23lick1tAwFVksnf4d`
- **Client Secret**: `61e86e2dc32d1634f44072f06903a7b8d2782d79`

## 🏗️ **Step 1: Configure in Supabase Dashboard**

1. **Open your Supabase Dashboard:**
   - Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
   - Select your project (the one with URL: `https://oiwxcztjbrnejpicsxbl.supabase.co`)

2. **Navigate to Auth Providers:**
   - Click on **"Authentication"** in the left sidebar
   - Click on **"Settings"** 
   - Click on **"Auth Providers"** tab

3. **Configure GitHub Provider:**
   - Find **"GitHub"** in the list of providers
   - Toggle the **GitHub provider** to **"ON"** (enabled)
   - Enter the following details:
     - **Client ID**: `Ov23lick1tAwFVksnf4d`
     - **Client Secret**: `61e86e2dc32d1634f44072f06903a7b8d2782d79`
   - Click **"Save"**

## 🌐 **Step 2: Verify GitHub OAuth App Settings**

Make sure your GitHub OAuth App is configured correctly:

1. **Go to GitHub:**
   - Visit [GitHub Developer Settings](https://github.com/settings/developers)
   - Click on **"OAuth Apps"**
   - Find your **"Civic Alert Auth"** app (or whatever you named it)

2. **Verify these settings:**
   - **Application name**: Civic Alert Auth (or your chosen name)
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `https://oiwxcztjbrnejpicsxbl.supabase.co/auth/v1/callback`

3. **If settings are incorrect:**
   - Click **"Update application"**
   - Make the necessary changes
   - Save the changes

## 🔧 **Step 3: Configure Site URL in Supabase**

1. **In your Supabase Dashboard:**
   - Go to **Authentication → Settings → General**
   - Set **Site URL** to: `http://localhost:3000`
   - Add this to **Additional Redirect URLs** if needed
   - Click **"Save"**

## 🧪 **Step 4: Test GitHub OAuth**

1. **Restart your development server** (if running):
   ```bash
   # Stop the server (Ctrl+C in terminal)
   # Then restart:
   npm run dev
   ```

2. **Test the GitHub OAuth:**
   - Visit `http://localhost:3000/auth/login`
   - Click **"Continue with GitHub"**
   - You should be redirected to GitHub for authentication
   - After authenticating, you'll be redirected back to your app
   - You should be logged in and see the dashboard

## ❗ **Troubleshooting**

### **If GitHub OAuth button doesn't work:**
- Check browser console for errors
- Verify Supabase configuration is saved
- Make sure GitHub OAuth app callback URL is correct

### **If you get redirect errors:**
- Double-check the callback URL in GitHub: `https://oiwxcztjbrnejpicsxbl.supabase.co/auth/v1/callback`
- Ensure Site URL in Supabase is set to: `http://localhost:3000`

### **If authentication fails:**
- Verify Client ID and Secret are entered correctly in Supabase
- Check that GitHub OAuth app is not suspended or restricted

## 🎉 **What Happens After Setup:**

Once configured, users will be able to:
- Click "Continue with GitHub" on login/signup pages
- Authenticate with their GitHub account
- Be automatically signed in to your app
- Access the dashboard without manual account creation

## 🔐 **Security Notes:**

- GitHub OAuth credentials are now stored in your `.env.local` (for reference)
- The actual OAuth flow is handled securely by Supabase
- Never commit your `.env.local` file to version control
- For production, update the callback URL to your production domain

---

**Once you've completed these steps, GitHub OAuth will be fully functional! 🚀**