# 🍬 Sweet Shop Management System

A full-stack web application for managing a sweet shop inventory, built with the MERN stack (MongoDB, Express, React, Node.js). This system allows users to browse and purchase sweets, while administrators can manage inventory, add new products, and track sales.

![Tech Stack](https://img.shields.io/badge/Stack-MERN-blue)
![License](https://img.shields.io/badge/License-ISC-green)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [API Endpoints](#-api-endpoints)
- [Usage](#-usage)
- [Screenshots](#-screenshots)
- [My AI Usage](#-my-ai-usage)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### User Features
- 🔐 **Authentication System**
  - User registration and login
  - JWT-based secure authentication
  - Role-based access control (User/Admin)
  - Persistent login sessions

- 🛍️ **Shopping Experience**
  - Browse all available sweets
  - Search sweets by name
  - Filter by category
  - Filter by price range (min/max)
  - Purchase sweets with real-time inventory updates
  - Visual stock status indicators

### Admin Features
- 👑 **Admin Panel**
  - Create new sweet products
  - Update existing products
  - Delete products
  - Restock inventory
  - View all products in a table format
  - Admin-only route protection

### UI/UX Features
- 🎨 **Modern Design**
  - Beautiful sweet shop theme (pink/purple gradients)
  - Fully responsive layout (mobile, tablet, desktop)
  - Loading indicators for all async operations
  - Success and error message notifications
  - Smooth animations and transitions
  - Empty states with helpful messages

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT (jsonwebtoken)** - Authentication tokens
- **bcrypt** - Password hashing
- **dotenv** - Environment variables
- **Jest & Supertest** - Testing framework

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - State management

## 📁 Project Structure

```
sweet-shop-management-system/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js    # Authentication logic
│   │   │   └── sweetController.js   # Sweet CRUD operations
│   │   ├── middleware/
│   │   │   ├── auth.js              # JWT authentication
│   │   │   ├── admin.js             # Admin authorization
│   │   │   └── errorHandler.js      # Error handling
│   │   ├── models/
│   │   │   ├── User.js              # User schema
│   │   │   └── Sweet.js             # Sweet schema
│   │   ├── routes/
│   │   │   ├── auth.js              # Auth routes
│   │   │   ├── sweets.js            # Sweet routes
│   │   │   └── health.js            # Health check
│   │   ├── utils/
│   │   │   └── generateToken.js     # JWT token generation
│   │   ├── tests/
│   │   │   ├── setup.js             # Test configuration
│   │   │   └── auth.test.js         # Auth tests
│   │   ├── app.js                   # Express app setup
│   │   └── server.js                # Server entry point
│   ├── package.json
│   ├── jest.config.js
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── ErrorMessage.jsx
│   │   │   ├── SuccessMessage.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx       # Auth state management
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── AdminPanel.jsx
│   │   ├── utils/
│   │   │   └── axios.js             # Axios configuration
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── package.json
│   └── README.md
│
└── README.md
```

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)
- **Git**

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd sweet-shop-management-system
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp env.template .env

# Edit .env file with your configuration
# Required variables:
# - PORT=5000
# - MONGODB_URI=your_mongodb_connection_string
# - JWT_SECRET=your_jwt_secret_key
# - JWT_EXPIRE=7d
```

**MongoDB Setup Options:**

**Option A: MongoDB Atlas (Recommended)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Replace `<password>` and `<dbname>` in the connection string

**Option B: Local MongoDB**
```bash
# Install MongoDB locally, then use:
MONGODB_URI=mongodb://localhost:27017/sweet-shop
```

**Generate JWT Secret:**
```bash
# On Linux/Mac:
openssl rand -base64 32

# On Windows (PowerShell):
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Create .env file
# Create .env file with:
VITE_API_URL=http://localhost:5000/api
```

### 4. Run the Application

**Start Backend:**
```bash
cd backend
npm run dev    # Development mode with nodemon
# or
npm start      # Production mode
```

**Start Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:5173 (or the port shown)
- **Backend API**: http://localhost:5000

### 5. Run Tests

```bash
cd backend
npm test
```

## 📡 API Endpoints

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check endpoint |

### Authentication Endpoints

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register a new user | `{ email, password, role? }` |
| POST | `/api/auth/login` | Login user | `{ email, password }` |

### Sweet Management Endpoints (Protected)

All endpoints require `Authorization: Bearer <token>` header.

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/sweets` | Get all sweets | Protected |
| GET | `/api/sweets/:id` | Get single sweet by ID | Protected |
| GET | `/api/sweets/search` | Search sweets (query params: `name`, `category`, `minPrice`, `maxPrice`) | Protected |
| POST | `/api/sweets` | Create a new sweet | Protected |
| PUT | `/api/sweets/:id` | Update sweet | Protected |
| DELETE | `/api/sweets/:id` | Delete sweet | Admin only |
| POST | `/api/sweets/:id/purchase` | Purchase sweet (reduce quantity) | Protected |
| POST | `/api/sweets/:id/restock` | Restock sweet (increase quantity) | Admin only |

### Example API Request

```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# Get all sweets (with token)
curl -X GET http://localhost:5000/api/sweets \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 💻 Usage

### For Regular Users

1. **Register/Login**
   - Navigate to the login page
   - Register a new account or login with existing credentials

2. **Browse Sweets**
   - View all available sweets on the dashboard
   - Use search to find specific sweets by name
   - Filter by category or price range

3. **Purchase**
   - Click the "Purchase" button on any available sweet
   - Quantity automatically decreases after purchase
   - Out of stock items show "Out of Stock" status

### For Administrators

1. **Access Admin Panel**
   - Login as an admin user
   - Click "Admin Panel" button in the header

2. **Manage Products**
   - **Add**: Click "Add New Sweet" button
   - **Edit**: Click "Edit" button on any sweet
   - **Delete**: Click "Delete" button (with confirmation)
   - **Restock**: Click "Restock" button and enter quantity

3. **Monitor Inventory**
   - View all products in a table format
   - See real-time quantity updates
   - Color-coded stock status

## 🎨 Screenshots

### Dashboard
- Beautiful grid layout with sweet cards
- Search and filter functionality
- Real-time stock status

### Admin Panel
- Comprehensive table view
- Quick actions (Edit, Restock, Delete)
- Modal forms for adding/editing

### Authentication
- Clean, modern login/register pages
- Sweet shop themed design

## 🤖 My AI Usage

This project was developed with the assistance of **Cursor AI** (powered by Claude), an AI-powered code editor. Here's how AI was utilized in the development process:

### Development Approach

**Phase 1: Project Initialization**
- AI assisted in setting up the project structure
- Created initial folder structure for both backend and frontend
- Set up Git repository

**Phase 2: Backend Development**
- **MongoDB Setup**: AI helped configure Mongoose with proper connection handling and error management
- **Authentication System**: AI assisted in implementing JWT-based authentication, including:
  - User model with password hashing
  - Login and registration endpoints
  - JWT middleware for route protection
  - Admin authorization middleware
- **CRUD Operations**: AI helped create the sweet management APIs with proper validation
- **Testing**: AI assisted in writing comprehensive Jest tests for authentication endpoints

**Phase 3: Frontend Development**
- **React Setup**: AI helped set up Vite + React project with Tailwind CSS
- **Component Architecture**: AI assisted in creating reusable components (LoadingSpinner, ErrorMessage, etc.)
- **State Management**: AI helped implement Context API for authentication state
- **API Integration**: AI assisted in setting up Axios with interceptors for JWT tokens
- **Routing**: AI helped implement protected routes with role-based access

**Phase 4: UX Polish**
- **Design System**: AI helped create a cohesive sweet shop theme with custom Tailwind utilities
- **Responsive Design**: AI assisted in making all components fully responsive
- **Loading States**: AI helped implement loading indicators throughout the application
- **Error Handling**: AI assisted in creating user-friendly error and success messages

### AI-Assisted Features

1. **Code Generation**: AI generated boilerplate code for models, controllers, and routes
2. **Error Handling**: AI suggested proper error handling patterns and middleware
3. **Security**: AI helped implement secure authentication practices (password hashing, JWT tokens)
4. **Best Practices**: AI suggested React best practices, component structure, and state management
5. **Styling**: AI assisted in creating a cohesive design system with Tailwind CSS
6. **Documentation**: AI helped structure and write comprehensive documentation

### Benefits of AI Assistance

- **Faster Development**: Reduced time on boilerplate code and repetitive tasks
- **Code Quality**: AI suggestions helped maintain consistent code style and best practices
- **Learning**: AI explanations helped understand implementation details
- **Error Prevention**: AI caught potential issues before they became problems
- **Documentation**: AI helped create clear, comprehensive documentation

### AI Tools Used

- **Cursor AI**: Primary development assistant
- **Code Completion**: Intelligent autocomplete for faster coding
- **Code Explanation**: Understanding complex code patterns
- **Refactoring Suggestions**: Improving code structure and performance

### Human Oversight

While AI was instrumental in development, all code was:
- Reviewed and tested by the developer
- Customized to fit specific project requirements
- Validated for security and best practices
- Integrated with careful consideration of the overall architecture

This collaborative approach between human developer and AI assistant resulted in a robust, well-documented, and production-ready application.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👤 Author

Developed with ❤️ using Cursor AI

---

**Note**: This project is for educational purposes. Make sure to secure your JWT secrets and MongoDB credentials in production environments.

