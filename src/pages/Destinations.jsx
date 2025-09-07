import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Destinations = () => {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    numberOfPeople: 1,
    startDate: '',
    endDate: '',
    specialRequests: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchDestinations();
    checkUser();
  }, []);

  const checkUser = () => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  };

  const fetchDestinations = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/content/home');
      setDestinations(response.data.data.destinations || []);
    } catch (error) {
      console.error('Failed to fetch destinations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingClick = (destination) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSelectedDestination(destination);
    setShowBookingModal(true);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate form fields
      if (!bookingForm.startDate || !bookingForm.endDate) {
        setMessage('Please select both start and end dates');
        setLoading(false);
        return;
      }

      if (!bookingForm.numberOfPeople || bookingForm.numberOfPeople < 1) {
        setMessage('Please select number of people (minimum 1)');
        setLoading(false);
        return;
      }

      // Calculate number of nights
      const start = new Date(bookingForm.startDate);
      const end = new Date(bookingForm.endDate);
      const numberOfNights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

      if (numberOfNights < 1) {
        setMessage('End date must be after start date');
        setLoading(false);
        return;
      }

      const token = localStorage.getItem('token');
      const bookingData = {
        destinationId: selectedDestination._id,
        destinationName: selectedDestination.name,
        numberOfPeople: parseInt(bookingForm.numberOfPeople),
        startDate: bookingForm.startDate,
        endDate: bookingForm.endDate,
        specialRequests: bookingForm.specialRequests,
        totalPrice: selectedDestination.price * parseInt(bookingForm.numberOfPeople) * numberOfNights
      };

      console.log('Sending booking data:', bookingData);

      const response = await axios.post('http://localhost:5000/api/bookings', bookingData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage('Booking submitted successfully! We will review and confirm your booking.');
      setShowBookingModal(false);
      setBookingForm({
        numberOfPeople: 1,
        startDate: '',
        endDate: '',
        specialRequests: ''
      });
      setSelectedDestination(null);
    } catch (error) {
      console.error('Booking submission error:', error);
      console.error('Error response:', error.response?.data);
      setMessage(error.response?.data?.message || error.response?.data?.error || 'Failed to submit booking');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(price);
  };

  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return '';
    if (imageUrl.startsWith('http')) return imageUrl;
    if (imageUrl.startsWith('/')) return imageUrl;
    return `http://localhost:5000${imageUrl}`;
  };

  if (loading) {
    return (
      <div className="container mt-5 pt-5">
        <div className="d-flex justify-content-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5 pt-5">
      {/* Hero Section */}
      <div className="row mb-5">
        <div className="col-12 text-center">
          <h1 className="display-4 fw-bold text-primary mb-3">
            <i className="fas fa-map-marked-alt me-3"></i>
            Explore Chhattisgarh
          </h1>
          <p className="lead text-muted">
            Discover the hidden gems of Central India with our curated collection of amazing destinations
          </p>
        </div>
      </div>

      {/* Message Alert */}
      {message && (
        <div className="alert alert-info alert-dismissible fade show" role="alert">
          {message}
          <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
        </div>
      )}

      {/* Destinations Grid */}
      <div className="row g-4">
        {destinations.map((destination) => (
          <div key={destination._id} className="col-md-6 col-lg-4">
            <div className="card h-100 shadow-lg border-0">
              <div className="position-relative">
                <img 
                  src={getImageUrl(destination.imageUrl)} 
                  className="card-img-top" 
                  alt={destination.name}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="position-absolute top-0 end-0 m-2">
                  <span className="badge bg-primary fs-6">
                    {formatPrice(destination.price)}/person/night
                  </span>
                </div>
                <div className="position-absolute bottom-0 start-0 m-2">
                  <span className="badge bg-warning text-dark">
                    <i className="fas fa-star me-1"></i>
                    {destination.rating}/5
                  </span>
                </div>
              </div>
              
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{destination.name}</h5>
                <p className="card-text text-muted mb-2">
                  <i className="fas fa-map-marker-alt me-2 text-primary"></i>
                  {destination.location}
                </p>
                <p className="card-text flex-grow-1">{destination.description}</p>
                
                <div className="mt-auto">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="text-primary fw-bold fs-5">
                      {formatPrice(destination.price)}
                    </span>
                    <span className="text-muted">per person per night</span>
                  </div>
                  
                  <button 
                    className="btn btn-primary w-100"
                    onClick={() => handleBookingClick(destination)}
                  >
                    <i className="fas fa-calendar-check me-2"></i>
                    {user ? 'Book Now' : 'Login to Book'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {destinations.length === 0 && (
        <div className="text-center py-5">
          <i className="fas fa-map fa-3x text-muted mb-3"></i>
          <h4 className="text-muted">No destinations available</h4>
          <p className="text-muted">Check back later for amazing destinations!</p>
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && selectedDestination && (
        <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">
                  <i className="fas fa-calendar-check me-2"></i>
                  Book Your Trip
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  onClick={() => setShowBookingModal(false)}
                ></button>
              </div>
              
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <img 
                      src={getImageUrl(selectedDestination.imageUrl)} 
                      className="img-fluid rounded" 
                      alt={selectedDestination.name}
                    />
                  </div>
                  <div className="col-md-6">
                    <h5>{selectedDestination.name}</h5>
                    <p className="text-muted">
                      <i className="fas fa-map-marker-alt me-2"></i>
                      {selectedDestination.location}
                    </p>
                    <p>{selectedDestination.description}</p>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="text-primary fw-bold fs-5">
                        {formatPrice(selectedDestination.price)}
                      </span>
                      <span className="text-muted">per person per night</span>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleBookingSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Number of People *</label>
                      <input
                        type="number"
                        className="form-control"
                        min="1"
                        max="20"
                        value={bookingForm.numberOfPeople}
                        onChange={(e) => setBookingForm({
                          ...bookingForm,
                          numberOfPeople: e.target.value
                        })}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Start Date *</label>
                      <input
                        type="date"
                        className="form-control"
                        value={bookingForm.startDate}
                        onChange={(e) => setBookingForm({
                          ...bookingForm,
                          startDate: e.target.value
                        })}
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">End Date *</label>
                      <input
                        type="date"
                        className="form-control"
                        value={bookingForm.endDate}
                        onChange={(e) => setBookingForm({
                          ...bookingForm,
                          endDate: e.target.value
                        })}
                        min={bookingForm.startDate || new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Number of Nights</label>
                      <input
                        type="text"
                        className="form-control"
                        value={(() => {
                          if (bookingForm.startDate && bookingForm.endDate) {
                            const start = new Date(bookingForm.startDate);
                            const end = new Date(bookingForm.endDate);
                            const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
                            return nights > 0 ? nights : '';
                          }
                          return '';
                        })()}
                        readOnly
                        placeholder="Calculated automatically"
                      />
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Special Requests</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Any special requirements or requests..."
                      value={bookingForm.specialRequests}
                      onChange={(e) => setBookingForm({
                        ...bookingForm,
                        specialRequests: e.target.value
                      })}
                    ></textarea>
                  </div>

                  <div className="alert alert-info">
                    <strong>Total Price:</strong> {(() => {
                      if (bookingForm.startDate && bookingForm.endDate) {
                        const start = new Date(bookingForm.startDate);
                        const end = new Date(bookingForm.endDate);
                        const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
                        if (nights > 0) {
                          return formatPrice(selectedDestination.price * parseInt(bookingForm.numberOfPeople) * nights);
                        }
                      }
                      return formatPrice(selectedDestination.price * parseInt(bookingForm.numberOfPeople));
                    })()}
                    <br />
                    <small className="text-muted">
                      * Price includes basic package. Additional services may incur extra charges.
                    </small>
                  </div>

                  <div className="d-flex gap-2">
                    <button 
                      type="submit" 
                      className="btn btn-primary flex-grow-1"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Processing...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-check me-2"></i>
                          Confirm Booking
                        </>
                      )}
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-secondary"
                      onClick={() => setShowBookingModal(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Backdrop */}
      {showBookingModal && (
        <div className="modal-backdrop fade show"></div>
      )}
    </div>
  );
};

export default Destinations; 