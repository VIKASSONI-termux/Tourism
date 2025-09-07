import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/images', express.static(path.join(__dirname, 'public/images')));
app.use(express.static(path.join(__dirname, 'public')));

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: function (req, file, cb) {
    // Accept only image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Create uploads directory if it doesn't exist
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
  console.log('Created uploads directory');
}

// Check if uploads directory is writable
try {
  fs.accessSync('uploads', fs.constants.W_OK);
  console.log('Uploads directory is writable');
} catch (error) {
  console.error('Uploads directory is not writable:', error.message);
}

// File upload routes
app.post('/api/upload/image', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        success: false, 
        message: 'No file uploaded' 
      });
    }

    // Return the file URL
    const fileUrl = `/uploads/${req.file.filename}`;
    
    res.json({
      success: true,
      message: 'File uploaded successfully',
      data: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        url: fileUrl,
        size: req.file.size
      }
    });
  } catch (error) {
    console.error('File upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to upload file',
      error: error.message
    });
  }
});

// Get uploaded files
app.get('/api/uploads/:filename', (req, res) => {
  const filename = req.params.filename;
  const filePath = path.join(__dirname, 'uploads', filename);
  
  if (fs.existsSync(filePath)) {
    res.sendFile(filePath);
  } else {
    res.status(404).json({ success: false, message: 'File not found' });
  }
});

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cg_tourism';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB successfully');
    console.log('Database URL:', MONGODB_URI);
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    console.error('Please check your MongoDB connection string');
  });

// User Schema
const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  dateOfBirth: {
    type: Date,
    required: [true, 'Date of birth is required']
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Content Management Schemas
const carouselSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  imageUrl: {
    type: String,
    required: true,
    trim: true
  },
  altText: {
    type: String,
    required: true,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const featureSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  icon: {
    type: String,
    required: true,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const destinationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  imageUrl: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const homeContentSchema = new mongoose.Schema({
  heroTitle: {
    type: String,
    required: true,
    trim: true
  },
  heroSubtitle: {
    type: String,
    required: true,
    trim: true
  },
  welcomeTitle: {
    type: String,
    required: true,
    trim: true
  },
  welcomeDescription: {
    type: String,
    required: true,
    trim: true
  },
  ctaTitle: {
    type: String,
    required: true,
    trim: true
  },
  ctaDescription: {
    type: String,
    required: true,
    trim: true
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Contact Schema
const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true
  },
  isRead: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Hotel Schema
const hotelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  imageUrl: {
    type: String,
    required: true,
    trim: true
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  amenities: [{
    type: String,
    trim: true
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Room Schema
const roomSchema = new mongoose.Schema({
  hotelId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hotel',
    required: true
  },
  type: {
    type: String,
    required: true,
    trim: true,
    enum: ['Standard', 'Gold', 'Platinum']
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  imageUrl: {
    type: String,
    required: true,
    trim: true
  },
  pricePerPersonPerNight: {
    type: Number,
    required: true,
    min: 0
  },
  capacity: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  availableRooms: {
    type: Number,
    required: true,
    min: 0
  },
  amenities: [{
    type: String,
    trim: true
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Booking Schema
const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  destinationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Destination',
    required: false
  },
  hotelId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hotel',
    required: false
  },
  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
    required: false
  },
  bookingType: {
    type: String,
    enum: ['destination', 'hotel'],
    required: true
  },
  destinationName: {
    type: String,
    trim: true
  },
  destinationLocation: {
    type: String,
    trim: true
  },
  hotelName: {
    type: String,
    trim: true
  },
  roomType: {
    type: String,
    trim: true
  },
  numberOfPeople: {
    type: Number,
    required: true,
    min: 1,
    max: 20
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  numberOfNights: {
    type: Number,
    required: true,
    min: 1
  },
  specialRequests: {
    type: String,
    trim: true
  },
  totalPrice: {
    type: Number,
    required: true,
    min: 0
  },
  pricePerPersonPerNight: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'cancelled'],
    default: 'pending'
  },
  adminNotes: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);
const Carousel = mongoose.model('Carousel', carouselSchema);
const Feature = mongoose.model('Feature', featureSchema);
const Destination = mongoose.model('Destination', destinationSchema);
const HomeContent = mongoose.model('HomeContent', homeContentSchema);
const Contact = mongoose.model('Contact', contactSchema);
const Booking = mongoose.model('Booking', bookingSchema);

// Hotel and Room Models
const Hotel = mongoose.model('Hotel', hotelSchema);
const Room = mongoose.model('Room', roomSchema);

// Add pre-save hook for booking validation logging
bookingSchema.pre('save', function(next) {
  console.log('Validating booking:', this);
  next();
});

// Middleware to check if user is admin
const isAdmin = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ success: false, message: 'Access token required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const user = await User.findById(decoded.userId);
    
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Admin access required' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

// Routes

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running', timestamp: new Date() });
});

// Signup route
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { firstName, lastName, email, password, phone, dateOfBirth } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Create new user
    const user = new User({
      firstName,
      lastName,
      email,
      password,
      phone,
      dateOfBirth: new Date(dateOfBirth)
    });

    await user.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    // Remove password from response
    const userResponse = {
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      dateOfBirth: user.dateOfBirth,
      role: user.role,
      isVerified: user.isVerified,
      createdAt: user.createdAt
    };

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: userResponse,
      token
    });

  } catch (error) {
    console.error('Signup error:', error);
    
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Login route
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    // Remove password from response
    const userResponse = {
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      dateOfBirth: user.dateOfBirth,
      role: user.role,
      isVerified: user.isVerified,
      createdAt: user.createdAt
    };

    res.json({
      success: true,
      message: 'Login successful',
      data: userResponse,
      token
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Get user profile (protected route)
app.get('/api/auth/profile', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access token required'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      data: user
    });

  } catch (error) {
    console.error('Profile error:', error);
    res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
});

// Content Management Routes

// Get home page content
app.get('/api/content/home', async (req, res) => {
  try {
    // Check if MongoDB is connected
    if (mongoose.connection.readyState !== 1) {
      console.log('MongoDB not connected, returning default content');
      return res.json({
        success: true,
        data: {
          homeContent: {
            heroTitle: 'Welcome to Chhattisgarh Tourism',
            heroSubtitle: 'Discover the hidden gems of Central India',
            welcomeTitle: 'Welcome to Chhattisgarh Tourism',
            welcomeDescription: 'Discover the hidden gems of Central India with our comprehensive guide to Chhattisgarh\'s most beautiful destinations.',
            ctaTitle: 'Ready to Explore?',
            ctaDescription: 'Join our community and start your journey through the heart of India.'
          },
          carousels: [],
          features: [],
          destinations: []
        }
      });
    }

    const [homeContent, carousels, features, destinations] = await Promise.all([
      HomeContent.findOne().sort({ updatedAt: -1 }),
      Carousel.find({ isActive: true }).sort({ order: 1 }),
      Feature.find({ isActive: true }).sort({ order: 1 }),
      Destination.find({ isActive: true }).limit(6).sort({ rating: -1 })
    ]);

    res.json({
      success: true,
      data: {
        homeContent: homeContent || {
          heroTitle: 'Welcome to Chhattisgarh Tourism',
          heroSubtitle: 'Discover the hidden gems of Central India',
          welcomeTitle: 'Welcome to Chhattisgarh Tourism',
          welcomeDescription: 'Discover the hidden gems of Central India with our comprehensive guide to Chhattisgarh\'s most beautiful destinations.',
          ctaTitle: 'Ready to Explore?',
          ctaDescription: 'Join our community and start your journey through the heart of India.'
        },
        carousels: carousels || [],
        features: features || [],
        destinations: destinations || []
      }
    });
  } catch (error) {
    console.error('Home content error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Admin Routes

// Get all content for admin panel
app.get('/api/admin/content', isAdmin, async (req, res) => {
  try {
    const [carousels, features, destinations, homeContent] = await Promise.all([
      Carousel.find().sort({ order: 1 }),
      Feature.find().sort({ order: 1 }),
      Destination.find().sort({ createdAt: -1 }),
      HomeContent.findOne().sort({ updatedAt: -1 })
    ]);

    res.json({
      success: true,
      data: {
        carousels,
        features,
        destinations,
        homeContent
      }
    });
  } catch (error) {
    console.error('Admin content error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Create/Update home content
app.post('/api/admin/content/home', isAdmin, async (req, res) => {
  try {
    const { heroTitle, heroSubtitle, welcomeTitle, welcomeDescription, ctaTitle, ctaDescription } = req.body;

    const homeContent = await HomeContent.findOneAndUpdate(
      {},
      {
        heroTitle,
        heroSubtitle,
        welcomeTitle,
        welcomeDescription,
        ctaTitle,
        ctaDescription,
        updatedAt: new Date()
      },
      { upsert: true, new: true }
    );

    res.json({
      success: true,
      message: 'Home content updated successfully',
      data: homeContent
    });
  } catch (error) {
    console.error('Update home content error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Update home content
app.put('/api/admin/content/home', isAdmin, async (req, res) => {
  try {
    const { heroTitle, heroSubtitle, welcomeTitle, welcomeDescription, ctaTitle, ctaDescription } = req.body;

    const homeContent = await HomeContent.findOneAndUpdate(
      {},
      {
        heroTitle,
        heroSubtitle,
        welcomeTitle,
        welcomeDescription,
        ctaTitle,
        ctaDescription,
        updatedAt: new Date()
      },
      { upsert: true, new: true }
    );

    res.json({
      success: true,
      message: 'Home content updated successfully',
      data: homeContent
    });
  } catch (error) {
    console.error('Update home content error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Carousel CRUD operations
app.post('/api/admin/carousels', isAdmin, async (req, res) => {
  try {
    const carousel = new Carousel(req.body);
    await carousel.save();

    res.status(201).json({
      success: true,
      message: 'Carousel item created successfully',
      data: carousel
    });
  } catch (error) {
    console.error('Create carousel error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

app.put('/api/admin/carousels/:id', isAdmin, async (req, res) => {
  try {
    const carousel = await Carousel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    if (!carousel) {
      return res.status(404).json({
        success: false,
        message: 'Carousel item not found'
      });
    }

    res.json({
      success: true,
      message: 'Carousel item updated successfully',
      data: carousel
    });
  } catch (error) {
    console.error('Update carousel error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

app.delete('/api/admin/carousels/:id', isAdmin, async (req, res) => {
  try {
    const carousel = await Carousel.findByIdAndDelete(req.params.id);
    
    if (!carousel) {
      return res.status(404).json({
        success: false,
        message: 'Carousel item not found'
      });
    }

    res.json({
      success: true,
      message: 'Carousel item deleted successfully'
    });
  } catch (error) {
    console.error('Delete carousel error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Feature CRUD operations
app.post('/api/admin/features', isAdmin, async (req, res) => {
  try {
    const feature = new Feature(req.body);
    await feature.save();

    res.status(201).json({
      success: true,
      message: 'Feature created successfully',
      data: feature
    });
  } catch (error) {
    console.error('Create feature error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

app.put('/api/admin/features/:id', isAdmin, async (req, res) => {
  try {
    const feature = await Feature.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    if (!feature) {
      return res.status(404).json({
        success: false,
        message: 'Feature not found'
      });
    }

    res.json({
      success: true,
      message: 'Feature updated successfully',
      data: feature
    });
  } catch (error) {
    console.error('Update feature error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

app.delete('/api/admin/features/:id', isAdmin, async (req, res) => {
  try {
    const feature = await Feature.findByIdAndDelete(req.params.id);
    
    if (!feature) {
      return res.status(404).json({
        success: false,
        message: 'Feature not found'
      });
    }

    res.json({
      success: true,
      message: 'Feature deleted successfully'
    });
  } catch (error) {
    console.error('Delete feature error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Destination CRUD operations
app.post('/api/admin/destinations', isAdmin, async (req, res) => {
  try {
    const destination = new Destination(req.body);
    await destination.save();

    res.status(201).json({
      success: true,
      message: 'Destination created successfully',
      data: destination
    });
  } catch (error) {
    console.error('Create destination error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

app.put('/api/admin/destinations/:id', isAdmin, async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found'
      });
    }

    res.json({
      success: true,
      message: 'Destination updated successfully',
      data: destination
    });
  } catch (error) {
    console.error('Update destination error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

app.delete('/api/admin/destinations/:id', isAdmin, async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);
    
    if (!destination) {
      return res.status(404).json({
        success: false,
        message: 'Destination not found'
      });
    }

    res.json({
      success: true,
      message: 'Destination deleted successfully'
    });
  } catch (error) {
    console.error('Delete destination error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Contact Routes
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Create new contact message
    const contact = new Contact({
      name,
      email,
      subject,
      message
    });

    await contact.save();

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: contact
    });
  } catch (error) {
    console.error('Contact submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again.'
    });
  }
});

// Get all contact messages (admin only)
app.get('/api/admin/contacts', isAdmin, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: contacts
    });
  } catch (error) {
    console.error('Get contacts error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contact messages'
    });
  }
});

// Mark contact message as read (admin only)
app.put('/api/admin/contacts/:id/read', isAdmin, async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found'
      });
    }

    res.json({
      success: true,
      message: 'Message marked as read',
      data: contact
    });
  } catch (error) {
    console.error('Mark as read error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update message status'
    });
  }
});

// Delete contact message (admin only)
app.delete('/api/admin/contacts/:id', isAdmin, async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found'
      });
    }

    res.json({
      success: true,
      message: 'Message deleted successfully'
    });
  } catch (error) {
    console.error('Delete contact error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete message'
    });
  }
});

// Check existing bookings (for debugging)
app.get('/api/debug/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find().limit(5);
    const bookingCount = await Booking.countDocuments();
    
    res.json({
      success: true,
      totalBookings: bookingCount,
      sampleBookings: bookings,
      schemaFields: Object.keys(bookingSchema.paths)
    });
  } catch (error) {
    console.error('Debug bookings error:', error);
    res.status(500).json({ success: false, message: 'Failed to get debug info', error: error.message });
  }
});

// Test booking creation (for debugging)
app.post('/api/test-booking', async (req, res) => {
  try {
    console.log('Test booking request:', req.body);
    
    // Create a test booking with minimal data
    const testBooking = new Booking({
      userId: new mongoose.Types.ObjectId(), // dummy user ID
      destinationId: new mongoose.Types.ObjectId(), // dummy destination ID
      destinationName: 'Test Destination',
      destinationLocation: 'Test Location',
      numberOfPeople: 2,
      startDate: new Date('2024-12-01'),
      endDate: new Date('2024-12-03'),
      numberOfNights: 2,
      specialRequests: 'Test booking',
      totalPrice: 2000,
      pricePerPersonPerNight: 1000
    });

    await testBooking.save();
    res.json({ success: true, message: 'Test booking created', data: testBooking });
  } catch (error) {
    console.error('Test booking error:', error);
    res.status(500).json({ success: false, message: 'Test booking failed', error: error.message });
  }
});

// Booking Routes

// Create new booking
app.post('/api/bookings', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ success: false, message: 'Access token required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }

    const { destinationId, destinationName, numberOfPeople, startDate, endDate, specialRequests, totalPrice } = req.body;

    console.log('Booking creation request:', {
      destinationId,
      destinationName,
      numberOfPeople,
      startDate,
      endDate,
      specialRequests,
      totalPrice
    });

    // Get destination details
    const destination = await Destination.findById(destinationId);
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }

    // Validate required fields
    if (!startDate || !endDate) {
      return res.status(400).json({ success: false, message: 'Start date and end date are required' });
    }

    // Calculate number of nights
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    // Validate date format
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({ success: false, message: 'Invalid date format' });
    }
    
    const numberOfNights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    if (numberOfNights < 1) {
      return res.status(400).json({ success: false, message: 'End date must be after start date' });
    }

    const booking = new Booking({
      userId: user._id,
      destinationId,
      bookingType: 'destination',
      destinationName,
      destinationLocation: destination.location,
      numberOfPeople,
      startDate: start,
      endDate: end,
      numberOfNights,
      specialRequests,
      totalPrice,
      pricePerPersonPerNight: destination.price
    });

    console.log('Creating booking with data:', {
      userId: user._id,
      destinationId,
      bookingType: 'destination',
      destinationName,
      destinationLocation: destination.location,
      numberOfPeople,
      startDate: start,
      endDate: end,
      numberOfNights,
      specialRequests,
      totalPrice,
      pricePerPersonPerNight: destination.price
    });

    await booking.save();

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: booking
    });
  } catch (error) {
    console.error('Create booking error:', error);
    console.error('Request body:', req.body);
    console.error('Error details:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to create booking',
      error: error.message
    });
  }
});

// Get user's bookings
app.get('/api/bookings/my-bookings', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ success: false, message: 'Access token required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }

    const bookings = await Booking.find({ userId: user._id }).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bookings'
    });
  }
});

// Update booking (user only)
app.put('/api/bookings/:id', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ success: false, message: 'Access token required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.userId.toString() !== user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this booking' });
    }

    if (booking.status !== 'pending') {
      return res.status(400).json({ success: false, message: 'Cannot update non-pending booking' });
    }

    const { numberOfPeople, startDate, endDate, specialRequests } = req.body;

    // Get destination for price calculation
    const destination = await Destination.findById(booking.destinationId);
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found' });
    }

    // Calculate number of nights
    const start = new Date(startDate);
    const end = new Date(endDate);
    const numberOfNights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    if (numberOfNights < 1) {
      return res.status(400).json({ success: false, message: 'End date must be after start date' });
    }

    booking.numberOfPeople = numberOfPeople;
    booking.startDate = start;
    booking.endDate = end;
    booking.numberOfNights = numberOfNights;
    booking.specialRequests = specialRequests;
    booking.totalPrice = destination.price * numberOfPeople * numberOfNights;
    booking.updatedAt = new Date();

    await booking.save();

    res.json({
      success: true,
      message: 'Booking updated successfully',
      data: booking
    });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update booking'
    });
  }
});

// Cancel booking (user only)
app.delete('/api/bookings/:id', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ success: false, message: 'Access token required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.userId.toString() !== user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this booking' });
    }

    booking.status = 'cancelled';
    booking.updatedAt = new Date();
    await booking.save();

    res.json({
      success: true,
      message: 'Booking cancelled successfully'
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cancel booking'
    });
  }
});

// Admin Routes for Bookings

// Get all bookings (admin only)
app.get('/api/admin/bookings', isAdmin, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('userId', 'firstName lastName email')
      .populate('destinationId', 'name location')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bookings'
    });
  }
});

// Update booking status (admin only)
app.put('/api/admin/bookings/:id/status', isAdmin, async (req, res) => {
  try {
    const { status, adminNotes } = req.body;

    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { 
        status, 
        adminNotes,
        updatedAt: new Date()
      },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    res.json({
      success: true,
      message: 'Booking status updated successfully',
      data: booking
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update booking status'
    });
  }
});

// Hotel Routes

// Get all hotels
app.get('/api/hotels', async (req, res) => {
  try {
    const hotels = await Hotel.find({ isActive: true }).sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: hotels
    });
  } catch (error) {
    console.error('Get hotels error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch hotels'
    });
  }
});

// Get hotel by ID with rooms
app.get('/api/hotels/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);
    if (!hotel || !hotel.isActive) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    const rooms = await Room.find({ hotelId: req.params.id, isActive: true });
    
    res.json({
      success: true,
      data: {
        hotel,
        rooms
      }
    });
  } catch (error) {
    console.error('Get hotel error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch hotel'
    });
  }
});

// Admin Hotel Routes

// Add hotel (admin only)
app.post('/api/admin/hotels', isAdmin, upload.single('image'), async (req, res) => {
  try {
    console.log('Hotel creation request received');
    console.log('Request body:', req.body);
    console.log('Request file:', req.file);
    
    const { name, description, location, address, rating, amenities } = req.body;
    
    if (!req.file) {
      console.log('No file uploaded');
      return res.status(400).json({ success: false, message: 'Hotel image is required' });
    }

    console.log('File uploaded successfully:', req.file.filename);
    const imageUrl = `/uploads/${req.file.filename}`;
    
    // Parse amenities safely
    let amenitiesArray = [];
    try {
      if (amenities) {
        amenitiesArray = JSON.parse(amenities);
        if (!Array.isArray(amenitiesArray)) {
          amenitiesArray = [];
        }
      }
    } catch (error) {
      console.log('Error parsing amenities, using empty array:', error.message);
      amenitiesArray = [];
    }
    
    const hotel = new Hotel({
      name,
      description,
      location,
      address,
      imageUrl,
      rating: rating || 0,
      amenities: amenitiesArray
    });

    console.log('Saving hotel:', hotel);
    await hotel.save();

    res.status(201).json({
      success: true,
      message: 'Hotel added successfully',
      data: hotel
    });
  } catch (error) {
    console.error('Add hotel error details:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Failed to add hotel',
      error: error.message
    });
  }
});

// Update hotel (admin only)
app.put('/api/admin/hotels/:id', isAdmin, upload.single('image'), async (req, res) => {
  try {
    const { name, description, location, address, rating, amenities } = req.body;
    
    const updateData = {
      name,
      description,
      location,
      address,
      rating: rating || 0,
      amenities: amenities ? JSON.parse(amenities) : [],
      updatedAt: new Date()
    };

    if (req.file) {
      updateData.imageUrl = `/uploads/${req.file.filename}`;
    }

    const hotel = await Hotel.findByIdAndUpdate(req.params.id, updateData, { new: true });
    
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    res.json({
      success: true,
      message: 'Hotel updated successfully',
      data: hotel
    });
  } catch (error) {
    console.error('Update hotel error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update hotel'
    });
  }
});

// Delete hotel (admin only)
app.delete('/api/admin/hotels/:id', isAdmin, async (req, res) => {
  try {
    const hotel = await Hotel.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    
    if (!hotel) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    // Also deactivate all rooms for this hotel
    await Room.updateMany({ hotelId: req.params.id }, { isActive: false });

    res.json({
      success: true,
      message: 'Hotel deleted successfully'
    });
  } catch (error) {
    console.error('Delete hotel error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete hotel'
    });
  }
});

// Get all hotels (admin)
app.get('/api/admin/hotels', isAdmin, async (req, res) => {
  try {
    const hotels = await Hotel.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: hotels
    });
  } catch (error) {
    console.error('Get all hotels error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch hotels'
    });
  }
});

// Room Routes

// Add room (admin only)
app.post('/api/admin/rooms', isAdmin, upload.single('image'), async (req, res) => {
  try {
    console.log('Room creation request received');
    console.log('Request body:', req.body);
    console.log('Request file:', req.file);
    
    const { hotelId, type, name, description, pricePerPersonPerNight, capacity, availableRooms, amenities } = req.body;
    
    if (!req.file) {
      console.log('No file uploaded');
      return res.status(400).json({ success: false, message: 'Room image is required' });
    }

    // Validate required fields
    if (!hotelId || !type || !name || !description || !pricePerPersonPerNight || !capacity || !availableRooms) {
      console.log('Missing required fields');
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required: hotelId, type, name, description, pricePerPersonPerNight, capacity, availableRooms' 
      });
    }

    // Validate hotelId exists
    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      console.log('Hotel not found:', hotelId);
      return res.status(400).json({ success: false, message: 'Hotel not found' });
    }

    console.log('File uploaded successfully:', req.file.filename);
    const imageUrl = `/uploads/${req.file.filename}`;
    
    // Parse amenities safely
    let amenitiesArray = [];
    try {
      if (amenities) {
        amenitiesArray = JSON.parse(amenities);
        if (!Array.isArray(amenitiesArray)) {
          amenitiesArray = [];
        }
      }
    } catch (error) {
      console.log('Error parsing amenities, using empty array:', error.message);
      amenitiesArray = [];
    }
    
    const room = new Room({
      hotelId,
      type,
      name,
      description,
      imageUrl,
      pricePerPersonPerNight: parseFloat(pricePerPersonPerNight),
      capacity: parseInt(capacity),
      availableRooms: parseInt(availableRooms),
      amenities: amenitiesArray
    });

    console.log('Saving room:', room);
    await room.save();

    res.status(201).json({
      success: true,
      message: 'Room added successfully',
      data: room
    });
  } catch (error) {
    console.error('Add room error details:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Failed to add room',
      error: error.message
    });
  }
});

// Update room (admin only)
app.put('/api/admin/rooms/:id', isAdmin, upload.single('image'), async (req, res) => {
  try {
    const { type, name, description, pricePerPersonPerNight, capacity, availableRooms, amenities } = req.body;
    
    const updateData = {
      type,
      name,
      description,
      pricePerPersonPerNight,
      capacity,
      availableRooms,
      amenities: amenities ? JSON.parse(amenities) : [],
      updatedAt: new Date()
    };

    if (req.file) {
      updateData.imageUrl = `/uploads/${req.file.filename}`;
    }

    const room = await Room.findByIdAndUpdate(req.params.id, updateData, { new: true });
    
    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found' });
    }

    res.json({
      success: true,
      message: 'Room updated successfully',
      data: room
    });
  } catch (error) {
    console.error('Update room error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update room'
    });
  }
});

// Delete room (admin only)
app.delete('/api/admin/rooms/:id', isAdmin, async (req, res) => {
  try {
    const room = await Room.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    
    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found' });
    }

    res.json({
      success: true,
      message: 'Room deleted successfully'
    });
  } catch (error) {
    console.error('Delete room error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete room'
    });
  }
});

// Get all rooms (admin)
app.get('/api/admin/rooms', isAdmin, async (req, res) => {
  try {
    const rooms = await Room.find()
      .populate('hotelId', 'name')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: rooms
    });
  } catch (error) {
    console.error('Get all rooms error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch rooms'
    });
  }
});

// Hotel Booking Routes

// Book hotel room
app.post('/api/bookings/hotel', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ success: false, message: 'Access token required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid token' });
    }

    const { hotelId, roomId, numberOfPeople, startDate, endDate, specialRequests } = req.body;

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) {
      return res.status(400).json({ success: false, message: 'Start date cannot be in the past' });
    }

    if (end <= start) {
      return res.status(400).json({ success: false, message: 'End date must be after start date' });
    }

    // Calculate number of nights
    const numberOfNights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    // Get hotel and room details
    const hotel = await Hotel.findById(hotelId);
    const room = await Room.findById(roomId);

    if (!hotel || !hotel.isActive) {
      return res.status(404).json({ success: false, message: 'Hotel not found' });
    }

    if (!room || !room.isActive || room.hotelId.toString() !== hotelId) {
      return res.status(404).json({ success: false, message: 'Room not found' });
    }

    if (room.availableRooms < 1) {
      return res.status(400).json({ success: false, message: 'No rooms available' });
    }

    if (numberOfPeople > room.capacity) {
      return res.status(400).json({ success: false, message: `Room capacity is ${room.capacity} people` });
    }

    // Calculate total price
    const totalPrice = room.pricePerPersonPerNight * numberOfPeople * numberOfNights;

    // Create booking
    const booking = new Booking({
      userId: user._id,
      hotelId,
      roomId,
      bookingType: 'hotel',
      hotelName: hotel.name,
      roomType: room.type,
      numberOfPeople,
      startDate: start,
      endDate: end,
      numberOfNights,
      specialRequests,
      totalPrice,
      pricePerPersonPerNight: room.pricePerPersonPerNight
    });

    await booking.save();

    // Update available rooms
    room.availableRooms -= 1;
    await room.save();

    res.status(201).json({
      success: true,
      message: 'Hotel booking created successfully',
      data: booking
    });
  } catch (error) {
    console.error('Hotel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create hotel booking'
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  
  // Handle Multer errors specifically
  if (error.code === 'LIMIT_UNEXPECTED_FILE') {
    console.error('Multer error - unexpected field:', error.field);
    return res.status(400).json({
      success: false,
      message: `Unexpected file field: ${error.field}. Expected field name: 'image'`
    });
  }
  
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      message: 'File size too large. Maximum size is 5MB.'
    });
  }
  
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: error.message
  });
});

// 404 handler - use a more specific pattern
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
}); 