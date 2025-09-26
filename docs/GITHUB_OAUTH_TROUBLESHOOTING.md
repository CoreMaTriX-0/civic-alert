# 🚨 **GitHub OAuth Error Troubleshooting Guide**

## Error: `"Unsupported provider: provider is not enabled"`

This error indicates that GitHub OAuth is not properly configured in Supabase. Here are the step-by-step solutions:

---

## 🔧 **Solution 1: Double-Check Supabase Dashboard Configuration**

### Step 1: Verify Provider is Actually Enabled
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project: `oiwxcztjbrnejpicsxbl.supabase.co`
3. Navigate: **Authentication** → **Settings** → **Auth Providers**
4. Find **GitHub** provider
5. **IMPORTANT**: Make sure the toggle is **GREEN/ON** (not just clicked once)
6. Verify credentials are entered:
   - **Client ID**: `Ov23lick1tAwFVksnf4d`
   - **Client Secret**: `61e86e2dc32d1634f44072f06903a7b8d2782d79`
7. Click **"Save"** button
8. Wait 30-60 seconds for changes to propagate

### Step 2: Check Configuration Format
Make sure in Supabase Dashboard:
- **GitHub is enabled** (toggle ON)
- **Client ID** field contains: `Ov23lick1tAwFVksnf4d`
- **Client Secret** field contains: `61e86e2dc32d1634f44072f06903a7b8d2782d79`
- **No extra spaces** or characters in the fields
- **Redirect URL** is set correctly (see Step 3)

---

## 🌐 **Solution 2: Verify Redirect URLs**

### In Supabase Dashboard:
1. Go to **Authentication** → **Settings** → **General**
2. Set **Site URL** to: `http://localhost:3000`
3. In **Additional Redirect URLs**, add:
   - `http://localhost:3000/auth/callback`
   - `http://localhost:3000`

### In GitHub OAuth App:
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **OAuth Apps** → Your App
3. Verify **Authorization callback URL** is:
   ```
   https://oiwxcztjbrnejpicsxbl.supabase.co/auth/v1/callback
   ```
4. **Homepage URL** should be: `http://localhost:3000`

---

## 🔄 **Solution 3: Clear Cache and Restart**

### Method 1: Hard Browser Refresh
1. Open your app: `http://localhost:3000`
2. Press `Ctrl + Shift + R` (hard refresh)
3. Or press `F12`, right-click refresh button → **Empty Cache and Hard Reload**

### Method 2: Restart Development Server
```bash
# Stop the server (Ctrl+C)
# Clear Next.js cache
npx next clean
# Restart
npm run dev
```

### Method 3: Clear Browser Data
1. Press `F12` → **Application** tab
2. Clear **Local Storage** and **Session Storage**
3. Refresh the page

---

## 🐛 **Solution 4: Test with Debug Component**

I've added a debug component to your homepage. Use it to:

1. Visit `http://localhost:3000`
2. Click **"Test GitHub OAuth"** button
3. Check the detailed error message
4. Click **"Test Supabase Connection"** button
5. Verify environment variables are loaded

---

## 🔍 **Solution 5: Manual Verification Steps**

### Check 1: Environment Variables
Open browser console (`F12`) and run:
```javascript
console.log('Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)
console.log('Has Supabase Key:', !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
```

### Check 2: Network Tab
1. Open `F12` → **Network** tab
2. Try GitHub OAuth
3. Look for failed requests to Supabase
4. Check response body for detailed error messages

### Check 3: Supabase Project Status
1. In Supabase Dashboard, check if project is **active**
2. Verify you're in the correct project
3. Check if there are any **billing issues** or **suspended services**

---

## 🚀 **Solution 6: Alternative Debugging Method**

Try this manual test:

1. Open browser console on your login page
2. Run this code:
```javascript
// Test Supabase client directly
const { createClient } = window.supabase || {};
if (createClient) {
  const supabase = createClient(
    'https://oiwxcztjbrnejpicsxbl.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9pd3hjenRqYnJuZWpwaWNzeGJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3MDMwNjYsImV4cCI6MjA3NDI3OTA2Nn0.KymTBhlkyEm2DZp-Zxki2A1nG72FFkmQPlGrFCYMRr0'
  );
  
  supabase.auth.signInWithOAuth({
    provider: 'github',
    options: { redirectTo: window.location.origin + '/auth/callback' }
  }).then(result => console.log('OAuth Result:', result));
}
```

---

## ⚠️ **Common Mistakes to Avoid**

1. **Not saving configuration** in Supabase Dashboard
2. **Wrong callback URL** in GitHub (must end with `/auth/v1/callback`)
3. **Mixed up Client ID and Secret** in Supabase
4. **Browser cache** showing old error
5. **Wrong project** selected in Supabase Dashboard
6. **Trailing spaces** in Client ID/Secret fields

---

## 📞 **If Nothing Works**

Try creating a **new GitHub OAuth App**:

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **"New OAuth App"**
3. Fill in:
   - **Application name**: `Civic Alert Test`
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `https://oiwxcztjbrnejpicsxbl.supabase.co/auth/v1/callback`
4. Create the app and get new credentials
5. Update Supabase with the new credentials

---

**🔧 Use the debug component on your homepage to get more specific error details!**