# Civic Alert - Civic Complaint Management System# Civic Alert - Civic Complaint Management System# Civic Alert - Civic Complaint Management System



A comprehensive civic complaint management system built with Next.js and Supabase, featuring dual storage system (localStorage + Supabase), admin dashboard, and complete user management.



## 🚀 FeaturesA comprehensive civic complaint management system built with Next.js and Supabase, featuring dual storage system (localStorage + Supabase), admin dashboard, and complete user management.A comprehensive civic complaint management system built with Next.js and Supabase, featuring dual storage system (localStorage + Supabase), admin dashboard, and complete user management.



### 🏛️ **Civic Complaint Management**

- **File Complaints** - Submit civic issues with details, location, and images

- **Track Status** - Real-time complaint status tracking and updates## Features## Features

- **Dual Storage** - localStorage persistence + Supabase cloud storage

- **Image Upload** - Attach photos to complaints for better documentation



### 🔐 **Authentication & Authorization**### 🏛️ **Civic Complaint Management**### 🏛️ **Civic Complaint Management**

- **Email/Password Authentication** - Traditional login and signup with validation

- **Role-Based Access** - Admin and user roles with different permissions- **File Complaints** - Submit civic issues with details, location, and images- **File Complaints** - Submit civic issues with details, location, and images

- **Session Management** - Persistent authentication state

- **Protected Routes** - Secure access to admin and user areas- **Track Status** - Real-time complaint status tracking and updates- **Track Status** - Real-time complaint status tracking and updates



### 👥 **Admin Dashboard**- **Dual Storage** - localStorage persistence + Supabase cloud storage- **Dual Storage** - localStorage persistence + Supabase cloud storage

- **Complaint Management** - View, update, and manage all complaints

- **User Management** - View registered users and manage accounts- **Image Upload** - Attach photos to complaints for better documentation- **Image Upload** - Attach photos to complaints for better documentation

- **Status Updates** - Update complaint status and add admin notes

- **Analytics** - Dashboard with complaint statistics and recent activity



### 🎨 **Modern UI/UX**### 🔐 **Authentication & Authorization**### 🔐 **Authentication & Authorization**

- **Custom Theme** - #659BB9 (blue) primary color with #FAFAFA off-white accents

- **Brand Logo** - Consistent Civic Alert branding across all pages- **Email/Password Authentication** - Traditional login and signup with validation- **Email/Password Authentication** - Traditional login and signup with validation

- **Responsive Design** - Mobile-first design that works on all devices

- **Accessible** - Built with accessibility best practices- **Role-Based Access** - Admin and user roles with different permissions- **Role-Based Access** - Admin and user roles with different permissions



## 💻 Tech Stack- **Session Management** - Persistent authentication state- **Session Management** - Persistent authentication state



- **Frontend**: Next.js 14, React 18, TypeScript- **Protected Routes** - Secure access to admin and user areas- **Protected Routes** - Secure access to admin and user areas

- **UI Framework**: Tailwind CSS, Radix UI, Lucide Icons

- **Authentication**: Supabase Auth with role-based access

- **Database**: Supabase (PostgreSQL)

- **Storage**: Dual system - localStorage + Supabase### 👥 **Admin Dashboard**### 👥 **Admin Dashboard**

- **Styling**: Custom theme with CSS variables

- **Complaint Management** - View, update, and manage all complaints- **Complaint Management** - View, update, and manage all complaints

## 🛠️ Quick Setup

- **User Management** - View registered users and manage accounts- **User Management** - View registered users and manage accounts

### 1. Clone the Repository

```bash- **Status Updates** - Update complaint status and add admin notes- **Status Updates** - Update complaint status and add admin notes

git clone https://github.com/yourusername/civic-alert.git

cd civic-alert- **Analytics** - Dashboard with complaint statistics and recent activity- **Analytics** - Dashboard with complaint statistics and recent activity

```



### 2. Install Dependencies

```bash### 🎨 **Modern UI/UX**### 🎨 **Modern UI/UX**

npm install

```- **Custom Theme** - #659BB9 (blue) primary color with #FAFAFA off-white accents- **Custom Theme** - #659BB9 (blue) primary color with #FAFAFA off-white accents



### 3. Environment Configuration- **Brand Logo** - Consistent Civic Alert branding across all pages- **Brand Logo** - Consistent Civic Alert branding across all pages

Create a `.env.local` file in the root directory:

```env- **Responsive Design** - Mobile-first design that works on all devices- **Responsive Design** - Mobile-first design that works on all devices

NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here

NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here- **Accessible** - Built with accessibility best practices- **Accessible** - Built with accessibility best practices

```



### 4. Run Development Server

```bash### 📱 **User Experience**### � **User Experience**

npm run dev

```- **Status Tracker** - Dedicated page for users to track their complaints- **Status Tracker** - Dedicated page for users to track their complaints

Open [http://localhost:3000](http://localhost:3000) in your browser.

- **Feedback System** - Users can provide feedback on the system- **Feedback System** - Users can provide feedback on the system

## 📁 Project Structure

- **Real-time Updates** - Live status updates and notifications- **Real-time Updates** - Live status updates and notifications

```

src/

├── app/                    # Next.js App Router

│   ├── auth/              # Authentication pages## Tech Stack## Tech Stack

│   │   ├── login/         # User login

│   │   ├── signup/        # User registration

│   │   └── callback/      # OAuth callback

│   ├── admin/             # Admin dashboard & management- **Frontend**: Next.js 14, React 18, TypeScript- **Frontend**: Next.js 14, React 18, TypeScript

│   │   ├── complaints/    # Admin complaint management

│   │   ├── users/         # Admin user management- **UI Framework**: Tailwind CSS, Radix UI, Lucide Icons- **UI**: Tailwind CSS, Radix UI, Lucide Icons

│   │   └── login/         # Admin authentication

│   ├── complaints/        # Submit new complaints- **Authentication**: Supabase Auth with role-based access- **Authentication**: Supabase Auth

│   ├── status-tracker/    # Track complaint status

│   ├── feedback/          # User feedback system- **Database**: Supabase (PostgreSQL)- **Database**: Supabase (PostgreSQL)

│   ├── globals.css        # Global styles with custom theme

│   ├── layout.tsx         # Root layout with branding- **Storage**: Dual system - localStorage + Supabase- **Styling**: Tailwind CSS with CSS variables

│   └── page.tsx           # Main dashboard

├── components/- **Styling**: Custom theme with CSS variables

│   ├── auth/              # Authentication components

│   │   ├── auth-provider.tsx## Quick Setup

│   │   ├── admin-auth-provider.tsx

│   │   └── oauth-button.tsx## Quick Setup

│   └── ui/                # Reusable UI components

│       ├── button.tsx     # Custom themed buttons### 1. Install Dependencies

│       ├── card.tsx

│       ├── input.tsx### 1. Install Dependencies

│       └── ...

└── lib/                   # Utility libraries\`\`\`bash

    ├── supabase/          # Supabase configuration

    │   ├── client.ts```bashnpm install

    │   └── server.ts

    ├── complaints-storage.ts # Complaint managementnpm install\`\`\`

    ├── user-storage.ts    # User data management

    ├── activity-storage.ts # Admin activity tracking```

    └── utils.ts           # Utility functions

```### 2. Supabase Setup



## 🎯 Usage### 2. Environment Configuration



### User WorkflowYou'll need to provide your Supabase configuration. Please provide:

1. **Register/Login** - Create account or sign in

2. **File Complaint** - Submit new civic issues with details and imagesCreate a `.env.local` file in the root directory:

3. **Track Status** - Monitor complaint progress in real-time

4. **Provide Feedback** - Share feedback about the system1. **Supabase Project URL** - Your project URL from the Supabase dashboard



### Admin Workflow```env2. **Supabase Anon Key** - Your anonymous/public key from the Supabase dashboard

1. **Admin Login** - Access admin dashboard with special credentials

2. **Manage Complaints** - View, update status, and add administrative notesNEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here

3. **Manage Users** - View registered users and manage accounts

4. **Monitor Activity** - Track system usage and recent activitiesNEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_hereUpdate the \`.env.local\` file with your credentials:



## 📱 Key Pages```



- **Main Dashboard** (`/`) - User home with quick actions and overview\`\`\`env

- **File Complaint** (`/complaints`) - Submit new civic complaints

- **Status Tracker** (`/status-tracker`) - Track complaint status and history### 3. Supabase SetupNEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here

- **Admin Dashboard** (`/admin`) - Administrative control panel

- **User Management** (`/admin/users`) - Manage registered usersNEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

- **Complaint Management** (`/admin/complaints`) - Manage all complaints

You'll need to configure your Supabase project:\`\`\`

## 🎨 Design Features



### Custom Theming

- **Primary Color**: #659BB9 (Professional blue)1. Create a new Supabase project### 3. Supabase OAuth Setup

- **Background**: #FAFAFA (Soft off-white)

- **Consistent Branding** - Logo and colors across all pages2. Get your project URL and anon key from the dashboard

- **Responsive Design** - Mobile-first approach

3. Update the `.env.local` file with your credentialsFor OAuth providers (GitHub & Google), you need to configure them in your Supabase dashboard:

### Innovation Highlights

- **Dual Storage System** - Combines localStorage and cloud storage for reliability

- **Real-time Updates** - Live status tracking and notifications

- **Role-based Access** - Separate interfaces for users and administrators### 4. Run the Development Server#### GitHub OAuth Setup:

- **Image Upload Support** - Visual documentation for complaints

- **Analytics Dashboard** - Comprehensive admin insights1. Go to your Supabase project dashboard



## 🚀 Deployment```bash2. Navigate to Authentication > Settings > Auth Providers



### Environment Variables Requirednpm run dev3. Enable GitHub provider

| Variable | Description | Required |

|----------|-------------|----------|```4. Add your GitHub OAuth app credentials

| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |

| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Yes |5. Set the redirect URL to: \`https://your-project.supabase.co/auth/v1/callback\`



### Build CommandsOpen [http://localhost:3000](http://localhost:3000) in your browser.

| Command | Description |

|---------|-------------|#### Google OAuth Setup:

| `npm run dev` | Start development server |

| `npm run build` | Build for production |## Project Structure1. Go to your Supabase project dashboard

| `npm run start` | Start production server |

| `npm run lint` | Run code linting |2. Navigate to Authentication > Settings > Auth Providers



### Deployment Platforms```3. Enable Google provider

- **Vercel** (Recommended for Next.js)

- **Netlify**├── src/4. Add your Google OAuth app credentials

- **Railway**

- **Render**│   ├── app/                    # Next.js App Router5. Set the redirect URL to: \`https://your-project.supabase.co/auth/v1/callback\`



## 📊 Screenshots│   │   ├── admin/             # Admin Dashboard



<!-- Add screenshots here when available -->│   │   │   ├── complaints/    # Admin complaint management### 4. Database Schema

*Screenshots coming soon - showing user dashboard, complaint submission, admin panel, and mobile views*

│   │   │   ├── users/         # Admin user management

## 🤝 Contributing

│   │   │   └── login/         # Admin loginThe project works with Supabase's built-in auth schema. No additional tables are required for basic authentication.

1. Fork the repository

2. Create a feature branch (`git checkout -b feature/amazing-feature`)│   │   ├── auth/              # User authentication

3. Commit your changes (`git commit -m 'Add some amazing feature'`)

4. Push to the branch (`git push origin feature/amazing-feature`)│   │   │   ├── login/         # User login### 5. Run the Development Server

5. Open a Pull Request

│   │   │   ├── signup/        # User signup

## 📝 License

│   │   │   └── callback/      # OAuth callback\`\`\`bash

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

│   │   ├── complaints/        # File new complaintsnpm run dev

## 🙏 Acknowledgments

│   │   ├── status-tracker/    # Track complaint status\`\`\`

- [Next.js](https://nextjs.org/) - The React framework for production

- [Supabase](https://supabase.com/) - Open source Firebase alternative│   │   ├── feedback/          # User feedback

- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework

- [Radix UI](https://www.radix-ui.com/) - Low-level UI primitives│   │   ├── globals.css        # Global styles with custom themeOpen [http://localhost:3000](http://localhost:3000) in your browser.

- [Lucide Icons](https://lucide.dev/) - Beautiful & consistent icons

│   │   ├── layout.tsx         # Root layout with branding

## 📞 Support

│   │   └── page.tsx           # Main dashboard## Project Structure

For support and questions:

- 📧 Create an issue in this repository│   ├── components/

- 📚 Check the project documentation

- 💬 Start a discussion in the Discussions tab│   │   ├── auth/              # Authentication components\`\`\`



---│   │   │   ├── auth-provider.tsxsrc/



**Civic Alert** - Making civic engagement easier and more transparent through technology.│   │   │   ├── admin-auth-provider.tsx├── app/                    # Next.js App Router



<div align="center">│   │   │   └── oauth-button.tsx│   ├── auth/              # Authentication pages

  <strong>Built with ❤️ for better civic participation</strong>

</div>│   │   └── ui/                # Reusable UI components│   │   ├── login/         # Login page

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