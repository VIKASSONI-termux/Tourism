import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Admin = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');
  const [content, setContent] = useState({
    homeContent: {},
    carousels: [],
    features: [],
    destinations: [],
    hotels: [],
    rooms: []
  });
  const [contacts, setContacts] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [bookingFilter, setBookingFilter] = useState('all'); // all, destination, hotel
  const [bookingStatusFilter, setBookingStatusFilter] = useState('all'); // all, pending, approved, rejected, cancelled

  useEffect(() => {
    fetchContent();
    fetchContacts();
    fetchBookings();
    fetchHotels();
    fetchRooms();
  }, []);

  const fetchContent = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/admin/content', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setContent(response.data.data);
    } catch (error) {
      if (error.response?.status === 401) {
        navigate('/login');
      } else {
        setMessage('Failed to load content');
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchContacts = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/admin/contacts', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setContacts(response.data.data);
    } catch (error) {
      console.error('Failed to fetch contacts:', error);
    }
  };

  const handleMarkAsRead = async (contactId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/admin/contacts/${contactId}/read`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchContacts();
      setMessage('Message marked as read');
    } catch (error) {
      setMessage('Failed to mark message as read');
    }
  };

  const handleDeleteContact = async (contactId) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/admin/contacts/${contactId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchContacts();
      setMessage('Message deleted successfully');
    } catch (error) {
      setMessage('Failed to delete message');
    }
  };

  const handleSubmit = async (e, type) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      if (type === 'hotels' || type === 'rooms') {
        // Handle hotel and room submissions with image files
        const formDataToSend = new FormData();
        
        // Add all form data
        Object.keys(formData).forEach(key => {
          if (key === 'amenities' && Array.isArray(formData[key])) {
            formDataToSend.append(key, JSON.stringify(formData[key]));
          } else if (key !== 'imageUrl' && key !== 'image' && key !== 'imageFile') {
            formDataToSend.append(key, formData[key]);
          }
        });

        // Add image file if it exists
        if (formData.imageFile) {
          formDataToSend.append('image', formData.imageFile);
        }

        // Don't set Content-Type manually for FormData - it will be set automatically
        // headers['Content-Type'] = 'multipart/form-data';

        if (editingItem) {
          await axios.put(`http://localhost:5000/api/admin/${type}/${editingItem._id}`, formDataToSend, { headers });
          setMessage(`${type.slice(0, -1)} updated successfully`);
        } else {
          await axios.post(`http://localhost:5000/api/admin/${type}`, formDataToSend, { headers });
          setMessage(`${type.slice(0, -1)} created successfully`);
        }
      } else {
        // Handle other submissions (destinations, etc.)
        if (editingItem) {
          await axios.put(`http://localhost:5000/api/admin/${type}/${editingItem._id}`, formData, { headers });
          setMessage(`${type.slice(0, -1)} updated successfully`);
        } else {
          await axios.post(`http://localhost:5000/api/admin/${type}`, formData, { headers });
          setMessage(`${type.slice(0, -1)} created successfully`);
        }
      }

      setEditingItem(null);
      setFormData({});
      setShowForm(false);
      
      // Refresh appropriate data
      if (type === 'hotels') {
        fetchHotels();
      } else if (type === 'rooms') {
        fetchRooms();
      } else {
        fetchContent();
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, type) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/admin/${type}/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage(`${type.slice(0, -1)} deleted successfully`);
      fetchContent();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Delete failed');
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingItem(null);
    setFormData({});
    setShowForm(false);
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setFormData({});
    setShowForm(true);
  };

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/admin/bookings', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(response.data.data);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    }
  };

  const fetchHotels = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/admin/hotels', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setHotels(response.data.data);
    } catch (error) {
      console.error('Failed to fetch hotels:', error);
    }
  };

  const fetchRooms = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/admin/rooms', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRooms(response.data.data);
    } catch (error) {
      console.error('Failed to fetch rooms:', error);
    }
  };

  const handleBookingStatusUpdate = async (bookingId, status, adminNotes = '') => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/admin/bookings/${bookingId}/status`, {
        status,
        adminNotes
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchBookings();
      setMessage(`Booking ${status} successfully`);
    } catch (error) {
      setMessage('Failed to update booking status');
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // For hotels and rooms, store the file directly
    if (activeTab === 'hotels' || activeTab === 'rooms') {
      setFormData(prev => ({ ...prev, imageFile: file }));
      setMessage('Image selected successfully');
      return;
    }

    // For other content types, upload immediately
    const formData = new FormData();
    formData.append('image', file);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:5000/api/upload/image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });
      setFormData(prev => ({ ...prev, imageUrl: response.data.data.url }));
      setMessage('Image uploaded successfully');
    } catch (error) {
      setMessage('Failed to upload image');
      console.error(error);
    }
  };

  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return '';
    if (imageUrl.startsWith('http')) return imageUrl;
    if (imageUrl.startsWith('/')) return imageUrl;
    return `http://localhost:5000${imageUrl}`;
  };

  // Filter bookings based on type and status
  const getFilteredBookings = () => {
    return bookings.filter(booking => {
      const typeMatch = bookingFilter === 'all' || booking.bookingType === bookingFilter;
      const statusMatch = bookingStatusFilter === 'all' || booking.status === bookingStatusFilter;
      return typeMatch && statusMatch;
    });
  };

  if (loading) {
    return (
      <div className="container-fluid bg-light min-vh-100 py-5">
        <div className="d-flex justify-content-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid bg-light min-vh-100 py-5">
      <div className="row">
        <div className="col-12">
          <div className="card shadow-lg">
            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">
                <i className="fas fa-cog me-2"></i>
                Admin Panel
              </h3>
            </div>
            
            <div className="card-body p-0">
              {message && (
                <div className="alert alert-info alert-dismissible fade show m-3" role="alert">
                  {message}
                  <button type="button" className="btn-close" onClick={() => setMessage('')}></button>
                </div>
              )}

              {/* Navigation Tabs */}
              <ul className="nav nav-tabs" role="tablist">
                <li className="nav-item">
                  <button 
                    className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
                    onClick={() => setActiveTab('home')}
                  >
                    <i className="fas fa-home me-2"></i>Home Content
                  </button>
                </li>
                <li className="nav-item">
                  <button 
                    className={`nav-link ${activeTab === 'carousels' ? 'active' : ''}`}
                    onClick={() => setActiveTab('carousels')}
                  >
                    <i className="fas fa-images me-2"></i>Carousel
                  </button>
                </li>
                <li className="nav-item">
                  <button 
                    className={`nav-link ${activeTab === 'features' ? 'active' : ''}`}
                    onClick={() => setActiveTab('features')}
                  >
                    <i className="fas fa-star me-2"></i>Features
                  </button>
                </li>
                <li className="nav-item">
                  <button 
                    className={`nav-link ${activeTab === 'destinations' ? 'active' : ''}`}
                    onClick={() => setActiveTab('destinations')}
                  >
                    <i className="fas fa-map-marker-alt me-2"></i>Destinations
                  </button>
                </li>
                <li className="nav-item">
                  <button 
                    className={`nav-link ${activeTab === 'contacts' ? 'active' : ''}`}
                    onClick={() => setActiveTab('contacts')}
                  >
                    <i className="fas fa-envelope me-2"></i>Contact Messages
                  </button>
                </li>
                <li className="nav-item">
                  <button 
                    className={`nav-link ${activeTab === 'bookings' ? 'active' : ''}`}
                    onClick={() => setActiveTab('bookings')}
                  >
                    <i className="fas fa-calendar-check me-2"></i>Bookings
                  </button>
                </li>
                <li className="nav-item">
                  <button 
                    className={`nav-link ${activeTab === 'hotels' ? 'active' : ''}`}
                    onClick={() => setActiveTab('hotels')}
                  >
                    <i className="fas fa-bed me-2"></i>Hotels
                  </button>
                </li>
                <li className="nav-item">
                  <button 
                    className={`nav-link ${activeTab === 'rooms' ? 'active' : ''}`}
                    onClick={() => setActiveTab('rooms')}
                  >
                    <i className="fas fa-door-open me-2"></i>Rooms
                  </button>
                </li>
              </ul>

              <div className="tab-content p-4">
                {/* Home Content Tab */}
                {activeTab === 'home' && (
                  <div className="tab-pane fade show active">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4>Home Page Content</h4>
                    </div>
                    
                    <form onSubmit={(e) => handleSubmit(e, 'content/home')}>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Hero Title</label>
                          <input
                            type="text"
                            className="form-control"
                            value={formData.heroTitle || content.homeContent?.heroTitle || ''}
                            onChange={(e) => setFormData({...formData, heroTitle: e.target.value})}
                            required
                          />
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Hero Subtitle</label>
                          <input
                            type="text"
                            className="form-control"
                            value={formData.heroSubtitle || content.homeContent?.heroSubtitle || ''}
                            onChange={(e) => setFormData({...formData, heroSubtitle: e.target.value})}
                            required
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Welcome Title</label>
                          <input
                            type="text"
                            className="form-control"
                            value={formData.welcomeTitle || content.homeContent?.welcomeTitle || ''}
                            onChange={(e) => setFormData({...formData, welcomeTitle: e.target.value})}
                            required
                          />
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label">CTA Title</label>
                          <input
                            type="text"
                            className="form-control"
                            value={formData.ctaTitle || content.homeContent?.ctaTitle || ''}
                            onChange={(e) => setFormData({...formData, ctaTitle: e.target.value})}
                            required
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Welcome Description</label>
                        <textarea
                          className="form-control"
                          rows="3"
                          value={formData.welcomeDescription || content.homeContent?.welcomeDescription || ''}
                          onChange={(e) => setFormData({...formData, welcomeDescription: e.target.value})}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">CTA Description</label>
                        <textarea
                          className="form-control"
                          rows="3"
                          value={formData.ctaDescription || content.homeContent?.ctaDescription || ''}
                          onChange={(e) => setFormData({...formData, ctaDescription: e.target.value})}
                          required
                        />
                      </div>
                      <button type="submit" className="btn btn-primary">
                        {loading ? 'Saving...' : 'Save Changes'}
                      </button>
                    </form>
                  </div>
                )}

                {/* Carousel Tab */}
                {activeTab === 'carousels' && (
                  <div className="tab-pane fade show active">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4>Carousel Management</h4>
                      <button 
                        className="btn btn-success"
                        onClick={handleAddNew}
                      >
                        <i className="fas fa-plus me-2"></i>Add New
                      </button>
                    </div>
                    
                    {showForm && (
                      <div className="card mb-4">
                        <div className="card-header">
                          <h5>{editingItem ? 'Edit Carousel Item' : 'Add New Carousel Item'}</h5>
                        </div>
                        <div className="card-body">
                          <form onSubmit={(e) => handleSubmit(e, 'carousels')}>
                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Title</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  value={formData.title || ''}
                                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                                  required
                                />
                              </div>
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Image</label>
                                <input
                                  type="file"
                                  className="form-control"
                                  accept="image/*"
                                  onChange={handleImageUpload}
                                />
                                {formData.imageUrl && (
                                  <div className="mt-2">
                                    <img 
                                      src={getImageUrl(formData.imageUrl)} 
                                      alt="Preview" 
                                      style={{width: '100px', height: '60px', objectFit: 'cover'}}
                                      className="border rounded"
                                      onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display = 'block';
                                      }}
                                    />
                                    <span style={{display: 'none', fontSize: '10px'}}>Preview not available</span>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Alt Text</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  value={formData.altText || ''}
                                  onChange={(e) => setFormData({...formData, altText: e.target.value})}
                                  required
                                />
                              </div>
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Order</label>
                                <input
                                  type="number"
                                  className="form-control"
                                  value={formData.order || 0}
                                  onChange={(e) => setFormData({...formData, order: parseInt(e.target.value)})}
                                />
                              </div>
                            </div>
                            <div className="mb-3">
                              <label className="form-label">Description</label>
                              <textarea
                                className="form-control"
                                rows="3"
                                value={formData.description || ''}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                                required
                              />
                            </div>
                            <div className="mb-3 form-check">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                checked={formData.isActive !== false}
                                onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                              />
                              <label className="form-check-label">Active</label>
                            </div>
                            <div className="d-flex gap-2">
                              <button type="submit" className="btn btn-primary">
                                {loading ? 'Saving...' : 'Save Carousel'}
                              </button>
                              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                                Cancel
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    )}

                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th>Title</th>
                            <th>Image</th>
                            <th>Order</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {content.carousels.map((carousel) => (
                            <tr key={carousel._id}>
                              <td>{carousel.title}</td>
                              <td>
                                <img 
                                  src={getImageUrl(carousel.imageUrl)} 
                                  alt={carousel.altText}
                                  style={{width: '50px', height: '30px', objectFit: 'cover'}}
                                  onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'block';
                                  }}
                                />
                                <span style={{display: 'none', fontSize: '10px'}}>No Image</span>
                              </td>
                              <td>{carousel.order}</td>
                              <td>
                                <span className={`badge ${carousel.isActive ? 'bg-success' : 'bg-secondary'}`}>
                                  {carousel.isActive ? 'Active' : 'Inactive'}
                                </span>
                              </td>
                              <td>
                                <button 
                                  className="btn btn-sm btn-outline-primary me-2"
                                  onClick={() => handleEdit(carousel)}
                                >
                                  <i className="fas fa-edit"></i>
                                </button>
                                <button 
                                  className="btn btn-sm btn-outline-danger"
                                  onClick={() => handleDelete(carousel._id, 'carousels')}
                                >
                                  <i className="fas fa-trash"></i>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Features Tab */}
                {activeTab === 'features' && (
                  <div className="tab-pane fade show active">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4>Features Management</h4>
                      <button 
                        className="btn btn-success"
                        onClick={handleAddNew}
                      >
                        <i className="fas fa-plus me-2"></i>Add New
                      </button>
                    </div>
                    
                    {showForm && (
                      <div className="card mb-4">
                        <div className="card-header">
                          <h5>{editingItem ? 'Edit Feature' : 'Add New Feature'}</h5>
                        </div>
                        <div className="card-body">
                          <form onSubmit={(e) => handleSubmit(e, 'features')}>
                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Title</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  value={formData.title || ''}
                                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                                  required
                                />
                              </div>
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Icon (FontAwesome class)</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  value={formData.icon || ''}
                                  onChange={(e) => setFormData({...formData, icon: e.target.value})}
                                  placeholder="fas fa-mountain"
                                  required
                                />
                              </div>
                            </div>
                            <div className="mb-3">
                              <label className="form-label">Description</label>
                              <textarea
                                className="form-control"
                                rows="3"
                                value={formData.description || ''}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                                required
                              />
                            </div>
                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Order</label>
                                <input
                                  type="number"
                                  className="form-control"
                                  value={formData.order || 0}
                                  onChange={(e) => setFormData({...formData, order: parseInt(e.target.value)})}
                                />
                              </div>
                              <div className="col-md-6 mb-3">
                                <div className="form-check mt-4">
                                  <input
                                    type="checkbox"
                                    className="form-check-input"
                                    checked={formData.isActive !== false}
                                    onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                                  />
                                  <label className="form-check-label">Active</label>
                                </div>
                              </div>
                            </div>
                            <div className="d-flex gap-2">
                              <button type="submit" className="btn btn-primary">
                                {loading ? 'Saving...' : 'Save Feature'}
                              </button>
                              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                                Cancel
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    )}

                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th>Title</th>
                            <th>Icon</th>
                            <th>Order</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {content.features.map((feature) => (
                            <tr key={feature._id}>
                              <td>{feature.title}</td>
                              <td><i className={feature.icon}></i></td>
                              <td>{feature.order}</td>
                              <td>
                                <span className={`badge ${feature.isActive ? 'bg-success' : 'bg-secondary'}`}>
                                  {feature.isActive ? 'Active' : 'Inactive'}
                                </span>
                              </td>
                              <td>
                                <button 
                                  className="btn btn-sm btn-outline-primary me-2"
                                  onClick={() => handleEdit(feature)}
                                >
                                  <i className="fas fa-edit"></i>
                                </button>
                                <button 
                                  className="btn btn-sm btn-outline-danger"
                                  onClick={() => handleDelete(feature._id, 'features')}
                                >
                                  <i className="fas fa-trash"></i>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Destinations Tab */}
                {activeTab === 'destinations' && (
                  <div className="tab-pane fade show active">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4>Destinations Management</h4>
                      <button 
                        className="btn btn-success"
                        onClick={handleAddNew}
                      >
                        <i className="fas fa-plus me-2"></i>Add New
                      </button>
                    </div>
                    
                    {showForm && (
                      <div className="card mb-4">
                        <div className="card-header">
                          <h5>{editingItem ? 'Edit Destination' : 'Add New Destination'}</h5>
                        </div>
                        <div className="card-body">
                          <form onSubmit={(e) => handleSubmit(e, 'destinations')}>
                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Name</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  value={formData.name || ''}
                                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                                  required
                                />
                              </div>
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Location</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  value={formData.location || ''}
                                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                                  required
                                />
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Category</label>
                                <select
                                  className="form-control"
                                  value={formData.category || ''}
                                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                                  required
                                >
                                  <option value="">Select Category</option>
                                  <option value="Waterfall">Waterfall</option>
                                  <option value="Palace">Palace</option>
                                  <option value="National Park">National Park</option>
                                  <option value="Cave">Cave</option>
                                  <option value="Temple">Temple</option>
                                  <option value="Lake">Lake</option>
                                </select>
                              </div>
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Rating (0-5)</label>
                                <input
                                  type="number"
                                  className="form-control"
                                  min="0"
                                  max="5"
                                  step="0.1"
                                  value={formData.rating || 0}
                                  onChange={(e) => setFormData({...formData, rating: parseFloat(e.target.value)})}
                                />
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Price per Person (₹)</label>
                                <input
                                  type="number"
                                  className="form-control"
                                  min="0"
                                  step="100"
                                  value={formData.price || ''}
                                  onChange={(e) => setFormData({...formData, price: parseInt(e.target.value)})}
                                  required
                                />
                              </div>
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Active Status</label>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    checked={formData.isActive !== false}
                                    onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                                  />
                                  <label className="form-check-label">Active</label>
                                </div>
                              </div>
                            </div>
                            <div className="mb-3">
                              <label className="form-label">Image</label>
                              <input
                                type="file"
                                className="form-control"
                                accept="image/*"
                                onChange={handleImageUpload}
                              />
                              {formData.imageUrl && (
                                <div className="mt-2">
                                  <img 
                                    src={getImageUrl(formData.imageUrl)} 
                                    alt="Preview" 
                                    style={{width: '100px', height: '60px', objectFit: 'cover'}}
                                    className="border rounded"
                                  />
                                </div>
                              )}
                            </div>
                            <div className="mb-3">
                              <label className="form-label">Description</label>
                              <textarea
                                className="form-control"
                                rows="4"
                                value={formData.description || ''}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                                required
                              />
                            </div>
                            <div className="mb-3 form-check">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                checked={formData.isActive !== false}
                                onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                              />
                              <label className="form-check-label">Active</label>
                            </div>
                            <div className="d-flex gap-2">
                              <button type="submit" className="btn btn-primary">
                                {loading ? 'Saving...' : 'Save Destination'}
                              </button>
                              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                                Cancel
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    )}

                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Location</th>
                            <th>Category</th>
                            <th>Rating</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {content.destinations.map((destination) => (
                            <tr key={destination._id}>
                              <td>{destination.name}</td>
                              <td>{destination.location}</td>
                              <td>{destination.category}</td>
                              <td>{destination.rating}/5</td>
                              <td>
                                <span className={`badge ${destination.isActive ? 'bg-success' : 'bg-secondary'}`}>
                                  {destination.isActive ? 'Active' : 'Inactive'}
                                </span>
                              </td>
                              <td>
                                <button 
                                  className="btn btn-sm btn-outline-primary me-2"
                                  onClick={() => handleEdit(destination)}
                                >
                                  <i className="fas fa-edit"></i>
                                </button>
                                <button 
                                  className="btn btn-sm btn-outline-danger"
                                  onClick={() => handleDelete(destination._id, 'destinations')}
                                >
                                  <i className="fas fa-trash"></i>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Contact Messages Tab */}
                {activeTab === 'contacts' && (
                  <div className="tab-pane fade show active">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4>Contact Messages</h4>
                      <span className="badge bg-primary">{contacts.length} messages</span>
                    </div>
                    
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Subject</th>
                            <th>Message</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {contacts.map((contact) => (
                            <tr key={contact._id} className={!contact.isRead ? 'table-warning' : ''}>
                              <td>{contact.name}</td>
                              <td>{contact.email}</td>
                              <td>{contact.subject}</td>
                              <td>
                                <div className="text-truncate" style={{maxWidth: '200px'}} title={contact.message}>
                                  {contact.message}
                                </div>
                              </td>
                              <td>{new Date(contact.createdAt).toLocaleDateString()}</td>
                              <td>
                                <span className={`badge ${contact.isRead ? 'bg-success' : 'bg-warning'}`}>
                                  {contact.isRead ? 'Read' : 'Unread'}
                                </span>
                              </td>
                              <td>
                                {!contact.isRead && (
                                  <button 
                                    className="btn btn-sm btn-outline-success me-2"
                                    onClick={() => handleMarkAsRead(contact._id)}
                                    title="Mark as read"
                                  >
                                    <i className="fas fa-check"></i>
                                  </button>
                                )}
                                <button 
                                  className="btn btn-sm btn-outline-danger"
                                  onClick={() => handleDeleteContact(contact._id)}
                                  title="Delete message"
                                >
                                  <i className="fas fa-trash"></i>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    
                    {contacts.length === 0 && (
                      <div className="text-center py-4">
                        <i className="fas fa-inbox fa-3x text-muted mb-3"></i>
                        <p className="text-muted">No contact messages yet</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Bookings Tab */}
                {activeTab === 'bookings' && (
                  <div className="tab-pane fade show active">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4>Travel Bookings</h4>
                      <div>
                        <span className="badge bg-primary me-2">{getFilteredBookings().length} filtered</span>
                        <span className="badge bg-secondary">{bookings.length} total</span>
                      </div>
                    </div>
                    
                    {/* Filter Controls */}
                    <div className="row mb-3">
                      <div className="col-md-6">
                        <label className="form-label">Filter by Type:</label>
                        <select 
                          className="form-select" 
                          value={bookingFilter} 
                          onChange={(e) => setBookingFilter(e.target.value)}
                        >
                          <option value="all">All Bookings</option>
                          <option value="destination">Destinations Only</option>
                          <option value="hotel">Hotels Only</option>
                        </select>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Filter by Status:</label>
                        <select 
                          className="form-select" 
                          value={bookingStatusFilter} 
                          onChange={(e) => setBookingStatusFilter(e.target.value)}
                        >
                          <option value="all">All Status</option>
                          <option value="pending">Pending</option>
                          <option value="approved">Approved</option>
                          <option value="rejected">Rejected</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th>User</th>
                            <th>Booking Type</th>
                            <th>Details</th>
                            <th>People</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                            <th>Nights</th>
                            <th>Total Price</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {getFilteredBookings().map((booking) => (
                            <tr key={booking._id} className={booking.status === 'pending' ? 'table-warning' : ''}>
                              <td>
                                <div>
                                  <strong>{booking.userId?.firstName} {booking.userId?.lastName}</strong>
                                  <br />
                                  <small className="text-muted">{booking.userId?.email}</small>
                                </div>
                              </td>
                              <td>
                                <span className={`badge ${
                                  booking.bookingType === 'destination' ? 'bg-primary' : 'bg-info'
                                }`}>
                                  <i className={`fas ${
                                    booking.bookingType === 'destination' ? 'fa-map-marker-alt' : 'fa-hotel'
                                  } me-1`}></i>
                                  {booking.bookingType === 'destination' ? 'Destination' : 'Hotel'}
                                </span>
                              </td>
                              <td>
                                {booking.bookingType === 'destination' ? (
                                  <div>
                                    <strong>{booking.destinationName}</strong>
                                    <br />
                                    <small className="text-muted">{booking.destinationLocation}</small>
                                  </div>
                                ) : (
                                  <div>
                                    <strong>{booking.hotelName}</strong>
                                    <br />
                                    <small className="text-muted">
                                      {booking.roomType} Room
                                    </small>
                                  </div>
                                )}
                              </td>
                              <td className="text-center">
                                <span className="badge bg-info">{booking.numberOfPeople}</span>
                              </td>
                              <td>{new Date(booking.startDate).toLocaleDateString()}</td>
                              <td>{new Date(booking.endDate).toLocaleDateString()}</td>
                              <td className="text-center">
                                <span className="badge bg-secondary">{booking.numberOfNights}</span>
                              </td>
                              <td>
                                <div>
                                  <strong className="text-success">
                                    ₹{booking.totalPrice.toLocaleString()}
                                  </strong>
                                  <br />
                                  <small className="text-muted">
                                    ₹{booking.pricePerPersonPerNight}/person/night
                                  </small>
                                </div>
                              </td>
                              <td>
                                <span className={`badge ${
                                  booking.status === 'approved' ? 'bg-success' :
                                  booking.status === 'rejected' ? 'bg-danger' :
                                  booking.status === 'cancelled' ? 'bg-secondary' :
                                  'bg-warning text-dark'
                                }`}>
                                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                </span>
                              </td>
                              <td>
                                {booking.status === 'pending' && (
                                  <div className="btn-group" role="group">
                                    <button 
                                      className="btn btn-sm btn-outline-success me-1"
                                      onClick={() => handleBookingStatusUpdate(booking._id, 'approved')}
                                      title="Approve"
                                    >
                                      <i className="fas fa-check"></i>
                                    </button>
                                    <button 
                                      className="btn btn-sm btn-outline-danger"
                                      onClick={() => {
                                        const notes = prompt('Enter rejection reason (optional):');
                                        handleBookingStatusUpdate(booking._id, 'rejected', notes);
                                      }}
                                      title="Reject"
                                    >
                                      <i className="fas fa-times"></i>
                                    </button>
                                  </div>
                                )}
                                {booking.status !== 'pending' && (
                                  <button 
                                    className="btn btn-sm btn-outline-info"
                                    onClick={() => alert(`Admin Notes: ${booking.adminNotes || 'No notes'}`)}
                                    title="View Notes"
                                  >
                                    <i className="fas fa-eye"></i>
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    
                    {getFilteredBookings().length === 0 && (
                      <div className="text-center py-4">
                        <i className="fas fa-calendar-times fa-3x text-muted mb-3"></i>
                        {bookings.length === 0 ? (
                          <p className="text-muted">No bookings found</p>
                        ) : (
                          <div>
                            <p className="text-muted">No bookings match the current filters</p>
                            <button 
                              className="btn btn-outline-primary btn-sm"
                              onClick={() => {
                                setBookingFilter('all');
                                setBookingStatusFilter('all');
                              }}
                            >
                              Clear Filters
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Hotels Tab */}
                {activeTab === 'hotels' && (
                  <div className="tab-pane fade show active">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4>Hotel Management</h4>
                      <button 
                        className="btn btn-primary"
                        onClick={() => handleAddNew('hotels')}
                      >
                        <i className="fas fa-plus me-2"></i>Add Hotel
                      </button>
                    </div>

                    {showForm && (
                      <div className="card mb-4">
                        <div className="card-header">
                          <h5>{editingItem ? 'Edit Hotel' : 'Add New Hotel'}</h5>
                        </div>
                        <div className="card-body">
                          <form onSubmit={(e) => handleSubmit(e, 'hotels')}>
                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Hotel Name</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  name="name"
                                  value={formData.name || ''}
                                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                                  required
                                />
                              </div>
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Location</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  name="location"
                                  value={formData.location || ''}
                                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                                  required
                                />
                              </div>
                            </div>
                            <div className="mb-3">
                              <label className="form-label">Description</label>
                              <textarea
                                className="form-control"
                                name="description"
                                rows="3"
                                value={formData.description || ''}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                                required
                              />
                            </div>
                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Address</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  name="address"
                                  value={formData.address || ''}
                                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                                  required
                                />
                              </div>
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Rating</label>
                                <input
                                  type="number"
                                  className="form-control"
                                  name="rating"
                                  min="0"
                                  max="5"
                                  step="0.1"
                                  value={formData.rating || ''}
                                  onChange={(e) => setFormData({...formData, rating: e.target.value})}
                                />
                              </div>
                            </div>
                            <div className="mb-3">
                              <label className="form-label">Hotel Image</label>
                              <input
                                type="file"
                                className="form-control"
                                accept="image/*"
                                onChange={handleImageUpload}
                                required={!editingItem}
                              />
                              {formData.imageFile && (
                                <div className="mt-2">
                                  <small className="text-success">
                                    <i className="fas fa-check me-1"></i>
                                    Image selected: {formData.imageFile.name}
                                  </small>
                                </div>
                              )}
                              {editingItem && formData.imageUrl && (
                                <div className="mt-2">
                                  <small className="text-info">
                                    <i className="fas fa-image me-1"></i>
                                    Current image will be kept if no new image is selected
                                  </small>
                                </div>
                              )}
                            </div>
                            <div className="mb-3">
                              <label className="form-label">Amenities (comma-separated)</label>
                              <input
                                type="text"
                                className="form-control"
                                name="amenities"
                                placeholder="WiFi, Pool, Gym, Restaurant"
                                value={formData.amenities || ''}
                                onChange={(e) => setFormData({...formData, amenities: e.target.value})}
                              />
                            </div>
                            <div className="d-flex gap-2">
                              <button type="submit" className="btn btn-primary">
                                {editingItem ? 'Update Hotel' : 'Add Hotel'}
                              </button>
                              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                                Cancel
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    )}

                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Location</th>
                            <th>Rating</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {hotels.map((hotel) => (
                            <tr key={hotel._id}>
                              <td>
                                <img 
                                  src={getImageUrl(hotel.imageUrl)} 
                                  alt={hotel.name}
                                  style={{width: '60px', height: '40px', objectFit: 'cover'}}
                                  className="rounded"
                                />
                              </td>
                              <td>
                                <strong>{hotel.name}</strong>
                                <br />
                                <small className="text-muted">{hotel.description}</small>
                              </td>
                              <td>{hotel.location}</td>
                              <td>
                                <span className="badge bg-warning text-dark">
                                  ★ {hotel.rating}
                                </span>
                              </td>
                              <td>
                                <span className={`badge ${hotel.isActive ? 'bg-success' : 'bg-danger'}`}>
                                  {hotel.isActive ? 'Active' : 'Inactive'}
                                </span>
                              </td>
                              <td>
                                <div className="btn-group" role="group">
                                  <button 
                                    className="btn btn-sm btn-outline-primary me-1"
                                    onClick={() => handleEdit(hotel)}
                                    title="Edit"
                                  >
                                    <i className="fas fa-edit"></i>
                                  </button>
                                  <button 
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={() => handleDelete(hotel._id, 'hotels')}
                                    title="Delete"
                                  >
                                    <i className="fas fa-trash"></i>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    
                    {hotels.length === 0 && (
                      <div className="text-center py-4">
                        <i className="fas fa-bed fa-3x text-muted mb-3"></i>
                        <p className="text-muted">No hotels found</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Rooms Tab */}
                {activeTab === 'rooms' && (
                  <div className="tab-pane fade show active">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h4>Room Management</h4>
                      <button 
                        className="btn btn-primary"
                        onClick={() => handleAddNew('rooms')}
                      >
                        <i className="fas fa-plus me-2"></i>Add Room
                      </button>
                    </div>

                    {showForm && (
                      <div className="card mb-4">
                        <div className="card-header">
                          <h5>{editingItem ? 'Edit Room' : 'Add New Room'}</h5>
                        </div>
                        <div className="card-body">
                          <form onSubmit={(e) => handleSubmit(e, 'rooms')}>
                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Hotel</label>
                                <select
                                  className="form-control"
                                  name="hotelId"
                                  value={formData.hotelId || ''}
                                  onChange={(e) => setFormData({...formData, hotelId: e.target.value})}
                                  required
                                >
                                  <option value="">Select Hotel</option>
                                  {hotels.map((hotel) => (
                                    <option key={hotel._id} value={hotel._id}>
                                      {hotel.name}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Room Type</label>
                                <select
                                  className="form-control"
                                  name="type"
                                  value={formData.type || ''}
                                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                                  required
                                >
                                  <option value="">Select Type</option>
                                  <option value="Standard">Standard</option>
                                  <option value="Gold">Gold</option>
                                  <option value="Platinum">Platinum</option>
                                </select>
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Room Name</label>
                                <input
                                  type="text"
                                  className="form-control"
                                  name="name"
                                  value={formData.name || ''}
                                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                                  required
                                />
                              </div>
                              <div className="col-md-6 mb-3">
                                <label className="form-label">Price per Person per Night</label>
                                <input
                                  type="number"
                                  className="form-control"
                                  name="pricePerPersonPerNight"
                                  min="0"
                                  step="0.01"
                                  value={formData.pricePerPersonPerNight || ''}
                                  onChange={(e) => setFormData({...formData, pricePerPersonPerNight: e.target.value})}
                                  required
                                />
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-md-4 mb-3">
                                <label className="form-label">Capacity</label>
                                <input
                                  type="number"
                                  className="form-control"
                                  name="capacity"
                                  min="1"
                                  max="10"
                                  value={formData.capacity || ''}
                                  onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                                  required
                                />
                              </div>
                              <div className="col-md-4 mb-3">
                                <label className="form-label">Available Rooms</label>
                                <input
                                  type="number"
                                  className="form-control"
                                  name="availableRooms"
                                  min="0"
                                  value={formData.availableRooms || ''}
                                  onChange={(e) => setFormData({...formData, availableRooms: e.target.value})}
                                  required
                                />
                              </div>
                              <div className="col-md-4 mb-3">
                                <label className="form-label">Room Image</label>
                                <input
                                  type="file"
                                  className="form-control"
                                  accept="image/*"
                                  onChange={handleImageUpload}
                                  required={!editingItem}
                                />
                                {formData.imageFile && (
                                  <div className="mt-2">
                                    <small className="text-success">
                                      <i className="fas fa-check me-1"></i>
                                      Image selected: {formData.imageFile.name}
                                    </small>
                                  </div>
                                )}
                                {editingItem && formData.imageUrl && (
                                  <div className="mt-2">
                                    <small className="text-info">
                                      <i className="fas fa-image me-1"></i>
                                      Current image will be kept if no new image is selected
                                    </small>
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="mb-3">
                              <label className="form-label">Description</label>
                              <textarea
                                className="form-control"
                                name="description"
                                rows="3"
                                value={formData.description || ''}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                                required
                              />
                            </div>
                            <div className="mb-3">
                              <label className="form-label">Amenities (comma-separated)</label>
                              <input
                                type="text"
                                className="form-control"
                                name="amenities"
                                placeholder="AC, TV, WiFi, Room Service"
                                value={formData.amenities || ''}
                                onChange={(e) => setFormData({...formData, amenities: e.target.value})}
                              />
                            </div>
                            <div className="d-flex gap-2">
                              <button type="submit" className="btn btn-primary">
                                {editingItem ? 'Update Room' : 'Add Room'}
                              </button>
                              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                                Cancel
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    )}

                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr>
                            <th>Image</th>
                            <th>Hotel</th>
                            <th>Room Name</th>
                            <th>Type</th>
                            <th>Price</th>
                            <th>Capacity</th>
                            <th>Available</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {rooms.map((room) => (
                            <tr key={room._id}>
                              <td>
                                <img 
                                  src={getImageUrl(room.imageUrl)} 
                                  alt={room.name}
                                  style={{width: '60px', height: '40px', objectFit: 'cover'}}
                                  className="rounded"
                                />
                              </td>
                              <td>{room.hotelId?.name}</td>
                              <td>
                                <strong>{room.name}</strong>
                                <br />
                                <small className="text-muted">{room.description}</small>
                              </td>
                              <td>
                                <span className={`badge ${
                                  room.type === 'Platinum' ? 'bg-warning' :
                                  room.type === 'Gold' ? 'bg-info' :
                                  'bg-secondary'
                                }`}>
                                  {room.type}
                                </span>
                              </td>
                              <td>
                                <strong className="text-success">
                                  ₹{room.pricePerPersonPerNight}
                                </strong>
                              </td>
                              <td className="text-center">
                                <span className="badge bg-info">{room.capacity}</span>
                              </td>
                              <td className="text-center">
                                <span className={`badge ${room.availableRooms > 0 ? 'bg-success' : 'bg-danger'}`}>
                                  {room.availableRooms}
                                </span>
                              </td>
                              <td>
                                <div className="btn-group" role="group">
                                  <button 
                                    className="btn btn-sm btn-outline-primary me-1"
                                    onClick={() => handleEdit(room)}
                                    title="Edit"
                                  >
                                    <i className="fas fa-edit"></i>
                                  </button>
                                  <button 
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={() => handleDelete(room._id, 'rooms')}
                                    title="Delete"
                                  >
                                    <i className="fas fa-trash"></i>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    
                    {rooms.length === 0 && (
                      <div className="text-center py-4">
                        <i className="fas fa-door-open fa-3x text-muted mb-3"></i>
                        <p className="text-muted">No rooms found</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin; 