# Sweet Shop Management System - Frontend

React + Vite + Tailwind CSS frontend application.

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Environment Setup

Create a `.env` file in the frontend directory:
```env
VITE_API_URL=http://localhost:5000/api
```

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client with interceptors

## Project Structure

```
frontend/
├── src/
│   ├── components/     # Reusable components
│   │   └── ProtectedRoute.jsx
│   ├── context/         # React Context providers
│   │   └── AuthContext.jsx
│   ├── pages/           # Page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   └── AdminPanel.jsx
│   ├── utils/           # Utility functions
│   │   └── axios.js     # Axios instance with interceptors
│   ├── App.jsx          # Main App component with routing
│   ├── main.jsx         # Application entry point
│   └── style.css        # Global styles with Tailwind directives
├── public/              # Static assets
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── postcss.config.js    # PostCSS configuration
```

## Features

### Authentication
- ✅ Login page with JWT authentication
- ✅ Register page for new users
- ✅ Secure JWT token storage in localStorage
- ✅ Auth Context API for global state management
- ✅ Protected routes with role-based access

### Dashboard
- ✅ List all sweets with grid layout
- ✅ Search by name (case-insensitive)
- ✅ Filter by category
- ✅ Filter by price range (min/max)
- ✅ Purchase functionality
- ✅ Disable purchase button when quantity is zero
- ✅ Real-time quantity updates

### Admin Panel
- ✅ Admin-only access (role-based)
- ✅ Add new sweets
- ✅ Edit existing sweets
- ✅ Delete sweets
- ✅ Restock functionality
- ✅ Table view with all sweet details

### API Integration
- ✅ Axios instance with base URL configuration
- ✅ JWT token interceptor (automatic token attachment)
- ✅ Global error handling
- ✅ Automatic redirect on 401 Unauthorized

## Routes

- `/login` - Login page (public)
- `/register` - Registration page (public)
- `/dashboard` - Main dashboard (protected)
- `/admin` - Admin panel (protected, admin only)
- `/` - Redirects to dashboard

## Usage

1. Start the backend server (port 5000)
2. Start the frontend dev server:
```bash
npm run dev
```
3. Navigate to `http://localhost:5173` (or the port shown)
4. Register a new account or login
5. For admin access, register with role "admin" or update user in database

