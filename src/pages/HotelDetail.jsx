import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './HotelDetail.css';

const HotelDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingData, setBookingData] = useState({
    numberOfPeople: 1,
    startDate: '',
    endDate: '',
    specialRequests: ''
  });
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    fetchHotelDetails();
  }, [id]);

  const fetchHotelDetails = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/hotels/${id}`);
      const data = await response.json();
      
      if (data.success) {
        setHotel(data.data.hotel);
        setRooms(data.data.rooms);
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError('Failed to fetch hotel details');
    } finally {
      setLoading(false);
    }
  };

  const handleRoomSelect = (room) => {
    setSelectedRoom(room);
    setShowBookingForm(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateNights = () => {
    if (!bookingData.startDate || !bookingData.endDate) return 0;
    const start = new Date(bookingData.startDate);
    const end = new Date(bookingData.endDate);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  const calculateTotalPrice = () => {
    if (!selectedRoom || !bookingData.startDate || !bookingData.endDate) return 0;
    const nights = calculateNights();
    return selectedRoom.pricePerPersonPerNight * bookingData.numberOfPeople * nights;
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    
    if (!localStorage.getItem('token')) {
      alert('Please login to book a hotel');
      navigate('/login');
      return;
    }

    setBookingLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/bookings/hotel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          hotelId: hotel._id,
          roomId: selectedRoom._id,
          numberOfPeople: parseInt(bookingData.numberOfPeople),
          startDate: bookingData.startDate,
          endDate: bookingData.endDate,
          specialRequests: bookingData.specialRequests
        })
      });

      const data = await response.json();

      if (data.success) {
        alert('Booking created successfully!');
        navigate('/my-bookings');
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert('Failed to create booking');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="hotel-detail-container">
        <div className="loading">Loading hotel details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="hotel-detail-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="hotel-detail-container">
        <div className="error">Hotel not found</div>
      </div>
    );
  }

  return (
    <div className="hotel-detail-container">
      <div className="hotel-header">
        <div className="hotel-image-large">
          <img src={`http://localhost:5000${hotel.imageUrl}`} alt={hotel.name} />
          <div className="hotel-rating-large">
            <span>★ {hotel.rating}</span>
          </div>
        </div>
        <div className="hotel-info-large">
          <h1>{hotel.name}</h1>
          <p className="hotel-location-large">{hotel.location}</p>
          <p className="hotel-address">{hotel.address}</p>
          <p className="hotel-description-large">{hotel.description}</p>
          <div className="hotel-amenities-large">
            {hotel.amenities.map((amenity, index) => (
              <span key={index} className="amenity-tag-large">{amenity}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="rooms-section">
        <h2>Available Rooms</h2>
        <div className="rooms-grid">
          {rooms.map((room) => (
            <div key={room._id} className="room-card">
              <div className="room-image">
                <img src={`http://localhost:5000${room.imageUrl}`} alt={room.name} />
                <div className="room-type-badge">{room.type}</div>
              </div>
              <div className="room-info">
                <h3>{room.name}</h3>
                <p className="room-description">{room.description}</p>
                <div className="room-details">
                  <span>Capacity: {room.capacity} people</span>
                  <span>Available: {room.availableRooms} rooms</span>
                  <span className="room-price">₹{room.pricePerPersonPerNight}/person/night</span>
                </div>
                <div className="room-amenities">
                  {room.amenities.map((amenity, index) => (
                    <span key={index} className="room-amenity">{amenity}</span>
                  ))}
                </div>
                <button 
                  className="book-room-btn"
                  onClick={() => handleRoomSelect(room)}
                  disabled={room.availableRooms === 0}
                >
                  {room.availableRooms === 0 ? 'No Rooms Available' : 'Book This Room'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showBookingForm && selectedRoom && (
        <div className="booking-modal">
          <div className="booking-form-container">
            <div className="booking-form-header">
              <h3>Book {selectedRoom.name}</h3>
              <button 
                className="close-btn"
                onClick={() => setShowBookingForm(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleBooking} className="booking-form">
              <div className="form-group">
                <label>Number of People:</label>
                <input
                  type="number"
                  name="numberOfPeople"
                  value={bookingData.numberOfPeople}
                  onChange={handleInputChange}
                  min="1"
                  max={selectedRoom.capacity}
                  required
                />
                <small>Max capacity: {selectedRoom.capacity} people</small>
              </div>
              
              <div className="form-group">
                <label>Check-in Date:</label>
                <input
                  type="date"
                  name="startDate"
                  value={bookingData.startDate}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Check-out Date:</label>
                <input
                  type="date"
                  name="endDate"
                  value={bookingData.endDate}
                  onChange={handleInputChange}
                  min={bookingData.startDate || new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Special Requests (Optional):</label>
                <textarea
                  name="specialRequests"
                  value={bookingData.specialRequests}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Any special requests or requirements..."
                />
              </div>
              
              <div className="booking-summary">
                <h4>Booking Summary</h4>
                <div className="summary-item">
                  <span>Room:</span>
                  <span>{selectedRoom.name} ({selectedRoom.type})</span>
                </div>
                <div className="summary-item">
                  <span>People:</span>
                  <span>{bookingData.numberOfPeople}</span>
                </div>
                <div className="summary-item">
                  <span>Nights:</span>
                  <span>{calculateNights()}</span>
                </div>
                <div className="summary-item total">
                  <span>Total Price:</span>
                  <span>₹{calculateTotalPrice()}</span>
                </div>
              </div>
              
              <button 
                type="submit" 
                className="confirm-booking-btn"
                disabled={bookingLoading}
              >
                {bookingLoading ? 'Creating Booking...' : 'Confirm Booking'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HotelDetail;
