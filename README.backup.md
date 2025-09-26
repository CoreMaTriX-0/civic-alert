# Civic Alert - Civic Complaint Management System# Civic Alert - Civic Complaint Management System



A comprehensive civic complaint management system built with Next.js and Supabase, featuring dual storage system (localStorage + Supabase), admin dashboard, and complete user management.A comprehensive civic complaint management system built with Next.js and Supabase, featuring dual storage system (localStorage + Supabase), admin dashboard, and complete user management.



## Features## Features



### 🏛️ **Civic Complaint Management**### 🏛️ **Civic Complaint Management**

- **File Complaints** - Submit civic issues with details, location, and images- **File Complaints** - Submit civic issues with details, location, and images

- **Track Status** - Real-time complaint status tracking and updates- **Track Status** - Real-time complaint status tracking and updates

- **Dual Storage** - localStorage persistence + Supabase cloud storage- **Dual Storage** - localStorage persistence + Supabase cloud storage

- **Image Upload** - Attach photos to complaints for better documentation- **Image Upload** - Attach photos to complaints for better documentation



### 🔐 **Authentication & Authorization**### 🔐 **Authentication & Authorization**

- **Email/Password Authentication** - Traditional login and signup with validation- **Email/Password Authentication** - Traditional login and signup with validation

- **Role-Based Access** - Admin and user roles with different permissions- **Role-Based Access** - Admin and user roles with different permissions

- **Session Management** - Persistent authentication state- **Session Management** - Persistent authentication state

- **Protected Routes** - Secure access to admin and user areas- **Protected Routes** - Secure access to admin and user areas



### 👥 **Admin Dashboard**### 👥 **Admin Dashboard**

- **Complaint Management** - View, update, and manage all complaints- **Complaint Management** - View, update, and manage all complaints

- **User Management** - View registered users and manage accounts- **User Management** - View registered users and manage accounts

- **Status Updates** - Update complaint status and add admin notes- **Status Updates** - Update complaint status and add admin notes

- **Analytics** - Dashboard with complaint statistics and recent activity- **Analytics** - Dashboard with complaint statistics and recent activity



### 🎨 **Modern UI/UX**### 🎨 **Modern UI/UX**

- **Custom Theme** - #659BB9 (blue) primary color with #FAFAFA off-white accents- **Custom Theme** - #659BB9 (blue) primary color with #FAFAFA off-white accents

- **Brand Logo** - Consistent Civic Alert branding across all pages- **Brand Logo** - Consistent Civic Alert branding across all pages

- **Responsive Design** - Mobile-first design that works on all devices- **Responsive Design** - Mobile-first design that works on all devices

- **Accessible** - Built with accessibility best practices- **Accessible** - Built with accessibility best practices



### 📱 **User Experience**### � **User Experience**

- **Status Tracker** - Dedicated page for users to track their complaints- **Status Tracker** - Dedicated page for users to track their complaints

- **Feedback System** - Users can provide feedback on the system- **Feedback System** - Users can provide feedback on the system

- **Real-time Updates** - Live status updates and notifications- **Real-time Updates** - Live status updates and notifications



## Tech Stack## Tech Stack



- **Frontend**: Next.js 14, React 18, TypeScript- **Frontend**: Next.js 14, React 18, TypeScript

- **UI Framework**: Tailwind CSS, Radix UI, Lucide Icons- **UI**: Tailwind CSS, Radix UI, Lucide Icons

- **Authentication**: Supabase Auth with role-based access- **Authentication**: Supabase Auth

- **Database**: Supabase (PostgreSQL)- **Database**: Supabase (PostgreSQL)

- **Storage**: Dual system - localStorage + Supabase- **Styling**: Tailwind CSS with CSS variables

- **Styling**: Custom theme with CSS variables

## Quick Setup

## Quick Setup

### 1. Install Dependencies

### 1. Install Dependencies

\`\`\`bash

```bashnpm install

npm install\`\`\`

```

### 2. Supabase Setup

### 2. Environment Configuration

You'll need to provide your Supabase configuration. Please provide:

Create a `.env.local` file in the root directory:

1. **Supabase Project URL** - Your project URL from the Supabase dashboard

```env2. **Supabase Anon Key** - Your anonymous/public key from the Supabase dashboard

NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here

NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_hereUpdate the \`.env.local\` file with your credentials:

```

\`\`\`env

### 3. Supabase SetupNEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here

NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

You'll need to configure your Supabase project:\`\`\`



1. Create a new Supabase project### 3. Supabase OAuth Setup

2. Get your project URL and anon key from the dashboard

3. Update the `.env.local` file with your credentialsFor OAuth providers (GitHub & Google), you need to configure them in your Supabase dashboard:



### 4. Run the Development Server#### GitHub OAuth Setup:

1. Go to your Supabase project dashboard

```bash2. Navigate to Authentication > Settings > Auth Providers

npm run dev3. Enable GitHub provider

```4. Add your GitHub OAuth app credentials

5. Set the redirect URL to: \`https://your-project.supabase.co/auth/v1/callback\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

#### Google OAuth Setup:

## Project Structure1. Go to your Supabase project dashboard

2. Navigate to Authentication > Settings > Auth Providers

```3. Enable Google provider

├── src/4. Add your Google OAuth app credentials

│   ├── app/                    # Next.js App Router5. Set the redirect URL to: \`https://your-project.supabase.co/auth/v1/callback\`

│   │   ├── admin/             # Admin Dashboard

│   │   │   ├── complaints/    # Admin complaint management### 4. Database Schema

│   │   │   ├── users/         # Admin user management

│   │   │   └── login/         # Admin loginThe project works with Supabase's built-in auth schema. No additional tables are required for basic authentication.

│   │   ├── auth/              # User authentication

│   │   │   ├── login/         # User login### 5. Run the Development Server

│   │   │   ├── signup/        # User signup

│   │   │   └── callback/      # OAuth callback\`\`\`bash

│   │   ├── complaints/        # File new complaintsnpm run dev

│   │   ├── status-tracker/    # Track complaint status\`\`\`

│   │   ├── feedback/          # User feedback

│   │   ├── globals.css        # Global styles with custom themeOpen [http://localhost:3000](http://localhost:3000) in your browser.

│   │   ├── layout.tsx         # Root layout with branding

│   │   └── page.tsx           # Main dashboard## Project Structure

│   ├── components/

│   │   ├── auth/              # Authentication components\`\`\`

│   │   │   ├── auth-provider.tsxsrc/

│   │   │   ├── admin-auth-provider.tsx├── app/                    # Next.js App Router

│   │   │   └── oauth-button.tsx│   ├── auth/              # Authentication pages

│   │   └── ui/                # Reusable UI components│   │   ├── login/         # Login page

│   │       ├── button.tsx     # Custom themed buttons│   │   ├── signup/        # Signup page

│   │       ├── card.tsx│   │   └── callback/      # OAuth callback handler

│   │       ├── input.tsx│   ├── globals.css        # Global styles

│   │       └── ...│   ├── layout.tsx         # Root layout

│   └── lib/                   # Utility libraries│   └── page.tsx           # Home/Dashboard page

│       ├── supabase/          # Supabase configuration├── components/

│       │   ├── client.ts│   ├── auth/              # Authentication components

│       │   └── server.ts│   │   ├── auth-provider.tsx  # Auth context provider

│       ├── activity-storage.ts # Admin activity tracking│   │   └── oauth-button.tsx   # OAuth button component

│       ├── complaints-storage.ts # Complaint management│   └── ui/                # UI components

│       ├── user-storage.ts    # User data management│       ├── button.tsx

│       └── utils.ts│       ├── card.tsx

├── public/│       └── input.tsx

│   └── civic-alert-logo.png   # Brand logo└── lib/

├── docs/                      # Project documentation    ├── supabase/          # Supabase configuration

└── ...config files    │   ├── client.ts      # Client-side Supabase client

```    │   └── server.ts      # Server-side Supabase client

    └── utils.ts           # Utility functions

## Usage\`\`\`



### User Workflow## Usage



1. **Register/Login** - Create account or sign in### Authentication Flow

2. **File Complaint** - Submit new civic issues with details

3. **Track Status** - Monitor complaint progress in real-time1. **Sign Up**: Users can create accounts with email/password or OAuth

4. **Provide Feedback** - Share feedback about the system2. **Email Verification**: Users receive an email to verify their account

3. **Sign In**: Users can sign in with email/password or OAuth

### Admin Workflow4. **Dashboard**: Authenticated users see their dashboard with user info

5. **Sign Out**: Users can securely sign out

1. **Admin Login** - Access admin dashboard with special credentials

2. **Manage Complaints** - View, update status, and add notes### OAuth Integration

3. **Manage Users** - View registered users and manage accounts

4. **Monitor Activity** - Track system usage and recent activitiesThe OAuth buttons automatically handle:

- Provider authentication

### Key Pages- User creation/linking

- Session management

- **Main Dashboard** (`/`) - User home with quick actions- Error handling

- **File Complaint** (`/complaints`) - Submit new complaints- Redirect management

- **Status Tracker** (`/status-tracker`) - Track complaint status

- **Admin Dashboard** (`/admin`) - Admin control panel### Protected Routes

- **User Management** (`/admin/users`) - Manage registered users

- **Complaint Management** (`/admin/complaints`) - Manage all complaintsThe main dashboard automatically redirects unauthenticated users to the login page.



## Features in Detail## ✅ **Authentication Status: READY!**



### Dual Storage SystemYour Supabase authentication is now fully configured and working! 

- **localStorage** - Instant persistence, offline capability

- **Supabase** - Cloud backup, cross-device sync### **What's Working:**

- **Auto-sync** - Seamless data synchronization- ✅ Email/Password authentication  

- ✅ User registration with email verification

### Custom Theming- ✅ Password reset functionality  

- **Primary Color**: #659BB9 (Professional blue)- ✅ Session management

- **Background**: #FAFAFA (Soft off-white)- ✅ Protected dashboard

- **Consistent Branding** - Logo and colors across all pages- ⚠️ OAuth setup (optional - see AUTHENTICATION_READY.md)

- **Responsive Design** - Mobile-first approach

### **Current Configuration:**

### Admin Features- **Supabase URL**: `https://oiwxcztjbrnejpicsxbl.supabase.co` ✅

- **Real-time Dashboard** - Live complaint statistics- **API Key**: Configured ✅  

- **Status Management** - Update complaint progress- **GitHub OAuth**: Not configured (optional)

- **User Administration** - Manage user accounts- **Google OAuth**: Not configured (optional)

- **Activity Logging** - Track admin actions

### **Next Steps:**

## Environment Variables1. **Test the app**: Visit `http://localhost:3000`

2. **Create an account**: Try the signup flow

| Variable | Description | Required |3. **Setup OAuth**: Follow `AUTHENTICATION_READY.md` for GitHub/Google login (optional)

|----------|-------------|----------|

| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |## Deployment

| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Yes |

1. Update the OAuth redirect URLs in your Supabase dashboard to match your production domain

## Scripts2. Update environment variables in your deployment platform

3. Deploy using your preferred platform (Vercel, Netlify, etc.)

| Command | Description |

|---------|-------------|## Support

| `npm run dev` | Start development server on port 3000 |

| `npm run build` | Build the application for production |If you need help with Supabase setup or have questions about the authentication flow, please let me know!
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint for code quality |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on every push

### Other Platforms

1. Build the project: `npm run build`
2. Upload the `out` directory to your hosting platform
3. Configure environment variables

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- Create an issue in the GitHub repository
- Check the `docs/` folder for detailed documentation
- Review troubleshooting guides in the documentation

---

**Civic Alert** - Making civic engagement easier and more transparent.