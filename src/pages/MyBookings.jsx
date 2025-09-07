import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const MyBookings = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    checkUser();
    if (user) {
      fetchBookings();
    }
  }, [user]);

  const checkUser = () => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/login');
    }
  };

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/bookings/my-bookings', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(response.data.data);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
      if (error.response?.status === 401) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (booking) => {
    setSelectedBooking(booking);
    setEditForm({
      numberOfPeople: booking.numberOfPeople,
      startDate: booking.startDate.split('T')[0],
      endDate: booking.endDate.split('T')[0],
      specialRequests: booking.specialRequests
    });
    setShowEditModal(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `http://localhost:5000/api/bookings/${selectedBooking._id}`,
        editForm,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage('Booking updated successfully!');
      setShowEditModal(false);
      setSelectedBooking(null);
      setEditForm({});
      fetchBookings();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to update booking');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/bookings/${bookingId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage('Booking cancelled successfully!');
      fetchBookings();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'pending': { class: 'bg-warning text-dark', icon: 'fas fa-clock' },
      'approved': { class: 'bg-success', icon: 'fas fa-check-circle' },
      'rejected': { class: 'bg-danger', icon: 'fas fa-times-circle' },
      'cancelled': { class: 'bg-secondary', icon: 'fas fa-ban' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`badge ${config.class}`}>
        <i className={`${config.icon} me-1`}></i>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <h2 className="fw-bold text-primary">
            <i className="fas fa-calendar-check me-3"></i>
            My Bookings
          </h2>
          <p className="text-muted">Manage and track your travel bookings</p>
        </div>
      </div>

      {/* Message Alert */}
      {message && (
        <div className="alert alert-info alert-dismissible fade show" role="alert">
          {message}
          <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
        </div>
      )}

      {/* Bookings List */}
      <div className="row">
        {bookings.map((booking) => (
          <div key={booking._id} className="col-12 mb-4">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-2">
                    <div className="d-flex align-items-center mb-2">
                      {booking.bookingType === 'hotel' ? (
                        <i className="fas fa-bed text-primary me-2"></i>
                      ) : (
                        <i className="fas fa-map-marker-alt text-primary me-2"></i>
                      )}
                      <span className="badge bg-secondary me-2">
                        {booking.bookingType === 'hotel' ? 'Hotel' : 'Destination'}
                      </span>
                    </div>
                    <h5 className="card-title fw-bold">
                      {booking.bookingType === 'hotel' ? booking.hotelName : booking.destinationName}
                    </h5>
                    <p className="text-muted mb-0">
                      {booking.bookingType === 'hotel' ? (
                        <>
                          <i className="fas fa-bed me-2"></i>
                          {booking.roomType} Room
                        </>
                      ) : (
                        <>
                          <i className="fas fa-map-marker-alt me-2"></i>
                          {booking.destinationLocation}
                        </>
                      )}
                    </p>
                  </div>
                  
                  <div className="col-md-1">
                    <div className="text-center">
                      <div className="fw-bold text-primary">{booking.numberOfPeople}</div>
                      <small className="text-muted">People</small>
                    </div>
                  </div>
                  
                  <div className="col-md-3">
                    <div className="text-center">
                      <div className="fw-bold">{formatDate(booking.startDate)}</div>
                      <small className="text-muted">Start Date</small>
                    </div>
                  </div>
                  
                  <div className="col-md-2">
                    <div className="text-center">
                      <div className="fw-bold">{formatDate(booking.endDate)}</div>
                      <small className="text-muted">End Date</small>
                    </div>
                  </div>
                  
                  <div className="col-md-1">
                    <div className="text-center">
                      <div className="fw-bold text-info">{booking.numberOfNights}</div>
                      <small className="text-muted">Nights</small>
                    </div>
                  </div>
                  
                  <div className="col-md-2">
                    <div className="text-center">
                      <div className="fw-bold text-success">{formatPrice(booking.totalPrice)}</div>
                      <small className="text-muted">Total Price</small>
                    </div>
                  </div>
                  
                  <div className="col-md-2">
                    <div className="text-center">
                      {getStatusBadge(booking.status)}
                    </div>
                  </div>
                  
                  <div className="col-md-1">
                    <div className="dropdown">
                      <button 
                        className="btn btn-outline-secondary btn-sm dropdown-toggle" 
                        type="button" 
                        data-bs-toggle="dropdown"
                      >
                        <i className="fas fa-ellipsis-v"></i>
                      </button>
                      <ul className="dropdown-menu">
                        {booking.status === 'pending' && (
                          <>
                            <li>
                              <button 
                                className="dropdown-item" 
                                onClick={() => handleEditClick(booking)}
                              >
                                <i className="fas fa-edit me-2"></i>Edit
                              </button>
                            </li>
                            <li>
                              <button 
                                className="dropdown-item text-danger" 
                                onClick={() => handleCancelBooking(booking._id)}
                              >
                                <i className="fas fa-times me-2"></i>Cancel
                              </button>
                            </li>
                          </>
                        )}
                        <li>
                          <button className="dropdown-item">
                            <i className="fas fa-eye me-2"></i>View Details
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                {booking.specialRequests && (
                  <div className="row mt-3">
                    <div className="col-12">
                      <div className="alert alert-light">
                        <strong>Special Requests:</strong> {booking.specialRequests}
                      </div>
                    </div>
                  </div>
                )}
                
                {booking.adminNotes && (
                  <div className="row mt-2">
                    <div className="col-12">
                      <div className="alert alert-info">
                        <strong>Admin Notes:</strong> {booking.adminNotes}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {bookings.length === 0 && (
        <div className="text-center py-5">
          <i className="fas fa-calendar-times fa-3x text-muted mb-3"></i>
          <h4 className="text-muted">No bookings found</h4>
          <p className="text-muted">Start exploring destinations and hotels to make your first booking!</p>
          <div className="d-flex justify-content-center gap-3">
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/destinations')}
            >
              <i className="fas fa-map-marked-alt me-2"></i>
              Explore Destinations
            </button>
            <button 
              className="btn btn-outline-primary"
              onClick={() => navigate('/hotels')}
            >
              <i className="fas fa-bed me-2"></i>
              Browse Hotels
            </button>
          </div>
        </div>
      )}

      {/* Edit Booking Modal */}
      {showEditModal && selectedBooking && (
        <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">
                  <i className="fas fa-edit me-2"></i>
                  Edit Booking
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  onClick={() => setShowEditModal(false)}
                ></button>
              </div>
              
              <div className="modal-body">
                <form onSubmit={handleEditSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Number of People *</label>
                      <input
                        type="number"
                        className="form-control"
                        min="1"
                        max="20"
                        value={editForm.numberOfPeople}
                        onChange={(e) => setEditForm({
                          ...editForm,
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
                        value={editForm.startDate}
                        onChange={(e) => setEditForm({
                          ...editForm,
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
                        value={editForm.endDate}
                        onChange={(e) => setEditForm({
                          ...editForm,
                          endDate: e.target.value
                        })}
                        min={editForm.startDate || new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Number of Nights</label>
                      <input
                        type="text"
                        className="form-control"
                        value={(() => {
                          if (editForm.startDate && editForm.endDate) {
                            const start = new Date(editForm.startDate);
                            const end = new Date(editForm.endDate);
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
                      value={editForm.specialRequests}
                      onChange={(e) => setEditForm({
                        ...editForm,
                        specialRequests: e.target.value
                      })}
                    ></textarea>
                  </div>

                  <div className="alert alert-info">
                    <strong>Updated Total Price:</strong> {(() => {
                      if (editForm.startDate && editForm.endDate) {
                        const start = new Date(editForm.startDate);
                        const end = new Date(editForm.endDate);
                        const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
                        if (nights > 0) {
                          return formatPrice(selectedBooking.pricePerPersonPerNight * parseInt(editForm.numberOfPeople) * nights);
                        }
                      }
                      return formatPrice(selectedBooking.pricePerPersonPerNight * parseInt(editForm.numberOfPeople));
                    })()}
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
                          Updating...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-save me-2"></i>
                          Update Booking
                        </>
                      )}
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-secondary"
                      onClick={() => setShowEditModal(false)}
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
      {showEditModal && (
        <div className="modal-backdrop fade show"></div>
      )}
    </div>
  );
};

export default MyBookings; 