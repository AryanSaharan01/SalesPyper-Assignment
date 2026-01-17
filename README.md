# Multi-Tenant Sales Dashboard

## Overview
This is a multi-tenant SaaS sales dashboard I built using React and Vite. The main goal was to demonstrate how to handle multiple organizations with isolated data, implement role-based access control, and apply some frontend optimization techniques.

The app lets you switch between two organizations (Organization A and B), each with their own leads and call logs. There are also two user roles - Admin and Agent - with different permission levels.

## What It Does
- **Switch Between Tenants**: You can toggle between Organization A and Organization B. Each organization has completely separate data.
- **Role-Based Access**: 
  - Admins can edit lead statuses and have full access
  - Agents can only view data, no editing allowed
- **Leads Management**: View all leads for the selected organization, filter them by status (Open, In Progress, Closed), and update statuses if you're an admin
- **Call Logs**: See the call history with details like duration, outcome, and notes for each tenant

## Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── Tabs.jsx
│   └── LoadingSpinner.jsx
├── modules/            # Feature modules
│   ├── leads/
│   │   └── LeadsPage.jsx
│   └── calls/
│       └── CallLogsPage.jsx
├── context/            # State management
│   └── TenantContext.jsx
├── data/               # Mock data
│   ├── mockLeads.js
│   └── mockCalls.js
├── styles/             # CSS files
│   └── App.css
├── App.jsx
└── main.jsx
```

## Installation & Setup

### Prerequisites
- Node.js 16+ installed

### Steps
1. Extract the project files
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Open browser at `http://localhost:5173`

## How I Handled Multi-Tenancy
I used React's Context API to manage the current tenant and role globally. The `TenantContext` and `RoleContext` make it easy for any component to access or update the current tenant/role without passing props down multiple levels.

Each tenant's data is stored separately in the mock files (mockLeads.js and mockCalls.js). When you switch tenants, the UI automatically filters and shows only that tenant's data. The switch happens instantly - no loading delays or API calls since it's all client-side data for now.

## Optimizations I Implemented

### Code Splitting
I used `React.lazy()` to load the LeadsPage and CallLogsPage components on demand. So when you first load the app, it doesn't download the code for both pages - it only loads what you need. When you click on the Calls tab, that's when the CallLogsPage code gets fetched.

This keeps the initial bundle smaller and makes the first load faster. You can see this working if you open the Network tab in DevTools and watch the JavaScript files load as you navigate.

### Preventing Unnecessary Re-renders
I wrapped some components with `React.memo()` - specifically Navbar, Tabs, and CallLogsPage. These components don't need to re-render unless their props actually change.

For the LeadsPage, I used `useMemo()` to cache the filtered leads. Otherwise, every time anything causes a re-render, it would recalculate the filtered list even if nothing changed. Now it only recalculates when the leads array or filter value actually changes.

I also used `useCallback()` for the status change handler to keep the function reference stable across renders.

### State Management
I split the global state into two separate contexts - one for tenant, one for role. This way, if only the tenant changes, components that only care about the role don't re-render unnecessarily.

## Things I Could Add Later
- **Virtual scrolling** with react-window if the lists get really long (like 1000+ items)
- **React Query** for API state management when this connects to a real backend
- **Bundle analysis** to visualize what's taking up space in the build
- **Debouncing** for search inputs if I add that feature

Right now these would be overkill since the dataset is small and everything is client-side, but they'd be useful for scaling up.

See [Optimization.md](Optimization.md) for more details on the optimization approach.

## Role-Based Access Control
| Feature | Admin | Agent |
|---------|-------|-------|
| View Leads | ✅ | ✅ |
| Edit Lead Status | ✅ | ❌ |
| View Call Logs | ✅ | ✅ |
| Filter Data | ✅ | ✅ |

## UI Features
- Modern, clean interface
- Responsive design
- Loading states with Suspense
- Empty states for no data
- Visual feedback for role permissions
- Color-coded status badges

## Tech Stack
- React 18
- Vite 5
- JavaScript (ES6+)
- CSS3
- Context API

## What I Focused On
✅ Clear folder structure with separation of concerns  
✅ Reusable components  
✅ Multi-tenancy with data isolation  
✅ Role-based access control  
✅ Frontend optimization awareness  
✅ Clean, readable code  
✅ Loading and empty states  
✅ Modular architecture for scalability