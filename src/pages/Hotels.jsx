import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Hotels.css';

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/hotels');
      const data = await response.json();
      
      if (data.success) {
        setHotels(data.data);
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError('Failed to fetch hotels');
    } finally {
      setLoading(false);
    }
  };

  const handleHotelClick = (hotelId) => {
    navigate(`/hotels/${hotelId}`);
  };

  if (loading) {
    return (
      <div className="hotels-container">
        <div className="loading">Loading hotels...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="hotels-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="hotels-container">
      <div className="hotels-header">
        <h1>Our Hotels</h1>
        <p>Discover comfortable accommodations across Chhattisgarh</p>
      </div>
      
      <div className="hotels-grid">
        {hotels.map((hotel) => (
          <div key={hotel._id} className="hotel-card" onClick={() => handleHotelClick(hotel._id)}>
            <div className="hotel-image">
              <img src={`http://localhost:5000${hotel.imageUrl}`} alt={hotel.name} />
              <div className="hotel-rating">
                <span>★ {hotel.rating}</span>
              </div>
            </div>
            <div className="hotel-info">
              <h3>{hotel.name}</h3>
              <p className="hotel-location">{hotel.location}</p>
              <p className="hotel-description">{hotel.description}</p>
              <div className="hotel-amenities">
                {hotel.amenities.slice(0, 3).map((amenity, index) => (
                  <span key={index} className="amenity-tag">{amenity}</span>
                ))}
                {hotel.amenities.length > 3 && (
                  <span className="amenity-tag">+{hotel.amenities.length - 3} more</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {hotels.length === 0 && (
        <div className="no-hotels">
          <p>No hotels available at the moment.</p>
        </div>
      )}
    </div>
  );
};

export default Hotels;
