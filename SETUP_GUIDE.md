# 🍬 Sweet Shop Management System - Complete Setup Guide

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] **Node.js** installed (v16 or higher)
  - Check: `node --version`
  - Download: https://nodejs.org/
  
- [ ] **npm** installed (comes with Node.js)
  - Check: `npm --version`
  
- [ ] **MongoDB** - Choose ONE option:
  - [ ] **Option A**: MongoDB installed locally
  - [ ] **Option B**: MongoDB Atlas account (free tier available)
    - Sign up: https://www.mongodb.com/cloud/atlas

- [ ] **Git** installed (optional, for version control)
  - Check: `git --version`

---

## 🚀 Step-by-Step Setup Instructions

### Step 1: Verify Project Structure

Open your project folder and verify you have:
```
Sweet Shop Management System/
├── backend/
├── frontend/
└── README.md
```

### Step 2: Install Backend Dependencies

1. Open terminal/PowerShell
2. Navigate to backend folder:
   ```bash
   cd "C:\Users\HP\OneDrive\Desktop\Sweet Shop Management System\backend"
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Wait for installation to complete (should see "added X packages")

### Step 3: Install Frontend Dependencies

1. Navigate to frontend folder:
   ```bash
   cd "C:\Users\HP\OneDrive\Desktop\Sweet Shop Management System\frontend"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Wait for installation to complete

### Step 4: Set Up MongoDB

**Choose ONE of the following options:**

#### Option A: MongoDB Atlas (Cloud - Recommended for Beginners)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a new cluster (choose FREE tier)
4. Wait for cluster to be created (5-10 minutes)
5. Click "Connect" button
6. Choose "Connect your application"
7. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
8. Replace `<username>` with your database username
9. Replace `<password>` with your database password
10. Add database name at the end: `...mongodb.net/sweet-shop?retryWrites=true&w=majority`
11. **Save this connection string** - you'll need it in Step 5

#### Option B: Local MongoDB

1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Install MongoDB Community Edition
3. Start MongoDB service:
   - Windows: MongoDB should start automatically as a service
   - Or run: `mongod` in terminal
4. Your connection string will be: `mongodb://localhost:27017/sweet-shop`

### Step 5: Configure Backend Environment

1. Navigate to backend folder:
   ```bash
   cd "C:\Users\HP\OneDrive\Desktop\Sweet Shop Management System\backend"
   ```

2. Create `.env` file (copy from template):
   ```bash
   # On Windows PowerShell:
   Copy-Item env.template .env
   ```

3. Open `.env` file in a text editor

4. Fill in the values:

   **For MongoDB Atlas:**
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/sweet-shop?retryWrites=true&w=majority
   JWT_SECRET=your_secure_random_string_here
   JWT_EXPIRE=7d
   ```

   **For Local MongoDB:**
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/sweet-shop
   JWT_SECRET=your_secure_random_string_here
   JWT_EXPIRE=7d
   ```

5. **Generate JWT_SECRET** (choose one method):

   **Method 1 - PowerShell:**
   ```powershell
   -join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object {[char]$_})
   ```
   Copy the output and paste as JWT_SECRET

   **Method 2 - Online:**
   - Go to https://www.random.org/strings/
   - Generate a 32-character random string
   - Use alphanumeric characters only

6. **Save the `.env` file**

### Step 6: Configure Frontend Environment

1. Navigate to frontend folder:
   ```bash
   cd "C:\Users\HP\OneDrive\Desktop\Sweet Shop Management System\frontend"
   ```

2. Create `.env` file:
   ```bash
   # Create new file or use:
   echo "VITE_API_URL=http://localhost:5000/api" > .env
   ```

3. Verify `.env` contains:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

### Step 7: Start Backend Server

1. Open a **NEW** terminal/PowerShell window
2. Navigate to backend:
   ```bash
   cd "C:\Users\HP\OneDrive\Desktop\Sweet Shop Management System\backend"
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
4. **Wait for these messages:**
   ```
   ✅ MongoDB Connected: ...
   Server is running on port 5000
   ```
5. **If you see MongoDB connection errors:**
   - Check your `.env` file has correct MONGODB_URI
   - Verify MongoDB is running (local) or cluster is active (Atlas)
   - Check internet connection (for Atlas)

6. **Keep this terminal window open** - the server must keep running

### Step 8: Start Frontend Server

1. Open a **NEW** terminal/PowerShell window (keep backend running)
2. Navigate to frontend:
   ```bash
   cd "C:\Users\HP\OneDrive\Desktop\Sweet Shop Management System\frontend"
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
4. **Wait for this message:**
   ```
   VITE v7.x.x  ready in xxx ms
   ➜  Local:   http://localhost:5173/
   ```
5. **Keep this terminal window open** - the server must keep running

### Step 9: Access the Application

1. Open your web browser
2. Go to: **http://localhost:5173**
3. You should see the login page

### Step 10: Create Your First Account

1. Click "Register here" or go to register page
2. Enter:
   - Email: `admin@example.com` (or any email)
   - Password: `password123` (minimum 6 characters)
3. Click "Create Account"
4. You'll be automatically logged in and redirected to dashboard

### Step 11: Create Admin User (Optional)

To access admin features, you need an admin account:

**Option A: Register as Admin (if backend allows)**
- Some setups allow role selection during registration

**Option B: Update in Database**
1. Use MongoDB Compass or Atlas interface
2. Find your user in the `users` collection
3. Change `role` field from `"user"` to `"admin"`

**Option C: Create Admin via Registration**
- Check if registration form has role field (if implemented)

### Step 12: Test the Application

1. **Login/Register** ✅
2. **View Dashboard** - Should see empty sweets list
3. **If Admin**: Click "Admin Panel" button
4. **Add a Sweet** (Admin only):
   - Click "Add New Sweet"
   - Fill in: Name, Category, Price, Quantity
   - Click "Create Sweet"
5. **View Sweet on Dashboard**
6. **Search/Filter** - Test search functionality
7. **Purchase** - Click purchase button (reduces quantity)

---

## 🔧 Troubleshooting

### Backend Issues

**Problem: MongoDB connection error**
- ✅ Check `.env` file has correct MONGODB_URI
- ✅ For Atlas: Verify cluster is running and IP is whitelisted
- ✅ For Local: Ensure MongoDB service is running
- ✅ Check internet connection (for Atlas)

**Problem: Port 5000 already in use**
- Change PORT in `.env` to another number (e.g., 5001)
- Update frontend `.env` VITE_API_URL accordingly

**Problem: JWT_SECRET error**
- Ensure JWT_SECRET is set in `.env`
- Use a secure random string (32+ characters)

### Frontend Issues

**Problem: Cannot connect to backend**
- ✅ Verify backend is running on port 5000
- ✅ Check `VITE_API_URL` in frontend `.env`
- ✅ Check browser console for CORS errors

**Problem: Tailwind CSS errors**
- Already fixed - should work with Tailwind v3.4.19
- If issues persist, restart frontend server

**Problem: Port 5173 already in use**
- Vite will automatically use next available port
- Check terminal for actual port number

### General Issues

**Problem: Changes not reflecting**
- Restart both servers
- Clear browser cache (Ctrl+Shift+R)

**Problem: "Module not found" errors**
- Run `npm install` again in the affected folder
- Delete `node_modules` and `package-lock.json`, then `npm install`

---

## 📝 Quick Reference Commands

### Start Servers
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

### Stop Servers
- Press `Ctrl + C` in each terminal window

### Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### Run Tests
```bash
cd backend
npm test
```

---

## ✅ Final Checklist

Before considering setup complete:

- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 5173
- [ ] MongoDB connected (no connection errors)
- [ ] Can access http://localhost:5173 in browser
- [ ] Can register a new account
- [ ] Can login with registered account
- [ ] Dashboard loads without errors
- [ ] (If admin) Can access admin panel
- [ ] (If admin) Can add/edit/delete sweets

---

## 🎉 You're All Set!

Once all checkboxes are complete, your Sweet Shop Management System is ready to use!

**Next Steps:**
- Add some sweets via Admin Panel
- Test purchase functionality
- Explore search and filter features
- Customize the design if desired

**Need Help?**
- Check the main README.md for detailed documentation
- Review error messages in terminal windows
- Check browser console (F12) for frontend errors

