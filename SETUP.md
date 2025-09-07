# CG Tourism - Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

### 1. Install Frontend Dependencies
```bash
npm install
```

### 2. Install All Dependencies
```bash
npm install
```

### 3. Environment Setup
Copy the `env.example` file to `.env` and update the values as needed:
```bash
cp env.example .env
```

Or create a `.env` file in the root directory with the following content:
```
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/cg_tourism

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Server Port
PORT=5000

# Node Environment
NODE_ENV=development
```

## Running the Application

### 1. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# For local MongoDB installation
mongod

# Or if using MongoDB Atlas, update the MONGODB_URI in .env
```

### 2. Start the Backend Server
```bash
npm run server
# or for development with auto-restart
npm run server:dev
```

### 3. Start the Frontend Development Server
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Health Check
- `GET /api/health` - Server health check

## Features

### Signup Form
- ✅ Bootstrap styling
- ✅ Form validation
- ✅ Password confirmation
- ✅ Email validation
- ✅ Phone number input
- ✅ Date of birth picker
- ✅ Terms and conditions checkbox
- ✅ Loading states
- ✅ Error handling
- ✅ Success messages

### Backend
- ✅ MongoDB integration
- ✅ User authentication
- ✅ Password hashing with bcrypt
- ✅ JWT token generation
- ✅ Input validation
- ✅ Error handling
- ✅ CORS enabled
- ✅ Environment variables

## Database Schema

### User Model
```javascript
{
  firstName: String (required),
  lastName: String (required),
  email: String (required, unique),
  password: String (required, min 6 chars),
  phone: String (required),
  dateOfBirth: Date (required),
  isVerified: Boolean (default: false),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## Troubleshooting

### PowerShell Execution Policy Error
If you encounter PowerShell execution policy errors, run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### MongoDB Connection Issues
1. Ensure MongoDB is running
2. Check the connection string in `.env`
3. For MongoDB Atlas, use the connection string from your cluster

### Port Conflicts
If port 5000 is in use, change the PORT in `.env` file

## Development

### Frontend
- React with Vite
- Bootstrap for styling
- React Router for navigation
- Axios for API calls

### Backend
- Express.js server
- MongoDB with Mongoose
- JWT authentication
- bcrypt for password hashing 