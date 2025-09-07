# Chhattisgarh Tourism Platform

A comprehensive tourism management platform for Chhattisgarh, featuring destination management, hotel booking system, and admin panel for content management.

## 🌟 Features

### 🏠 Frontend Features
- **Responsive Design**: Modern, mobile-first design using Bootstrap 5
- **Dynamic Homepage**: Carousel, statistics, features, testimonials, and travel tips
- **Destination Management**: Browse and book tourism destinations
- **Hotel Booking System**: Complete hotel and room booking functionality
- **User Authentication**: Secure login/signup with JWT tokens
- **Admin Panel**: Comprehensive content management system
- **Contact System**: Contact form with admin message management
- **Booking Management**: View and manage personal bookings

### 🔧 Backend Features
- **RESTful API**: Express.js server with comprehensive endpoints
- **Database Integration**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **File Upload**: Image upload system with Multer
- **Content Management**: Dynamic content management for homepage
- **Booking System**: Complete booking management for destinations and hotels
- **Admin Controls**: Role-based access control for admin functions

## 🛠️ Technology Stack

### Frontend
- **React 19.1.0** - Modern React with hooks
- **Vite 7.0.4** - Fast build tool and dev server
- **React Router DOM 7.6.3** - Client-side routing
- **Bootstrap 5.3.7** - CSS framework for responsive design
- **Axios 1.11.0** - HTTP client for API calls
- **Font Awesome** - Icons and UI elements

### Backend
- **Node.js** - JavaScript runtime
- **Express.js 4.18.2** - Web application framework
- **MongoDB 8.17.0** - NoSQL database
- **Mongoose 8.17.0** - MongoDB object modeling
- **JWT 9.0.2** - JSON Web Token authentication
- **bcryptjs 3.0.2** - Password hashing
- **Multer 1.4.5** - File upload middleware
- **CORS 2.8.5** - Cross-origin resource sharing

### Development Tools
- **ESLint 9.30.1** - Code linting
- **Nodemon 3.1.10** - Development server auto-restart
- **Sass 1.89.2** - CSS preprocessor

## 📁 Project Structure

```
Tourism/
├── public/
│   ├── images/                 # Static destination images
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx         # Navigation header
│   │   └── Footer.jsx         # Footer component
│   ├── pages/
│   │   ├── Home.jsx           # Homepage with dynamic content
│   │   ├── About.jsx          # About page
│   │   ├── Contact.jsx        # Contact form
│   │   ├── Destinations.jsx   # Destination listing
│   │   ├── Hotels.jsx         # Hotel listing
│   │   ├── HotelDetail.jsx    # Hotel details and booking
│   │   ├── Login.jsx          # User login
│   │   ├── Signup.jsx         # User registration
│   │   ├── Admin.jsx          # Admin panel
│   │   └── MyBookings.jsx     # User booking management
│   ├── App.jsx                # Main app component with routing
│   ├── App.css                # Global styles
│   ├── index.css              # Base styles
│   └── main.jsx               # App entry point
├── uploads/                   # User uploaded images
├── server.js                  # Express server
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite configuration
├── env.example                # Environment variables template
├── createAdmin.js             # Admin user creation script
└── README.md                  # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Tourism
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   # MongoDB Connection
   MONGODB_URI=mongodb://localhost:27017/cg_tourism
   
   # JWT Secret
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   
   # Server Port
   PORT=5000
   
   # Node Environment
   NODE_ENV=development
   ```

4. **Start MongoDB**
   ```bash
   # For local MongoDB installation
   mongod
   
   # Or use MongoDB Atlas and update MONGODB_URI in .env
   ```

5. **Create Admin User** (Optional)
   ```bash
   npm run create-admin
   ```

6. **Start the Backend Server**
   ```bash
   npm run server
   # or for development with auto-restart
   npm run server:dev
   ```

7. **Start the Frontend Development Server**
   ```bash
   npm run dev
   ```

8. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - Health Check: http://localhost:5000/api/health

## 📊 Database Schema

### User Model
```javascript
{
  firstName: String (required),
  lastName: String (required),
  email: String (required, unique),
  password: String (required, min 6 chars),
  phone: String (required),
  dateOfBirth: Date (required),
  role: String (enum: ['user', 'admin'], default: 'user'),
  isVerified: Boolean (default: false),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Destination Model
```javascript
{
  name: String (required),
  description: String (required),
  imageUrl: String (required),
  location: String (required),
  category: String (required),
  price: Number (required, min: 0),
  rating: Number (min: 0, max: 5, default: 0),
  isActive: Boolean (default: true),
  createdAt: Date (auto)
}
```

### Hotel Model
```javascript
{
  name: String (required),
  description: String (required),
  location: String (required),
  address: String (required),
  imageUrl: String (required),
  rating: Number (min: 0, max: 5, default: 0),
  amenities: [String],
  isActive: Boolean (default: true),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Room Model
```javascript
{
  hotelId: ObjectId (ref: 'Hotel', required),
  type: String (enum: ['Standard', 'Gold', 'Platinum'], required),
  name: String (required),
  description: String (required),
  imageUrl: String (required),
  pricePerPersonPerNight: Number (required, min: 0),
  capacity: Number (required, min: 1, max: 10),
  availableRooms: Number (required, min: 0),
  amenities: [String],
  isActive: Boolean (default: true),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Booking Model
```javascript
{
  userId: ObjectId (ref: 'User', required),
  destinationId: ObjectId (ref: 'Destination', optional),
  hotelId: ObjectId (ref: 'Hotel', optional),
  roomId: ObjectId (ref: 'Room', optional),
  bookingType: String (enum: ['destination', 'hotel'], required),
  destinationName: String,
  destinationLocation: String,
  hotelName: String,
  roomType: String,
  numberOfPeople: Number (required, min: 1, max: 20),
  startDate: Date (required),
  endDate: Date (required),
  numberOfNights: Number (required, min: 1),
  specialRequests: String,
  totalPrice: Number (required, min: 0),
  pricePerPersonPerNight: Number (required, min: 0),
  status: String (enum: ['pending', 'approved', 'rejected', 'cancelled'], default: 'pending'),
  adminNotes: String,
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Content Management
- `GET /api/content/home` - Get homepage content
- `POST /api/admin/content/home` - Update homepage content (admin)
- `GET /api/admin/content` - Get all content (admin)

### Carousel Management (Admin)
- `POST /api/admin/carousels` - Create carousel item
- `PUT /api/admin/carousels/:id` - Update carousel item
- `DELETE /api/admin/carousels/:id` - Delete carousel item

### Features Management (Admin)
- `POST /api/admin/features` - Create feature
- `PUT /api/admin/features/:id` - Update feature
- `DELETE /api/admin/features/:id` - Delete feature

### Destinations Management (Admin)
- `POST /api/admin/destinations` - Create destination
- `PUT /api/admin/destinations/:id` - Update destination
- `DELETE /api/admin/destinations/:id` - Delete destination

### Hotels Management (Admin)
- `POST /api/admin/hotels` - Create hotel
- `GET /api/admin/hotels` - Get all hotels
- `PUT /api/admin/hotels/:id` - Update hotel
- `DELETE /api/admin/hotels/:id` - Delete hotel

### Rooms Management (Admin)
- `POST /api/admin/rooms` - Create room
- `GET /api/admin/rooms` - Get all rooms
- `PUT /api/admin/rooms/:id` - Update room
- `DELETE /api/admin/rooms/:id` - Delete room

### Public Hotel Endpoints
- `GET /api/hotels` - Get all active hotels
- `GET /api/hotels/:id` - Get hotel details with rooms

### Booking System
- `POST /api/bookings` - Create destination booking (protected)
- `POST /api/bookings/hotel` - Create hotel booking (protected)
- `GET /api/bookings/my-bookings` - Get user's bookings (protected)
- `PUT /api/bookings/:id` - Update booking (protected)
- `DELETE /api/bookings/:id` - Cancel booking (protected)

### Admin Booking Management
- `GET /api/admin/bookings` - Get all bookings (admin)
- `PUT /api/admin/bookings/:id/status` - Update booking status (admin)

### Contact System
- `POST /api/contact` - Submit contact message
- `GET /api/admin/contacts` - Get all contact messages (admin)
- `PUT /api/admin/contacts/:id/read` - Mark message as read (admin)
- `DELETE /api/admin/contacts/:id` - Delete contact message (admin)

### File Upload
- `POST /api/upload/image` - Upload image file
- `GET /api/uploads/:filename` - Get uploaded file

### Health Check
- `GET /api/health` - Server health check

## 🎯 Key Features Explained

### 1. Dynamic Homepage
- **Carousel System**: Admin can manage hero carousel with images and content
- **Statistics Section**: Displays tourism statistics and achievements
- **Features Section**: Highlighted tourism features with icons
- **Seasonal Information**: Best time to visit information
- **Testimonials**: User reviews and experiences
- **Travel Tips**: Essential travel information
- **News Section**: Latest tourism updates

### 2. Hotel Booking System
- **Hotel Management**: Complete CRUD operations for hotels
- **Room Management**: Room types (Standard, Gold, Platinum) with pricing
- **Booking Process**: 
  - User selects hotel and room
  - Chooses dates and number of people
  - System validates availability and capacity
  - Calculates total price automatically
  - Updates room availability after booking

### 3. Destination Booking
- **Destination Catalog**: Browse tourism destinations
- **Booking System**: Book destination visits with date selection
- **Price Calculation**: Automatic pricing based on duration and people

### 4. Admin Panel
- **Content Management**: Manage homepage content, carousels, features
- **Destination Management**: Add, edit, delete tourism destinations
- **Hotel Management**: Complete hotel and room management
- **Booking Management**: View, approve, reject bookings
- **Contact Management**: Handle contact form submissions
- **Image Upload**: Upload and manage images for content

### 5. User Management
- **Authentication**: Secure login/signup with JWT
- **Profile Management**: User profile information
- **Booking History**: View and manage personal bookings
- **Role-based Access**: Admin and user roles

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation for all inputs
- **File Upload Security**: Image type validation and size limits
- **CORS Configuration**: Proper cross-origin resource sharing
- **Admin Authorization**: Role-based access control

## 📱 Responsive Design

- **Mobile-First**: Optimized for mobile devices
- **Bootstrap 5**: Modern responsive framework
- **Touch-Friendly**: Optimized for touch interactions
- **Cross-Browser**: Compatible with all modern browsers

## 🧪 Testing

The project includes several test files for different components:

- `test-server-status.js` - Server health check
- `test-auth-state.js` - Authentication testing
- `test-booking-creation.js` - Booking system testing
- `test-hotel-booking.js` - Hotel booking testing
- `test-image-upload.js` - File upload testing
- `test-room-creation.js` - Room management testing
- `test-admin-bookings.js` - Admin booking management testing

## 🚀 Deployment

### Environment Variables
Ensure all environment variables are properly set:
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

### Production Build
```bash
# Build frontend
npm run build

# Start production server
npm run server
```

## 🆘 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network connectivity

2. **Port Already in Use**
   - Change PORT in `.env` file
   - Kill existing processes on the port

3. **Image Upload Issues**
   - Check file size (max 5MB)
   - Verify file type (images only)
   - Ensure uploads directory exists

4. **Authentication Issues**
   - Clear localStorage and try again
   - Check JWT_SECRET in environment
   - Verify token expiration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎉 Acknowledgments

- Chhattisgarh Tourism for inspiration
- Bootstrap team for the excellent framework
- React team for the amazing library
- MongoDB team for the database solution
- All contributors and testers

---

**Built with ❤️ for Chhattisgarh Tourism**
