# Admin Portal

A standalone administrative dashboard for managing student advising, curriculum, and system administration.

## Overview

This is an independent portal for administrative users to:
- View and manage student advising forms and study plans
- Track student progress and clearance status
- Manage adviser workload and assignments
- Generate reports on advising metrics
- Manage users and system settings
- Process bulk operations and email campaigns

## Structure

```
admin-portal/
├── index.html                 # Login page
├── admin-dashboard.html       # Admin home page
├── admin-advising.html       # Advising form management
├── admin-bulk.html           # Bulk operations
├── admin-curriculum.html     # Course management
├── admin-users.html          # User management
├── admin-reports.html        # Report generation
├── admin-profile.html        # Admin profile settings
├── admin-settings.html       # System settings
├── js/
│   ├── auth.js              # Authentication (mock-based)
│   ├── mock-data.js         # All hardcoded sample data
│   ├── shared.js            # Shared utilities
│   ├── admin-*.js           # Feature-specific logic
│   └── notifications.js     # Notification handling
├── css/
│   ├── style.css            # Main stylesheet
│   ├── dashboard.css        # Dashboard styles
│   ├── shared.css           # Shared component styles
│   └── login.css            # Login page styles
└── components/
    ├── sidebar.html         # Navigation sidebar
    └── topbar.html          # Top navigation bar
```

## Demo Credentials

```
ID: A001
Password: dlsu0001
Role: Admin
```

## Features

- **Dashboard Analytics** - Overview of student statistics and adviser workload
- **Student Management** - View student profiles, academic records, and status
- **Advising Management** - Track and manage advising forms and assignments
- **User Administration** - Create, edit, and manage user accounts
- **Curriculum Management** - View and manage course offerings
- **Reports** - Generate advising and student progress reports
- **Bulk Operations** - Import students, manage clearances, send bulk emails
- **Notifications** - System alerts and reminders

## Data

All data is hardcoded in `js/mock-data.js` with realistic sample values:
- 8 sample students (2 programs, 4 year levels)
- 3 adviser profiles
- 10 course definitions
- 3 academic terms
- Sample advising forms and academic records
- Workload metrics and statistics

## No External Dependencies

This portal has **NO backend dependencies**:
- ❌ Supabase removed
- ❌ No API calls
- ❌ No database connections
- ✅ All data is hardcoded
- ✅ Self-contained and portable
- ✅ Works offline

## Setup & Running

1. Open `index.html` in a web browser
2. Login with demo credentials (ID: A001, Password: dlsu0001)
3. Browse the admin dashboard

## To Use Your Own Data

Edit `js/mock-data.js` and replace the hardcoded values with:
- Your actual student/professor profiles
- Your course catalog
- Your academic terms
- Your advising forms and records

## Technology Stack

- HTML5
- CSS3 (Bootstrap 5)
- Vanilla JavaScript (no frameworks)
- LocalStorage for session management

## Notes

- This is a standalone demo/prototype
- All authentication is session-based (localStorage)
- To implement real backend, replace the mock auth in `js/auth.js` with your API
- To connect to Supabase/Firebase, update `js/supabase-config.js`

## For Production

To migrate to a real backend:
1. Set up your database schema matching the tables defined in `js/mock-data.js`
2. Replace `mock-data.js` with actual API calls
3. Update `auth.js` to use real authentication
4. Update `supabase-config.js` with your backend credentials

---

**Created:** 2024-04-08
**Version:** 1.0.0
