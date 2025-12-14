# Sweet Shop Management System - Backend

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. **MongoDB Setup:**
   
   **Option A: MongoDB Atlas (Cloud) - Recommended**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up or log in
   - Create a new cluster (Free tier available)
   - Click "Connect" → "Connect your application"
   - Copy the connection string (URI)
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with your database name (e.g., `sweet-shop`)
   - Example: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/sweet-shop?retryWrites=true&w=majority`

   **Option B: Local MongoDB**
   - Install MongoDB locally
   - Use: `mongodb://localhost:27017/sweet-shop`

3. Create a `.env` file in the root of the backend directory:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string_here
NODE_ENV=development
```

   **Important:** Replace `your_mongodb_connection_string_here` with your actual MongoDB URI from step 2.

4. Start the development server:
```bash
npm run dev
```

5. Start the production server:
```bash
npm start
```

## MongoDB Connection Features

- ✅ Environment variable configuration
- ✅ Proper connection error handling
- ✅ Connection event monitoring (connect, disconnect, reconnect)
- ✅ Graceful shutdown handling
- ✅ Clear error messages for debugging

## Project Structure

```
backend/
├── src/
│   ├── config/        # Configuration files (database, etc.)
│   ├── routes/        # API routes
│   ├── controllers/   # Route controllers
│   ├── models/        # Mongoose models
│   ├── middleware/    # Custom middleware
│   ├── app.js         # Express app configuration
│   └── server.js      # Server entry point
├── package.json
└── .gitignore
```

## API Endpoints

### Public Endpoints
- `GET /api/health` - Health check endpoint

### Authentication Endpoints
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Sweet Management Endpoints (Protected)
All sweet endpoints require authentication (Bearer token in Authorization header)

- `POST /api/sweets` - Create a new sweet (Protected)
- `GET /api/sweets` - Get all sweets (Protected)
- `GET /api/sweets/search` - Search sweets by name, category, and price range (Protected)
  - Query params: `name`, `category`, `minPrice`, `maxPrice`
- `GET /api/sweets/:id` - Get single sweet by ID (Protected)
- `PUT /api/sweets/:id` - Update sweet (Protected)
- `POST /api/sweets/:id/purchase` - Purchase sweet (reduce quantity) (Protected)
  - Body: `{ "quantity": number }`
- `POST /api/sweets/:id/restock` - Restock sweet (increase quantity) (Admin only)
  - Body: `{ "quantity": number }`
- `DELETE /api/sweets/:id` - Delete sweet (Admin only)

## Testing

The project uses Jest and Supertest for testing.

1. **Run all tests:**
```bash
npm test
```

2. **Run tests in watch mode:**
```bash
npm run test:watch
```

3. **Test Database:**
   - Tests use a separate test database (default: `mongodb://localhost:27017/sweet-shop-test`)
   - You can configure it by setting `MONGODB_URI_TEST` in your `.env` file
   - The test database is automatically cleared after each test

**Test Coverage:**
- ✅ User registration (success and failure cases)
- ✅ User login (success and failure cases)
- ✅ Input validation
- ✅ Duplicate email handling
- ✅ Invalid credentials handling

