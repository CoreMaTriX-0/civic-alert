# 🛠️ **Supabase Project Issues - Complete Troubleshooting Guide**

## 🚨 **Common Supabase Project Issues**

### Issue 1: **Project Not Found / 404 Errors**
**Symptoms**: "Project not found", 404 responses, connection timeouts
**Causes**:
- Wrong project URL in environment variables
- Project suspended or deleted
- Billing issues causing project pause

**Solutions**:
1. **Verify Project URL**:
   ```bash
   # Check your .env.local file
   NEXT_PUBLIC_SUPABASE_URL=https://oiwxcztjbrnejpicsxbl.supabase.co
   ```
2. **Check Project Status in Dashboard**:
   - Go to [Supabase Dashboard](https://supabase.com/dashboard)
   - Look for any warnings or suspension notices
   - Check if project shows as "Active"

3. **Verify Project Access**:
   - Make sure you're logged into the correct Supabase account
   - Check if you have access permissions to the project

---

### Issue 2: **Authentication Errors (401/403)**
**Symptoms**: "Invalid API key", "Unauthorized", authentication failures
**Causes**:
- Wrong or expired API key
- RLS (Row Level Security) blocking requests
- API key permissions insufficient

**Solutions**:
1. **Regenerate API Keys**:
   - Go to Supabase Dashboard → Settings → API
   - Copy the **anon/public** key (not service_role)
   - Update your `.env.local`:
   ```bash
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_new_anon_key_here
   ```

2. **Check API Key Format**:
   - Should start with `eyJ` (JWT format)
   - Should be very long (200+ characters)
   - No spaces or line breaks

3. **Verify RLS Settings**:
   - Dashboard → Authentication → Settings → Security
   - Check if RLS is causing issues with auth tables

---

### Issue 3: **OAuth Provider Issues**
**Symptoms**: "provider is not enabled", OAuth redirect failures
**Causes**:
- OAuth providers not enabled in Supabase
- Wrong callback URLs
- Provider credentials incorrect

**Solutions**:
1. **Enable OAuth Providers**:
   - Dashboard → Authentication → Settings → Auth Providers
   - Toggle GitHub **ON** (must be green)
   - Enter credentials:
     - Client ID: `Ov23lick1tAwFVksnf4d`
     - Client Secret: `61e86e2dc32d1634f44072f06903a7b8d2782d79`

2. **Verify Callback URLs**:
   - In GitHub OAuth App: `https://oiwxcztjbrnejpicsxbl.supabase.co/auth/v1/callback`
   - In Supabase Site URL: `http://localhost:3000`

---

### Issue 4: **Project Billing/Suspension**
**Symptoms**: Project suddenly stops working, billing warnings
**Causes**:
- Free tier limits exceeded
- Payment method issues
- Project auto-paused

**Solutions**:
1. **Check Billing Status**:
   - Dashboard → Settings → Billing
   - Look for any overdue payments or limits exceeded

2. **Review Usage**:
   - Dashboard → Settings → Usage
   - Check database, auth, and storage usage
   - See if you've hit free tier limits

3. **Upgrade if Needed**:
   - Consider upgrading to Pro plan if consistently hitting limits

---

### Issue 5: **Database Connection Issues**
**Symptoms**: "database connection failed", timeout errors
**Causes**:
- Database overloaded
- Connection pool exhausted
- Database maintenance

**Solutions**:
1. **Check Database Health**:
   - Dashboard → Database → Health
   - Look for performance issues or high CPU usage

2. **Optimize Queries**:
   - Review slow queries in Dashboard → Database → Query Performance
   - Add indexes if needed

3. **Check Connection Limits**:
   - Free tier: 60 connections
   - Pro tier: 200 connections

---

## 🔧 **Step-by-Step Diagnostic Process**

### Step 1: Use the Diagnostic Tool
I've added a comprehensive diagnostic tool to your homepage. Run it to identify specific issues:

1. Go to `http://localhost:3000`
2. Click **"Run Full Diagnostic"**
3. Review each test result
4. Follow the specific solutions provided

### Step 2: Manual Verification
```bash
# Test 1: Check if Supabase URL is reachable
curl -I https://oiwxcztjbrnejpicsxbl.supabase.co

# Test 2: Test API key
curl -H "apikey: YOUR_ANON_KEY" https://oiwxcztjbrnejpicsxbl.supabase.co/rest/v1/

# Test 3: Check auth endpoint
curl https://oiwxcztjbrnejpicsxbl.supabase.co/auth/v1/settings
```

### Step 3: Environment Validation
Create a test file to verify environment variables:

```javascript
// test-env.js
console.log('Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)
console.log('Supabase Key Length:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length)
console.log('Key Format Valid:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.startsWith('eyJ'))
```

---

## 🚀 **Quick Fixes for Common Issues**

### Fix 1: Complete Project Reset
```bash
# Stop development server
Ctrl+C

# Clear Next.js cache
npx next clean

# Clear node_modules (if needed)
rm -rf node_modules
rm package-lock.json
npm install

# Restart
npm run dev
```

### Fix 2: Environment Variable Refresh
1. Delete `.env.local`
2. Recreate with fresh values from Supabase Dashboard
3. Restart development server

### Fix 3: Browser Cache Clear
1. Open DevTools (F12)
2. Right-click refresh button → "Empty Cache and Hard Reload"
3. Or go to Application tab → Clear all storage

---

## 🆘 **Emergency Recovery Steps**

### If Project is Completely Broken:

1. **Create New Supabase Project**:
   - Go to [Supabase Dashboard](https://supabase.com/dashboard)
   - Click "New Project"
   - Use same database password if you want to keep data

2. **Update Environment Variables**:
   - Get new URL and API key
   - Update `.env.local`
   - Reconfigure OAuth providers

3. **Test with Minimal Setup**:
   - Start with just email/password auth
   - Add OAuth later once basic auth works

---

## 📊 **Monitoring Your Project Health**

### Regular Checks:
1. **Weekly**: Review Dashboard → Settings → Usage
2. **Monthly**: Check Dashboard → Settings → Billing
3. **When Issues Arise**: Use diagnostic tool immediately

### Warning Signs:
- ⚠️ Sudden increase in response times
- ⚠️ Authentication failures increasing
- ⚠️ Billing alerts or usage warnings
- ⚠️ 5xx errors in network requests

---

## 🎯 **Your Specific Project Info**

- **Project URL**: `https://oiwxcztjbrnejpicsxbl.supabase.co`
- **Region**: Auto-detected from URL
- **Plan**: Check in Dashboard → Settings → Billing
- **Created**: Check in Dashboard → Settings → General

---

**🔧 Run the diagnostic tool on your homepage for specific issue identification!**