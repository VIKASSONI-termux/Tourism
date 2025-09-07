# Hotel Booking Feature Documentation

## Overview
The hotel booking feature has been successfully added to the CG Tourism application. This feature allows users to browse hotels, view room details, and make hotel bookings after logging in.

## Features Implemented

### Backend Features

#### 1. Database Schemas
- **Hotel Schema**: Stores hotel information including name, description, location, address, image, rating, and amenities
- **Room Schema**: Stores room information including hotel reference, type (Standard/Gold/Platinum), name, description, image, price per person per night, capacity, available rooms, and amenities
- **Updated Booking Schema**: Now supports both destination and hotel bookings with a `bookingType` field

#### 2. API Endpoints

##### Hotel Management (Admin)
- `POST /api/admin/hotels` - Add new hotel with image upload
- `GET /api/admin/hotels` - Get all hotels (admin view)
- `PUT /api/admin/hotels/:id` - Update hotel
- `DELETE /api/admin/hotels/:id` - Delete hotel

##### Room Management (Admin)
- `POST /api/admin/rooms` - Add new room with image upload
- `GET /api/admin/rooms` - Get all rooms (admin view)
- `PUT /api/admin/rooms/:id` - Update room
- `DELETE /api/admin/rooms/:id` - Delete room

##### Hotel Display (Public)
- `GET /api/hotels` - Get all active hotels
- `GET /api/hotels/:id` - Get hotel details with rooms

##### Hotel Booking (User)
- `POST /api/bookings/hotel` - Create hotel booking (requires authentication)

### Frontend Features

#### 1. Hotel Pages
- **Hotels Page** (`/hotels`): Displays all available hotels with images, ratings, and amenities
- **Hotel Detail Page** (`/hotels/:id`): Shows hotel details and available rooms with booking functionality

#### 2. Admin Panel
- **Hotels Tab**: Manage hotels (add, edit, delete) with image upload
- **Rooms Tab**: Manage rooms (add, edit, delete) with image upload and hotel selection

#### 3. Updated Components
- **Header**: Added "Hotels" navigation link
- **MyBookings**: Updated to display both destination and hotel bookings with appropriate icons
- **App.jsx**: Added hotel routes

## Room Types
- **Standard**: Basic room with essential amenities
- **Gold**: Premium room with enhanced amenities
- **Platinum**: Luxury room with top-tier amenities

## Booking Process

### For Users:
1. Login to the application
2. Navigate to "Hotels" from the main menu
3. Browse available hotels
4. Click on a hotel to view details and available rooms
5. Select a room type and click "Book This Room"
6. Fill in booking details:
   - Number of people (max: room capacity)
   - Check-in and check-out dates
   - Special requests (optional)
7. Review booking summary and confirm
8. Booking is created and room availability is updated

### For Admins:
1. Login as admin
2. Access Admin Panel
3. Use "Hotels" tab to manage hotels:
   - Add new hotels with images
   - Edit existing hotels
   - Delete hotels
4. Use "Rooms" tab to manage rooms:
   - Add rooms to hotels
   - Set room types, prices, and capacity
   - Upload room images
   - Manage room availability

## Image Upload
- Hotel and room images are uploaded to the `/uploads` directory
- Images are served from `/uploads` endpoint
- File size limit: 5MB
- Supported formats: All image types

## Pricing Model
- Price is calculated per person per night
- Total price = Price per person per night × Number of people × Number of nights
- Room availability is automatically updated when bookings are made

## Security Features
- Hotel booking requires user authentication
- Admin operations require admin privileges
- Image upload validation and sanitization
- Booking validation (dates, capacity, availability)

## Database Relationships
- Hotels can have multiple rooms
- Rooms belong to a specific hotel
- Bookings can be either destination or hotel type
- Hotel bookings reference both hotel and room

## Testing
Use the provided `test-hotel-booking.js` script to test the API endpoints. The script includes:
- Hotel creation test
- Room creation test
- Hotel fetching test
- Hotel details fetching test
- Manual testing checklist

## Future Enhancements
- Room availability calendar
- Advanced search and filtering
- Hotel reviews and ratings
- Payment integration
- Booking confirmation emails
- Room cancellation policies
- Hotel location mapping

## File Structure
```
src/
├── pages/
│   ├── Hotels.jsx          # Hotels listing page
│   ├── Hotels.css          # Hotels page styles
│   ├── HotelDetail.jsx     # Hotel detail and booking page
│   ├── HotelDetail.css     # Hotel detail page styles
│   └── Admin.jsx           # Updated with hotel/room management
├── components/
│   └── Header.jsx          # Updated with Hotels link
└── App.jsx                 # Updated with hotel routes
```

## API Response Examples

### Hotel List Response
```json
{
  "success": true,
  "data": [
    {
      "_id": "hotel_id",
      "name": "Grand Chhattisgarh Hotel",
      "description": "Luxury hotel...",
      "location": "Raipur",
      "address": "123 Main Street...",
      "imageUrl": "/uploads/hotel-image.jpg",
      "rating": 4.5,
      "amenities": ["WiFi", "Pool", "Gym"],
      "isActive": true
    }
  ]
}
```

### Hotel Detail Response
```json
{
  "success": true,
  "data": {
    "hotel": {
      "_id": "hotel_id",
      "name": "Grand Chhattisgarh Hotel",
      // ... hotel details
    },
    "rooms": [
      {
        "_id": "room_id",
        "type": "Gold",
        "name": "Deluxe Gold Room",
        "pricePerPersonPerNight": 2500,
        "capacity": 4,
        "availableRooms": 10,
        // ... room details
      }
    ]
  }
}
```

## Installation and Setup
1. Ensure all dependencies are installed
2. Start the backend server: `npm start`
3. Start the frontend: `npm run dev`
4. Access the application and test the hotel booking feature

The hotel booking feature is now fully integrated into the CG Tourism application!
