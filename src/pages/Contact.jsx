import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await axios.post('http://localhost:5000/api/contact', formData);
      if (response.status === 201) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5 pt-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg">
            <div className="card-header bg-primary text-white text-center">
              <h2 className="mb-0">
                <i className="fas fa-envelope me-2"></i>
                Contact Us
              </h2>
              <p className="mb-0 mt-2">We'd love to hear from you!</p>
            </div>
            <div className="card-body p-4">
              {success && (
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                  <i className="fas fa-check-circle me-2"></i>
                  Your message has been sent successfully! We'll get back to you soon.
                  <button type="button" className="btn-close" onClick={() => setSuccess(false)}></button>
                </div>
              )}

              {error && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                  <i className="fas fa-exclamation-circle me-2"></i>
                  {error}
                  <button type="button" className="btn-close" onClick={() => setError('')}></button>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="name" className="form-label">
                      <i className="fas fa-user me-1"></i>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="email" className="form-label">
                      <i className="fas fa-envelope me-1"></i>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="subject" className="form-label">
                    <i className="fas fa-tag me-1"></i>
                    Subject *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Enter message subject"
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="form-label">
                    <i className="fas fa-comment me-1"></i>
                    Message *
                  </label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Enter your message here..."
                  ></textarea>
                </div>

                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane me-2"></i>
                        Send Message
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="row mt-5">
            <div className="col-md-4 text-center mb-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <i className="fas fa-map-marker-alt text-primary fa-2x mb-3"></i>
                  <h5 className="card-title">Address</h5>
                  <p className="card-text">
                    123 Tourism Street<br />
                    Chhattisgarh, India<br />
                    PIN: 492001
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 text-center mb-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <i className="fas fa-phone text-primary fa-2x mb-3"></i>
                  <h5 className="card-title">Phone</h5>
                  <p className="card-text">
                    +91 98765 43210<br />
                    +91 98765 43211
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 text-center mb-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <i className="fas fa-envelope text-primary fa-2x mb-3"></i>
                  <h5 className="card-title">Email</h5>
                  <p className="card-text">
                    info@cgtourism.com<br />
                    support@cgtourism.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact; 